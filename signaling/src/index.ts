/**
 * GODZILLA DUB room signaling gateway.
 *
 * Carries WebRTC negotiation metadata only (offers, answers, ICE candidates,
 * presence). Game messages and recorded audio/video stay on WebRTC data
 * channels between browsers; this Worker is not a media relay.
 */
export interface Env {
  ROOMS: DurableObjectNamespace;
  ALLOWED_ORIGINS?: string;
}

type Role = "host" | "player";
type Client = { role: Role | "pending"; id: string; name: string };
type Packet =
  | { type: "hello"; role: Role; id?: string; name?: string; hostKey?: string }
  | { type: "signal"; to: string; payload: unknown }
  | { type: "presence" }
  | { type: "leave" };

const MAX_PLAYERS = 8;
const MAX_SIGNAL_BYTES = 48 * 1024;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/health") return Response.json({ ok: true, service: "godzilla-dub-signaling" });
    const match = url.pathname.match(/^\/room\/([A-HJ-NP-Z2-9]{5})$/);
    if (!match || request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return new Response("Not found", { status: 404 });
    }
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "https://ujgnhjhh-source.github.io")
      .split(",").map((s) => s.trim()).filter(Boolean);
    if (origin && !allowed.includes(origin)) return new Response("Origin not allowed", { status: 403 });
    const id = env.ROOMS.idFromName(match[1]);
    return env.ROOMS.get(id).fetch(request);
  },
};

export class Room {
  private readonly state: DurableObjectState;
  private get sockets(): WebSocket[] { return this.state.getWebSockets(); }

  constructor(state: DurableObjectState, _env: Env) {
    this.state = state;
  }

  async fetch(request: Request): Promise<Response> {
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.state.acceptWebSocket(server);
    server.serializeAttachment({ role: "pending", id: crypto.randomUUID(), name: "" });
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(socket: WebSocket, message: string | ArrayBuffer): Promise<void> {
    const raw = typeof message === "string" ? message : new TextDecoder().decode(message);
    if (raw.length > MAX_SIGNAL_BYTES) return this.reject(socket, "MESSAGE_TOO_LARGE");
    let packet: Packet;
    try { packet = JSON.parse(raw) as Packet; } catch {
      return this.reject(socket, "BAD_JSON");
    }
    const meta = (socket.deserializeAttachment() || {}) as Client;
    if (packet.type === "hello") return this.hello(socket, packet, meta);
    if (!meta.role || meta.role === ("pending" as Role)) {
      return this.send(socket, { type: "error", code: "HELLO_REQUIRED" });
    }
    if (packet.type === "presence") return this.presence(socket);
    if (packet.type === "leave") return socket.close(1000, "left");
    if (packet.type === "signal") {
      const target = this.sockets.find((candidate) => {
        const m = (candidate.deserializeAttachment() || {}) as Client;
        return m.id === packet.to && candidate.readyState === WebSocket.OPEN;
      });
      if (!target) return this.send(socket, { type: "error", code: "PEER_GONE" });
      const from = meta.id;
      this.send(target, { type: "signal", from, payload: packet.payload });
      return;
    }
  }

  async webSocketClose(socket: WebSocket): Promise<void> {
    const meta = (socket.deserializeAttachment() || {}) as Client;
    if (meta.role === "host") {
      for (const peer of this.sockets) this.send(peer, { type: "host-lost" });
    } else if (meta.role === "player") {
      const host = this.sockets.find((s) => ((s.deserializeAttachment() || {}) as Client).role === "host");
      if (host) this.send(host, { type: "player-left", playerId: meta.id });
    }
    this.broadcastPresence();
    if (!this.sockets.some((s) => s.readyState === WebSocket.OPEN)) {
      await this.state.storage.setAlarm(Date.now() + 5 * 60 * 1000);
    }
  }

  async alarm(): Promise<void> {
    if (this.sockets.some((s) => s.readyState === WebSocket.OPEN)) return;
    await this.state.storage.delete("hostKey");
  }

  async webSocketError(socket: WebSocket): Promise<void> {
    await this.webSocketClose(socket);
  }

  private async hello(socket: WebSocket, packet: Extract<Packet, { type: "hello" }>): Promise<void> {
    if (packet.role !== "host" && packet.role !== "player") {
      return this.send(socket, { type: "error", code: "BAD_ROLE" });
    }
    await this.state.storage.deleteAlarm();
    const clients = this.sockets.filter((s) => s !== socket && s.readyState === WebSocket.OPEN);
    const host = clients.find((s) => ((s.deserializeAttachment() || {}) as Client).role === "host");
    let meta: Client;
    if (packet.role === "host") {
      const saved = await this.state.storage.get<string>("hostKey");
      if (host) return this.send(socket, { type: "error", code: "HOST_ALREADY_ONLINE" });
      if (saved && packet.hostKey !== saved) return this.send(socket, { type: "error", code: "HOST_KEY_REQUIRED" });
      const hostKey = saved || crypto.randomUUID() + crypto.randomUUID();
      await this.state.storage.put("hostKey", hostKey);
      meta = { role: "host", id: "host", name: "Host" };
      socket.serializeAttachment(meta);
      this.send(socket, { type: "welcome", role: "host", id: "host", hostKey });
      for (const peer of clients) this.send(socket, { type: "player-joined", player: (peer.deserializeAttachment() || {}) as Client });
    } else {
      if (!host) return this.send(socket, { type: "error", code: "HOST_OFFLINE" });
      const players = clients.filter((s) => ((s.deserializeAttachment() || {}) as Client).role === "player");
      if (players.length >= MAX_PLAYERS) return this.send(socket, { type: "error", code: "ROOM_FULL" });
      meta = { role: "player", id: (packet.id && /^[a-zA-Z0-9_-]{8,80}$/.test(packet.id) ? packet.id : crypto.randomUUID()), name: (packet.name || "Player").slice(0, 24) };
      socket.serializeAttachment(meta);
      this.send(socket, { type: "welcome", role: "player", id: meta.id });
      this.send(host, { type: "player-joined", player: meta });
    }
    this.broadcastPresence();
  }

  private presence(socket: WebSocket): void {
    const meta = (socket.deserializeAttachment() || {}) as Client;
    this.send(socket, {
      type: "presence",
      hostOnline: this.sockets.some((s) => ((s.deserializeAttachment() || {}) as Client).role === "host"),
      players: this.sockets.filter((s) => ((s.deserializeAttachment() || {}) as Client).role === "player")
        .map((s) => (s.deserializeAttachment() || {}) as Client),
      self: meta.id,
    });
  }

  private broadcastPresence(): void {
    for (const socket of this.sockets) if (socket.readyState === WebSocket.OPEN) this.presence(socket);
  }

  private reject(socket: WebSocket, code: string): void {\n    this.send(socket, { type: "error", code });\n    socket.close(1008, code);\n  }\n\n  private send(socket: WebSocket, value: unknown): void {
    if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(value));
  }
}

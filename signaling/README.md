# GODZILLA DUB signaling service

This Worker is the lightweight room-signaling layer planned for the browser game.

## Data flow and privacy
- Cloudflare Durable Objects keep room membership and relay WebRTC negotiation packets.
- Offers, answers and ICE candidates pass through this Worker.
- Gameplay messages, microphone recordings and scene files are **not** uploaded to this Worker; those remain on the peer-to-peer data channels.
- This gateway does not relay media. Some networks may still need a TURN relay; the current app intentionally uses STUN-only and may fail on restrictive networks.

## Deploy (free tier)
1. Create a Cloudflare account and install Node.js 22.
2. From this directory run `npm init -y`, then `npm install --save-dev wrangler typescript`.
3. Run `npx wrangler login` and `npx wrangler deploy`.
4. Save the resulting `workers.dev` URL. Do not paste API tokens into chat or commit them.
5. Set `ALLOWED_ORIGINS` to `https://ujgnhjhh-source.github.io` in Worker settings if you use a custom origin.

## Current integration status
This service is an isolated backend component. The existing browser app still uses PeerJS in `peerjs-host-transport.ts` and `peerjs-client-transport.ts`. Do not switch the UI to this endpoint until a matching WebRTC signaling transport adapter is implemented and browser-to-browser tests pass. The Worker cannot repair host reconnect merely by being deployed.

## Limits and safeguards
- 8 participants total per room (host included; up to 7 guests), max signaling packet 48 KiB.
- Room codes are five characters; the host receives a private reconnect key.
- Configure a usage alert/spending limit before enabling paid usage.

# GODZILLA DUB — Fresh Studio Rebuild

Status: architecture and interaction blueprint; implementation and device verification are still pending.

## Product direction

Replace the inherited scene-editor presentation with a GODZILLA-owned, mobile-first dubbing studio. Preserve only proven game/network/audio domain modules where they pass tests; do not preserve the old editor layout or its import flow as a design constraint.

## Reference synthesis (inspiration, not copied assets/code)

- ReDub (redub.tv): solo and multiplayer entry, clear game modes, anonymous performances, vertical/horizontal exports.
- PartyDub (partydub.com): one scene/pack creator serving both private play and community packs.
- TryToAct (trytoact.com): distinct Solo, Co-op and VS mental models; scene packs built around timed lines.
- Voxalike (voxalike.com): mobile reliability, microphone interruption recovery, export retry and diagnostics as acceptance tests.
- dubcircus (dubcircus.io/ar): Arabic-first scene discovery, metadata (duration, lines, roles, estimated play time), visible retention/privacy rules.
- Dub-Off (app.dub-off.com): browsable scene catalog, community discovery and optional player profiles.
- PlayRedub (playredub.com): multi-mode rounds and split-scene play.
- Dub Night Live / Dub Together (Steam): richer scene workshop, effects, alternate recording order, versus and export ideas; do not copy paid product assets or code.
- Dublaj.io: clear flow from scene selection through room, roles, line recording and synchronized premiere.
- AudioMass / Staves / Overdub / Universal Recorder: waveform editing, multitrack voice workflow, mobile recording, local-first take persistence.
- Cutline / MediaEditor / videocut / Cutaway: separate media import from timeline insertion, source preview, mobile trim controls, local-first editing.

## New navigation and screens

1. Home: Play Solo, Play with Friends, Join Room, Scene Library, Create Scene. No dense form on first screen.
2. Mode selection: Solo / Co-op / Versus / Team Versus. Unimplemented modes remain hidden or marked unavailable until real tests pass.
3. Scene library: search and filters for language, dialect, genre, duration, player count, roles, and rights; cards show thumbnail, length, line count and approximate play time. Load only metadata/thumbnails first; fetch media only when chosen.
4. Room: shareable room code/link, player roster, ready state, host controls, clear connection state.
5. Performance stage: video takes the top area; assigned character/line and large record/re-record controls below; next-line progress and mic health always visible.
6. Premiere/results: synchronized reveal, replay, voting, per-player results and export.
7. Creator studio: a real import inbox, source preview, trim/split timeline, line/character editor, take preview, save as reusable Pack, then add to room/library.

## Creator import contract (must be tested on Android Chrome)

- Use a visible native file input as the dependable fallback, plus drag/drop where available. Do not hide the only file input behind a programmatic click or label-only trigger.
- After picker returns, show selected filename, byte size, detected container/codec, and a playable source preview before any processing.
- Separate stages: Select file -> Validate -> Preview -> Trim -> Add lines/roles -> Save Pack. Never show an empty state after a file was actually selected.
- Support browser-decodable MP4/MOV/WebM first. MKV/AVI are accepted only when a tested browser decoder/conversion path exists; extension alone is not proof that the browser can preview it.
- If metadata is missing, probe the file/container and show a specific actionable error; do not silently reject.
- Keep local file data local. Persist project metadata and safe checkpoints in IndexedDB; ask for the file again if the browser cannot retain a durable handle.
- A direct media URL may be imported only when it is a real media resource and CORS permits access. A YouTube page URL is not equivalent to a direct video file.

## Technical boundaries

- Build a new studio application shell and UI system. Keep networking/audio modules behind adapters so UI changes do not rewrite game synchronization unnecessarily.
- Use a dedicated media adapter with feature detection: HTMLVideoElement preview fallback; WebCodecs/Mediabunny enhancements only when supported. Avoid depending on WebGPU or File System Access API for the basic Android flow.
- Treat every recording as a take with stable ID, line ID, speaker ID, timestamp, duration and local persistence status. Never overwrite a previous take silently.
- Use progressive enhancement: import and basic trim must work without AI. AI scene analysis is optional and cannot be a required path.
- No paid backend, external storage, transcription API, or model download without explicit owner approval and a clear cost/data disclosure.
- Public packs must carry source, rights/license, creator and moderation metadata. Do not bundle copyrighted film/cartoon clips without permission.

## Acceptance gates

- Android Chrome on the owner's POCO F5: select an MP4 from Downloads, preview, seek, trim, save a pack, reopen it.
- Test a second Android device as a room participant: create/join, assign roles, record/re-record, synchronized premiere, vote.
- Refresh/close/reopen tests for project and take recovery.
- Verify export and storage cleanup on actual mobile hardware.
- Build success is not a substitute for these behavior tests.

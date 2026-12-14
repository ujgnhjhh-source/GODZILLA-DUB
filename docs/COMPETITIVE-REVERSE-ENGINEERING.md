# GODZILLA DUB — Competitive Reverse-Engineering Audit

Date: 2026-12-15
Scope: public-facing product behavior and published documentation for app.dub-off.com (Dub-Off) and playredub.com (Redub). This is a feature/UX audit, not extraction of private source code, assets, media, APIs, or protected scene packs.

## 1. What each reference does best

### Dub-Off (app.dub-off.com)
- Discovery/home: featured dub, current community activity, weekly best, leaderboard, solo/party/roulette entry points, scene/category counts and community gallery.
- Solo: choose a scene, record line-by-line, retake, listen to the completed dub, adjust mix, export MP4.
- Private rooms: invite by room code/link, room roster, shared scene and role/line allocation.
- 1:1 Dub Roulette and public community discovery.
- Scene catalog with hundreds of scenes, category/language filters, public dubbed gallery and leaderboard.
- Custom scene pipeline: local editor takes a source, separates dialogue from music, proposes transcription/line timing, permits trimming and character assignment, then exports a portable scene pack.
- Audio-specific features: guide-track level, mix control, timing/head-start calibration, local take autosave, reaction sounds and mic checks.
- Important constraints: publishing packs is supporter-limited; local editor availability/platform requirements differ from browser game; original clips remain rights-holder property.

### Redub (playredub.com)
- Clear five-step round loop: watch original -> record with dialogue removed -> listen to anonymous takes -> vote -> scoreboard.
- 2–8 player rooms; Solo is a separate one-player experience.
- Lobby-selected game mode and 1–8 rounds.
- Eight documented modes: Solo, Split Scene, Classic, Free For All, Cursed Phrase, Reverse Dubbing, Emotional Direction, Final Plot Twist.
- Room scene swap voting, anonymous voting, no self-vote, scoreboard, public room discovery and moderation/removal/report flows.
- Community scene submission with review and explicit technical requirements (MP4 H.264/AAC, duration/size limits, landscape, rights declaration).
- Rooms and recordings expire; user downloads the finished dub to keep it.
- No built-in voice call requirement; groups may use an external call, reducing complexity.

## 2. GODZILLA DUB product decisions

Take the strongest concepts from both, but keep a distinct product and Arabic-first identity:

- Home dashboard: Play Solo, Create Private Room, Join with Code, Scene Library, Create Scene, Community. Prioritize the actions, not a long marketing page.
- Mode selector: Solo, Classic, Split Scene, Free For All, Cursed Phrase, Reverse Dub, Emotional Direction, Final Twist, 1v1 Versus, Team Versus. Each mode must have a real tested rule implementation; hide unfinished modes instead of showing fake buttons.
- Player count: 2–8 in multiplayer; Solo is one. Host selects 1–8 rounds and mode in lobby.
- Lobby: room code/link, player roster, ready indicators, host controls, connection/mic diagnostics, language/dialect, rounds and mode summary.
- Round: synchronized preview, recording phase, anonymous playback, vote, scoreboard, next scene. Support re-records and no self-vote.
- Solo: no lobby/vote; all lines assigned to player, unlimited retakes, persistent local project and export.
- Split Scene: divide timeline/segments among players; each player records only their assigned slice; assemble one final shared dub.
- Scene library: cards with title, thumbnail, duration, genre, language/dialect, player count, line count, roles, source/rights status and size. Search/filter/sort. Lazy-load media only after selection; cache thumbnails/metadata separately.
- Community: user-submitted dubs, ratings/votes, comments/reports, creator profile and leaderboard only after moderation/privacy controls exist.
- Export: MP4 where supported; allow audio/video mix adjustment and retryable export. Clearly indicate whether original music/dialogue stem exists or the scene uses a single mixed track.

## 3. New GODZILLA Creator Studio (replace the current broken import UI)

A dedicated mobile-first workflow, independent from the game lobby:

1. Import: a large visible native file input plus optional drag/drop. Also a separate direct-media URL field. Do not hide the only file input behind a scripted click or label-only activation.
2. Validate: display filename, size, MIME, extension, detected container, duration, dimensions and a specific error. Never silently return to an empty state after a file is selected.
3. Preview: playable HTML video preview with seeking and playback controls before any AI/processing.
4. Trim: mobile touch-friendly timeline, draggable start/end handles, zoom, current-time marker, numeric time fields and short clip presets.
5. Lines: add/edit/delete lines manually; set start/end, speaker/character, subtitle text and assignment. Manual editing must work without AI.
6. Optional assist: transcription and voice/music separation only when supported; show progress, allow cancellation, never block manual creation. Do not claim dialogue removal if source has no separated stems.
7. Preview scene: play final scene with selected audio mix and sample voice take.
8. Save Pack: metadata, thumbnail, language/dialect, rights/source declaration, roles, line timings, media and audio stems. Save locally first; export a portable pack.
9. Add to Room: choose a saved pack and send it to the host/room using a real tested transfer path.

### Android reliability requirements
- Basic import must work in Chrome on Android without File System Access API, WebGPU or AI model downloads.
- Use the actual File object returned by input; don't infer file validity only from `file.type` or extension.
- Handle empty file list, zero-byte files, unsupported container, decode failure, revoked object URL, picker cancellation and permission loss with distinct messages.
- Immediately show selected filename and size after selection. Keep the input available for retry.
- Use `URL.createObjectURL(file)` for local preview and revoke only when replacing/unmounting; verify metadata via `loadedmetadata` and report `video.error`.
- Feature-detect browser decode support. Prioritize H.264/AAC MP4; WebM may be supported depending on device. Do not claim MKV/AVI preview support just because an extension is accepted.
- Store metadata and checkpoints in IndexedDB; do not assume a browser File handle survives refresh. Ask user to reselect media if required.
- Run actual Android-device tests before marking import fixed.

## 4. Architecture and delivery sequence

- New application shell and design system named GODZILLA Studio; no inherited Dubbltake editor layout constraints.
- Reuse audio/networking/game modules only behind adapters and only after tests. Do not throw away working code merely for visual novelty.
- Separate packages/modules: `media-import`, `scene-project`, `timeline`, `takes`, `room-session`, `scene-catalog`, `export`.
- Use a local-first scene project schema with stable IDs and versioned pack format. Each take has its own ID; never overwrite a previous take silently.
- Media playback uses HTMLVideoElement baseline; advanced processing (WebCodecs/Mediabunny) is progressive enhancement.
- Room state must be host-authoritative or use a documented deterministic protocol; reconnect and host-disconnect behavior must be tested.
- Use a rights-aware catalog. Do not copy Dub-Off/Redub scene videos, thumbnails, text, proprietary packs, code or branding. Public scene submissions require rights/license declarations and moderation. Seed with licensed/public-domain/original media only.

### Milestones
A. UX prototype: home, library, room lobby, performance screen, creator studio responsive design.
B. Creator import vertical slice: Android MP4 select -> preview -> trim -> manual lines -> save/reopen pack.
C. Solo end-to-end: choose scene -> record/re-record -> playback/mix -> export.
D. Multiplayer 2-player test, then 4/8 players: create/join -> sync -> roles -> recording -> reveal -> vote -> scoreboard.
E. Modes implemented individually with automated tests; only then expose in lobby.
F. Community library, moderation, submission review and public gallery.

## 5. Acceptance checklist (must be evidenced, not assumed)

- [ ] POCO F5 Android Chrome: choose MP4 from Downloads; visible filename and preview appear.
- [ ] Seek, trim, manually add two lines and assign speakers.
- [ ] Save project, reload page, reopen project without losing metadata/timing.
- [ ] Record a take, retake it, compare both and preserve both until user deletes one.
- [ ] Solo full round works and exports a playable MP4.
- [ ] Two separate phones join same room and finish one synchronized round.
- [ ] Four/eight-player room tests and late-join/reconnect behavior.
- [ ] Each visible game mode has its own real rules and tests.
- [ ] Library media is rights-cleared and lazy-loaded.
- [ ] Build and deploy pass; live-device behavior is tested separately.

## 6. Public references reviewed

- https://app.dub-off.com/
- https://www.dub-off.com/solo
- https://www.dub-off.com/rooms
- https://www.dub-off.com/editor
- https://www.playredub.com/
- https://www.playredub.com/game-modes
- https://www.playredub.com/submit
- https://www.playredub.com/rooms
- https://www.playredub.com/faq

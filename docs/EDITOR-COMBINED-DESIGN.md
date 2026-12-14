# GODZILLA DUB — Combined Editor & Game Design

## Product decision
Use Dub-Off as the primary reference for the creator/editor workflow, and Redub as the primary reference for multiplayer round flow and game modes. Build an original GODZILLA DUB implementation; do not copy their source code, artwork, protected scene packs, branding, or media.

## What to take from each reference

### Dub-Off — editor and scene production
- Scene-first workflow: import source media, preview, trim, add dialogue lines, assign characters, adjust timing, rehearse, retake, mix, export.
- Line-by-line recording and per-line retakes.
- Original-audio / guide-track level controls and timing calibration.
- Reusable scene packs and a creator workflow.
- Solo play and private rooms as simple entry points.

### Redub — multiplayer game loop
- Clear Watch → Record → Listen → Vote → Results loop.
- Room sizes from 2 to 8 and round selection.
- Mode concepts: Classic, Solo, Split Scene, Free For All, Cursed Phrase, Reverse Dub, Emotional Direction, Final Plot Twist.
- Anonymous playback and no self-voting.
- Scene rotation and scoreboard between rounds.

## GODZILLA DUB experience
1. Home: Solo, Create Room, Join Room, Scene Library, Create Scene.
2. Scene Library: searchable/filterable original and rights-cleared scene packs; categories, language/dialect, duration, player count, roles, line count, license/source metadata.
3. Creator Studio:
   - Import a local video with a visible native file picker; optional direct media URL in a separate flow.
   - Validate selected file and show filename, size, duration, codec/playability, and actionable errors.
   - Always show a working preview before editing.
   - Touch-friendly trim controls and precise time fields.
   - Timeline with multiple dialogue blocks, speaker, subtitle, start/end, assigned player, drag/resize, split, duplicate, delete.
   - Per-line recording, retake history, waveform/level meter, original guide volume, dub volume, preview mix.
   - Save project locally and restore after reload; export scene pack; export final video only when a tested browser-compatible pipeline is present.
4. Game Room: lobby, room code/link, ready state, host controls, connection and microphone checks, mode, rounds, language/dialect.
5. Round: synchronized watch, assigned lines, recording, anonymous listening, voting, results, next scene.
6. Results: per-round score, player highlights, rematch and scene rotation.

## Recommended visual direction
- Keep the dark cinematic palette and GODZILLA lime accent from the current prototype.
- Desktop editor: video preview on the left, scene/line inspector on the right, timeline across the bottom.
- Mobile editor: video preview first, compact timeline below, line cards and recording controls in a bottom-friendly vertical flow.
- Use a guided stepper for first-time creators, but allow advanced users to jump between Import, Trim, Lines, Record, Mix, and Save.
- Library cards should show real metadata and license status, not decorative filler.

## Reliability and scope gates
- Android Chrome is a first-class target; use a visible file input and verify the chosen file event on the user's POCO F5 before declaring upload fixed.
- Do not infer playable codecs from extension alone. A file is accepted only after the browser can load metadata and play it.
- Do not claim full video trimming or MP4 export until the actual output file is generated and tested.
- Preserve all takes with stable IDs; never silently replace an earlier take.
- Persist project metadata and take blobs locally with IndexedDB; explain browser storage limits.
- Multiplayer requires a working signaling service and two-device end-to-end tests. A local room code is not a real room.
- AI transcription/voice separation is optional and must not block manual editing; no paid APIs without explicit approval.
- Only include bundled video assets with verified licenses/permissions. Link to public stock libraries as sources, not as an unlicensed media mirror.
- Release only features that pass their acceptance checks. Keep the old published route intact until the replacement is tested.

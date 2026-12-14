# Reverse-engineering reference: DubForge / DubStage

## Single selected reference

Repository: https://github.com/xmrius/dubstage  
License: GPL-3.0  
Observed project scope: two Windows desktop tools — DubForge prepares a scene pack; DubStage records dialogue line by line and plays the completed scene.

This is the closest functional match found for GODZILLA DUB's core workflow. The selection is based on task fit, not star count. The repository showed 27 stars and 10 forks when reviewed; OpenDub showed 29 stars and 8 forks, but focuses on AI translation/voice generation rather than a lightweight, human-recorded dubbing game.

## What we studied

- DubForge source and analysis logic: `dubforge_core.py`
- DubStage pack and playback logic: `dubstage_core.py`
- English workflow guide: `README_EN.md`
- Reddit creator discussion: https://www.reddit.com/r/coolgithubprojects/comments/1vl0drr/dubforge_dubstage_dub_a_video_scene_with_your_own/

The Reddit post describes the same practical pain point: preparing dialogue clips and timestamps is the tedious part; the waveform editor lets a creator correct boundaries, and the recording stage compares the user's take against the original timing.

## Functional workflow to reproduce in GODZILLA DUB

1. Import a local video and verify that the browser can decode it before editing.
2. Select an in/out range for the scene.
3. Extract/analyse the audio track and show a real waveform.
4. Detect candidate speech regions, but always let the user correct them.
5. On the waveform, drag to create a dialogue segment; drag either edge to change its start/end; split, merge, rename, reorder, and delete segments.
6. Attach a speaker/character, subtitle, and assigned player to every segment.
7. Record each line independently, keep multiple takes, and compare the take's timing against the source segment.
8. Mix the original background/music with recorded dialogue using separate volume controls.
9. Preview the whole scene and export the actual rendered video/audio, not only project JSON.
10. Save a portable project/scene pack with source references, line timestamps, captions, speaker assignments, and recordings.

## Important implementation details worth learning from the reference

- The source project uses explicit absolute timestamps for each line, rather than relying on concatenation order. This is essential to avoid timing drift.
- The waveform editor is the main correction surface: detected boundaries are suggestions, not immutable cuts.
- A scene pack is a simple inspectable folder containing video, backing audio, per-line audio, captions, and timestamp metadata.
- The game stage records one line at a time and keeps retakes separate.
- The source project caches decoded video frames to avoid codec issues during its desktop playback pipeline. That exact technique is not automatically suitable for a browser/mobile product; GODZILLA DUB must use browser-supported playback and test real devices/codecs.

## What not to copy blindly

- DubForge/DubStage is a Windows desktop application, not a mobile web app.
- Its optional Demucs separation can pull in a very large PyTorch dependency; automatic voice separation should remain optional and must not block manual dubbing.
- The project's video-frame cache and Python/FFmpeg pipeline cannot simply be pasted into GitHub Pages.
- Its GPL-3.0 license is copyleft. We may study behavior and design an independently written implementation, but must not copy its source files or derivative code into this repository unless the project intentionally adopts and complies with GPL-3.0 obligations.
- Reddit feedback found was a small creator discussion, not a statistically meaningful popularity vote. We chose it because the workflow is unusually close to the requested product.

## Current GODZILLA DUB implementation status

The browser studio now has a first functional dialogue timeline:
- Drag across the timeline to define a line's start/end.
- Add the line text and speaker.
- Click an existing line to load it into the editor.
- Update its text, speaker, and timing.
- Dialogue blocks are drawn against the selected scene's time range.

This is an initial timeline interaction, **not yet a true audio waveform editor**. Automatic speech detection, audio extraction, waveform rendering, draggable existing segment edges, splitting/merging, durable recording storage, synchronized multi-user rooms, and real MP4 export remain future work and must be tested before being described as complete.

## Sources

- GitHub project: https://github.com/xmrius/dubstage
- DubForge/DubStage English guide: https://github.com/xmrius/dubstage/blob/main/README_EN.md
- Reddit project discussion: https://www.reddit.com/r/coolgithubprojects/comments/1vl0drr/dubforge_dubstage_dub_a_video_scene_with_your_own/
- Alternative reviewed but not selected: https://github.com/estebanstifli/OpenDub

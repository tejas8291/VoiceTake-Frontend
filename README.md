# VoiceTake Studio Frontend

VoiceTake Studio is a local AI voiceover application for creators who want to turn scripts into editable narration, with a particular focus on Hindi storytelling. It supports Hindi, Hinglish and English according to the selected engine and voice.

## Why we built it

Independent creators may not have a quiet recording space, professional equipment or a voice artist budget. Recording and correcting narration can also take several attempts. Text-to-speech helps, but pronunciation mistakes, awkward pauses and a single line that needs another take can still create extra editing work.

VoiceTake brings script editing, pronunciation overrides, per-line delivery controls and audio exports into one workflow. A creator can preview or retake a passage while preserving the rest of the narration.

## Who it helps

- Hindi storytellers and YouTubers producing recurring episodes.
- Short-form creators preparing voiceovers for social videos.
- Educators and independent creators who need editable narration.

## How a creator uses it

1. Create a project and paste or write a script.
2. Select the script language and a supported narrator; compare Hindi voice samples if needed.
3. Separate narration and dialogue, adjust speed and pauses, and add pronunciation overrides.
4. Generate a take, listen to the result, and preview or retake individual lines.
5. Compare takes and export WAV or MP3 audio with timed SRT subtitles.

The local workflow does not require a paid API. It is designed for one creator on their own computer. Kokoro presets adjust pacing, pauses and levels; they do not provide true emotion prompting or guarantee human-level acting. Local Kokoro does not clone an uploaded voice.

## Planned improvements

Priorities include Hindi pronunciation and narration consistency, clearer correction workflows, longer-script handling, and continued usability improvements. More languages and voices will be evaluated before introduction. Public hosting and multi-user infrastructure are future work, not current capabilities.

## What this repository contains

This repository contains the React, TypeScript and Vite web application: the script editor, voice picker, project drafts, line previews and retakes, progress feedback, take player and export controls.

It needs the companion [VoiceTake Backend](https://github.com/tejas8291/VoiceTake-Backend) for speech generation and audio files. The frontend alone does not synthesize narration.

## Viewing and reuse

This is a source-visible portfolio project. Original VoiceTake code is not offered under a general reuse license; see [COPYRIGHT.md](COPYRIGHT.md) before reusing it. Third-party software and models retain their own licenses. Development used AI assistance from Codex; this project did not train the Kokoro model.

## Setup

Use Node.js 22 or later.

```sh
git clone https://github.com/tejas8291/VoiceTake-Frontend.git
cd VoiceTake-Frontend
npm ci
npm run dev
```

Open http://127.0.0.1:5173/studio on the computer running the app.

Start the companion FastAPI backend on 127.0.0.1:8000. Vite forwards relative /api requests to that server. Backend setup is documented in [VoiceTake-Backend](https://github.com/tejas8291/VoiceTake-Backend).

## Project structure

```text
src/             App, pages, feature modules and shared contracts
src/assets/      UI image and rendering animation
index.html       Browser entry point
vite.config.ts   Local host, port and API proxy
package.json     Frontend dependencies and commands
```

## Checks

```sh
npm run check
npm run test:script
npm run build
```

GitHub Actions runs script-import checks and the production build, including TypeScript checks.

## Script import and local voices

During generation, the Studio displays backend-reported completed-line counts,
the current line, and the audio/subtitle assembly stage. This is work progress,
not a time estimate. Retakes count only the regenerated line, while other lines
are reused. Older APIs without progress metadata retain a generic loading label.

The bottom player shows playback activity for both the selected take and previous
take comparison. Sound bars animate only during playback and stop on pause/end;
buffering and errors have separate labels. These bars indicate playback, not
measured loudness. Reduced-motion preferences disable the animation. Native
audio controls and WAV/MP3/SRT exports remain available.

The Studio label is Local voice engine when the backend uses local synthesis.
Kokoro remains the Hindi engine when its assets are installed; this label does
not change providers or narration settings.

Paste a script to see its spoken character count and proposed line count before
replacing the current draft. Long paragraphs split at sentence or whitespace
boundaries, preserving narration/dialogue order. Hindi words are not cut apart.
An oversized word is kept intact and reported for manual correction.

The current API accepts up to 1600 spoken characters, 24 lines, and 500 characters
per line. Over-limit imports are blocked with specific errors. Pasted input is
not silently truncated. The existing draft is preserved until a valid import is
confirmed. The paste field itself is temporary; import valid text to save it as
a project draft, or keep a separate copy before reloading or leaving the page.

## Security and local data

Keep provider keys in the backend's environment configuration. Browser code and frontend environment values are visible to users. This repository contains an interface and has no provider credentials.

Draft scripts and project selections are stored in browser local storage. Stored takes and voice profiles are managed by the backend. Development URLs bind to loopback on your own computer. A public deployment needs HTTPS, authentication and protected API access.

## Branches

Use `main` for the latest tested stable code. Preserve feature/fix branches as checkpoints; start subsequent work from current `main`. Create feature/<description> or fix/<description> branches for subsequent changes.

The companion backend is available in the VoiceTake-Backend repository.

## Ownership and credits

This is a source-visible portfolio project, not an open-source release. No general reuse license is granted for original VoiceTake code. See [COPYRIGHT.md](COPYRIGHT.md) and [third-party notices](THIRD_PARTY_NOTICES.md). GitHub public-repository viewing/forking rights still apply. Repository visibility is managed separately.

Built with AI assistance from Codex: requirements, integration, testing and iteration are part of this project; Kokoro is an existing third-party model.

## Architecture and limits

Browser React/TypeScript → Vite `/api` development proxy → FastAPI → local synthesis/audio processing → SQLite and local audio files. The frontend and backend are separate repositories and processes. Drafts live in this browser; cloning Git does not transfer drafts, takes, model weights or private recordings.

Hindi uses installed Kokoro voices. Pronunciation dictionaries, per-line speed and silence controls help delivery; presets do not provide true emotion prompting. Naturalness and pronunciation still depend on the model and source text. Voice-profile upload does not mean the local Kokoro engine supports voice cloning. The API currently limits scripts to 1,600 spoken characters and 24 lines.

On Windows PowerShell, use the same frontend commands above. Start the backend in a second terminal using its Windows instructions. Node.js/Python must be available in the terminal PATH. A fresh Windows installation and physical iPhone Safari have not yet been verified.

## Release readiness

The legacy microphone artwork was matched to its original AI-generated project image; see the frontend asset provenance record. Linux and Windows CI cover builds/API regression tests. Physical Windows laptop setup with Kokoro assets and iPhone Safari checks remain pending.

## Playback recovery

The player shows loading feedback from native media events. If a take cannot load, Reload audio retries the same media URL without regenerating narration or changing the draft. Playback stays user initiated. The loading indicator respects reduced-motion preferences. A missing or inaccessible audio file still requires restoring the local file or resolving the API error; reload cannot recreate deleted audio.

## Draft save feedback

The Studio reports Saved on this browser only after the current project snapshot is written successfully to LocalStorage. Saving is immediate after edits, without a debounce or artificial loading delay. A failed write keeps the draft in the editor, shows a warning and provides Retry save. Copy the script before leaving if saving remains unavailable. This is local browser persistence, not cloud sync; clearing browser data removes saved drafts.

## Project and voice library presentation

Projects lists the actual browser-saved projects, script-line counts and take counts. New project opens the existing name form; Continue editing opens the selected saved draft. Voice Library artwork uses original frequency-bar illustrations. Bars animate on actual preview playback and stop on pause, buffering or end; they are activity indicators, not measured audio waveforms. Compact Studio voice selection stays compact.


### Long stories

Scripts support up to 200 lines and 20,000 Unicode code points (500 per line). The Studio shows 20-line editing sections while generation and WAV/MP3/SRT export include the whole story. Individual line previews and retakes retain global line indexes. Drafts remain browser-local. Generation is bounded and sequential; interrupted jobs can be resumed explicitly from verified line checkpoints. See [long-script behavior](docs/long-scripts.md).


### Interrupted generation recovery

Completed lines are saved as verified checkpoints. After a backend restart, choose Resume narration; valid audio is reused and changed/missing/corrupt lines are regenerated. Browser refresh reconnects to the existing project job. Recovery uses the existing SQLite database and local audio directory with a single backend owner; it is not a distributed queue. Older failed jobs without checkpoints require a new take. See [recovery behavior and validation](docs/generation-recovery.md).


### Script pronunciation review

The Studio can suggest review of amounts, numeric dates/times, abbreviations, Latin words in Hindi/Hinglish and selected story words/name candidates. Review a term, enter the intended spoken wording, preview the word or its original sentence, and save to the existing project/shared dictionary. Suggestions are heuristics, not detected audio errors; nothing is rewritten or regenerated automatically. See [pronunciation review behavior and validation](docs/pronunciation-review.md).

## Saved line versions

Compare current and earlier recordings under **Line versions** in the active script line. Restore a preferred version into a new take without calling TTS or changing other lines. Original takes stay saved, fixed timing is respected, and WAV/MP3/SRT exports remain available. History follows retake ancestry rather than guessing line matches across separate full generations. See [line history usage and limits](docs/line-take-history.md).

## Character voice profiles

Save a named character's available local Hindi voice, delivery, speed, gain and pauses, then assign it to script lines. Reuse profiles across this browser's projects and explicitly apply changes to assigned lines without rewriting other projects or generated takes. Per-line overrides remain available. Profiles do not add new models or language support, and are not synced across devices. See [character profile usage and limits](docs/character-profiles.md).

## Code organization

[Architecture guide](docs/architecture.md) describes folder responsibilities, dependency rules, validation commands and remaining limitations.

## Experimental local My Voice

Home → **Record your voice** opens a dedicated recording room. Record/upload a clean sample, compare a real generated preview, explicitly approve it, then select the saved voice in Studio. Existing Kokoro narrators remain available.

Set up the optional model in the separate backend repository using its `docs/local-voice-cloning.md`. Weights and personal recordings are not included in Git. See [frontend architecture](docs/architecture.md) for the isolated feature modules.

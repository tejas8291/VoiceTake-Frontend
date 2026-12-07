# VoiceTake Studio

**Turn a script into editable narration—and keep control of every line.**

VoiceTake is a local voiceover studio for storytellers, YouTubers, educators and short-form creators. Write a script, choose a supported narrator, adjust pronunciation and pauses, and export narration for your video editor.

![VoiceTake Home](docs/demo/home.jpg)

## Demo and hosting status

**Local application; no public live website is deployed.** After starting both services, open **http://127.0.0.1:5173/** on the computer running them. A localhost link is not a shareable hosted demo: on someone else's computer it points to their own machine.

View the [demo screenshot gallery](docs/demo/README.md) without installing the application. These are real captures of the current local development version, not design mockups. Screenshots can represent work awaiting merge; see the gallery's source-version notes.

## Why VoiceTake exists

A pronunciation mistake or awkward pause should not require recording an entire story again. VoiceTake keeps scripts, narrators, line controls and take history together, so creators can preview or retake the passage that needs attention while retaining the rest of their narration.

## What you can do

- Create browser-saved projects and edit narration/dialogue in script sections.
- Generate Hindi, English or Hinglish with supported local voices.
- Compare the installed Hindi Omega/Psi speakers and select a feminine Hindi narrator.
- Preview lines, control speed/gain/pauses, and save pronunciation corrections.
- Regenerate a line, compare saved line versions and restore a previous recording.
- Track generation progress and explicitly resume recoverable interrupted jobs.
- Download WAV, MP3 and SRT subtitles aligned to actual segment boundaries.
- Optionally record/upload your own voice, generate an A/B preview and approve a personal narrator using the separate experimental cloning engine.

![Studio with a real generated sample take](docs/demo/studio.jpg)

## Voices and honest limits

| Capability | Current status |
| --- | --- |
| Built-in adult narration | Kokoro ONNX when the required runtime and voice/model assets are installed |
| Hindi / Hinglish | Supported Hindi speakers; write Hindi words in Devanagari, with English words in Latin script for Hinglish |
| English | Clear, Warm and Deep adult presets use installed English Kokoro speakers |
| My Voice cloning | Optional, separate local VoxCPM2 worker; not a Kokoro capability |
| Childlike / older-adult voices | **Deferred and unavailable** in the current local presets; no adult voice is substituted to simulate these ages |
| Emotion/acting | Presets adjust supported pacing, pauses and levels; no claim of true Kokoro emotion prompting |

Voice similarity, pronunciation and expressive delivery still require listening. No model guarantees an exact copy, every accent or convincing acting in every situation. Use your own voice or obtain the speaker's permission before creating a profile.

## Run locally

The frontend and backend are **separate repositories and processes**. Install Node.js 22+ and Python 3.12. Model weights, private recordings and runtime data are intentionally absent from Git.

### 1. Start the backend

Follow the companion [backend setup instructions](https://github.com/tejas8291/VoiceTake-Backend#run-locally), install the optional Kokoro assets for neural voices, and start FastAPI on **127.0.0.1:8000**. The separate My Voice setup is optional.

### 2. Start this frontend in another terminal

```sh
git clone https://github.com/tejas8291/VoiceTake-Frontend.git
cd VoiceTake-Frontend
npm ci
npm run dev
```

These frontend commands also work in Windows PowerShell. Open **http://127.0.0.1:5173/** and keep both terminals running. The Studio is at **http://127.0.0.1:5173/studio**. Vite forwards relative `/api` requests to the local backend; the frontend alone cannot synthesize speech.

Use compatible frontend/backend versions. A screenshot of a newer development branch does not mean that code has already merged into `main`; consult the gallery notes and open PRs before setting up another computer. Preserve uncommitted changes before pulling updates.

## Project structure

```text
src/
  app/                 App composition, navigation and site frame
  pages/               Home and Help pages
  features/            Studio, projects, voices, My Voice and generation workflows
  shared/              API transport, types, helpers and reusable controls
  styles/              Shared visual system
  assets/              Static artwork and animation assets
docs/demo/             Screenshots, captions and capture notes
scripts/               Focused checks and test runners
```

See the [architecture guide](docs/architecture.md) for module responsibilities and dependency boundaries.

## Data and safety

Projects, drafts and character profiles are saved in this browser's local storage. Generated takes, audio, pronunciation dictionaries and voice-profile files are managed by the backend. Cloning Git does **not** transfer browser drafts, SQLite data, recordings or models. Changing browsers or clearing browser data can remove access to browser-saved work.

Keep `.env`, provider keys, credentials, personal audio, databases and model weights out of commits. Frontend environment values are visible to users. This is a single-machine creator workflow; a public multi-user deployment needs authentication, per-record authorization, quotas and appropriate infrastructure first.

## Limits and verification

The current source accepts up to **20,000 script characters, 200 lines and 500 characters per line**. Script sections reduce scrolling; they do not remove the total limit. Generated subtitle timing follows segment boundaries, not word-level forced alignment.

Windows setup was reported complete by the owner. The full Windows listening/export matrix and physical iPhone Safari checks remain separate verification items. Demo screenshots and a successful sample generation do not establish cross-device compatibility or voice quality for every script.

```sh
npm run check
npm run test:script
npm run test:pronunciation
npm run test:characters
npm run test:voice-preview
npm run test:home
npm run test:voices
npm run build
```

Detailed feature notes: [recovery](docs/generation-recovery.md), [pronunciation review](docs/pronunciation-review.md), [line versions](docs/line-take-history.md), and [character profiles](docs/character-profiles.md).

## Ownership and third-party software

This is a source-visible portfolio project. Original VoiceTake code is not offered under a general reuse license; see [COPYRIGHT.md](COPYRIGHT.md). Third-party code, models and artwork retain their own terms; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). VoiceTake integrates existing models; it did not train Kokoro or VoxCPM2.

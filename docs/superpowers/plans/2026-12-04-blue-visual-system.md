# VoiceTake Blue Visual System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the reviewed blue Home direction consistently to existing VoiceTake screens without changing generation or stored data.

**Architecture:** Keep controlled views and feature ownership intact. Introduce shared visual tokens, page-scoped styles and a Home-only carousel; continue using existing callbacks, routes and stores. Consolidate only obsolete rules affected by this redesign, with before/after checks.

**Tech Stack:** React 19, TypeScript, Vite, existing bundled fonts, Lucide, CSS/SVG.

**Spec:** docs/superpowers/specs/2026-12-04-blue-visual-system-design.md

## Global Constraints
- Frontend only. No backend, TTS model/provider, API contract, storage key, project data or generated audio changes.
- Use #4263DF for primary actions, #172747 for text and #FAFAF6 for the page background.
- No paid services, login, media-library features or new generation behaviour.
- Preserve dirty work; use scoped branches/commits and PR checks; never reset or clean the checkout.
- Respect reduced motion and keep primary actions keyboard accessible.

## Review Focus
- Long Hindi lines and long project names must wrap without clipping.
- A persistent player must not cover the last line or mobile form actions.
- Empty/error/loading states must retain clear, readable next actions.
- Own-voice profiles must retain accurate engine labels and approval restrictions.
- Multiple existing dirty changes must remain intact and outside unrelated commits.

### Task 1: Baseline, shared shell and Home
**Files:** Modify src/app/SiteFrame.tsx, src/pages/HomePage.tsx, src/styles/global.css; create src/styles/tokens.css, src/pages/homePage.css, src/pages/components/HomeSoundArtwork.tsx and src/pages/components/HomeUseCaseCarousel.tsx. Import tokens at the existing CSS entry point in src/main.tsx.
**Interfaces:** HomePage retains navigate: Navigate and onRecordVoice: () => void. HomeUseCaseCarousel has no application state; local DOM scroll position only. HomeSoundArtwork is decorative and has no microphone access.
- [ ] Confirm current Git status/remotes, read applicable instructions, create a timestamped frontend source backup without .env/runtime/node_modules; establish a safe branch publication baseline without overwriting dirty files.
- [ ] Capture current Home and shared navigation at desktop/mobile; record route and footer behaviours.
- [ ] Implement tokens and shared header/footer, preserving existing menu handlers and route semantics.
- [ ] Port the approved hero into React; add carousel, three-step guide and own-voice callout. Record action must call onRecordVoice, not a guessed query parameter.
- [ ] Verify keyboard and arrow carousel movement, disabled start/end arrows, stable focus, no autoplay, touch scrolling, reduced-motion treatment, real route navigation and recording-dialog opening. Validate Home/menu at 320/390/768/1440/1920px.
- [ ] Run npm run build and the four test scripts listed below; capture desktop/mobile after screenshots. Commit only scoped files with feat(home): adopt blue visual system and use-case carousel.

### Task 2: Studio workspace
**Files:** Modify src/app/VoiceTakeApp.tsx only where layout composition requires it, src/features/studio/components/ScriptLineEditor.tsx, src/features/studio/components/StudioPlayer.tsx, src/styles/global.css; create src/features/studio/studio.css. Restyle generation components only as needed for matching status/error surfaces.
**Interfaces:** Preserve existing component props, API calls, job polling and project/take state ownership. Use tokens from Task 1.
- [ ] Record current editor/active-line/player interactions using a disposable project, including long Hindi text.
- [ ] Apply compact heading, desktop script/settings split, adjacent line actions, expandable supported settings and clear generation/recovery states.
- [ ] Reserve actual player space on narrow screens, including safe-area padding; do not hard-code an insufficient single-line height.
- [ ] Verify editing the final line with player visible, speaker/settings changes, preview/retake, take switching/comparison and export links. Verify loading/errors remain actionable and drafts survive reload.
- [ ] Run build and regression scripts, capture screenshots and commit feat(studio): align narration workspace with blue design.

### Task 3: Projects, voices and recording
**Files:** Modify src/features/projects/components/ProjectLibrary.tsx, src/features/voices/components/VoicePicker.tsx, src/features/voices/components/VoiceProfile.tsx, src/features/myVoice/myVoice.css and src/features/myVoice/components/VoiceRecordingDialog.tsx, src/features/myVoice/components/VoiceSampleRecorder.tsx, src/features/myVoice/components/RecordingReview.tsx, src/features/myVoice/components/VoicePreviewComparison.tsx and src/features/myVoice/components/LocalVoiceStudio.tsx only where layout requires. Add projects/voices feature styles beside their features as needed.
**Interfaces:** Preserve all existing props and callbacks, especially voice approval and recording cleanup. Do not add a second project or voice store.
- [ ] Record populated/empty project views and Browse/My voice states before edits.
- [ ] Apply compact project list, readable New project states, consistent voice names and accurate source labels using existing provider/profile metadata.
- [ ] Restyle recording, review and preview screens while preserving audio-reactive waveform, discard, consent, language, approval and error controls.
- [ ] Verify long names, empty library, unavailable engine messaging, New project/name submission, persistence and narrator selection. Verify upload has no recording-only reading prompt; review/discard and approved voice selection remain functional. Verify close/Escape stops microphone tracks and consent/approval restrictions remain intact.
- [ ] Run build and regression scripts, capture desktop/mobile states and commit feat(library): unify projects and voice workflows.

### Task 4: Help, consistency and release review
**Files:** Modify src/pages/helpPage.css and src/pages/HelpPage.tsx only for design/content corrections; update docs with verified checks and limitations.
**Interfaces:** Preserve help topic anchor IDs, native FAQ semantics and existing navigation callback.
- [ ] Apply shared tokens and consistent spacing/buttons to the topic dashboard and FAQ groups.
- [ ] Verify topic focus, keyboard expansion and all help links; check contrast/focus/disabled states across all routes.
- [ ] Run npm run build, npm run test:script, npm run test:pronunciation, npm run test:characters and npm run test:voice-preview. All must exit 0.
- [ ] Repeat responsive matrix and capture final screenshots for all routes, recording/review included. Verify disposable-project generation/playback/downloads without touching personal recordings. Report anything blocked or not tested.
- [ ] Request independent code review, address findings, inspect scoped diff for secrets/unrelated changes, then publish descriptive commits/PR through tejas8291 with green CI. Merge only the reviewed scope.

## Execution
Design and plan review precede production edits. Implement directly in the current chat, one task at a time, with progress updates explaining what changed and why. Native execution is the proposed default; use a reviewer at the final gate. Physical Windows/iPhone checks remain pending for the user.

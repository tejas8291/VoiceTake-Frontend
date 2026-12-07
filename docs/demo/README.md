# VoiceTake demo gallery

Captured from the running local app on **7 December 2026**. This is a screenshot demo, not a hosted website or a promise of identical output on every device.

## Home

![Home page with script-to-voice and recording entry points](home.jpg)

## Studio

![Script editor, line preview/retake controls and generated take player](studio.jpg)

A real three-line English sample generated an approximately **11.4-second** take with Clear narrator. The project is named **VoiceTake demo**. No personal script was used.

## Projects

![Browser-saved demo project and Continue editing action](projects.jpg)

## Voice Library

![Hindi Omega, Psi and Alpha with unsupported age presets clearly unavailable](voice-library.jpg)

Childlike and older-adult voices remain deferred. Disabled options do not establish age-specific model support.

## Record your voice

![Local recording room before microphone capture starts](record-your-voice.jpg)

This capture shows the idle recording step. The microphone was not started for these documentation captures. It does not prove clone similarity, noise detection or successful recording on every browser. No saved profile names, recordings or generated clone audio are published here.

## Help

![Help topics for scripts, personal voices, editing and downloads](help.jpg)

## Source and capture notes

- Frontend source baseline: `37afac8755383aa4ee99f2b66c1cfbcd570e7e77`, from `feat/blue-design-recording-workspace` (PR #29).
- Backend source baseline: `79da0f00db31aa04419500df38ac916a84551207`, from `fix/english-neural-narration` (PR #12).
- At capture time these updates had not merged into `main`; check PR status before assuming default-branch setup reproduces every screen.
- Desktop browser captures use the normal 1280-pixel-wide viewport; the taller Voice Library and Studio captures include the page content.
- A separate `localhost` browser origin kept existing `127.0.0.1` project drafts untouched. A new demo project and sample take were created; no existing project was overwritten.
- Screenshots were visually inspected. They are unaltered UI captures, not generated promotional mockups. No `.env`, credentials, databases, reference recordings or model weights are included.
- Recording animation, generation recovery, full audio quality and mobile behavior require their own checks. This documentation update changes no app behavior.

# VoiceTake blue visual system

## Intent and approved direction
Use the reviewed Home preview as the visual direction throughout the existing application. Make the product inviting and easy to use, with useful content and nearby actions. The user approved blue, navy and warm white, original sound artwork, a compact use-case carousel and restrained animation. This document proposes the screen-specific application of that direction.

## Approaches
1. Apply a colour-only overlay: small change, but leaves crowded layouts and accumulated overrides unresolved.
2. Restyle existing controlled views with a shared visual system and selective layout changes: recommended and consistent with the approved Home direction; preserves established actions and ownership of state.
3. Replace the application shell and workflows: unnecessary functional risk and contrary to preserving the working product.

## Foundations
Use #4263DF for primary actions, #172747 for text and #FAFAF6 for the page background. Pale blue surfaces are tonal variations. Keep existing bundled fonts, Lucide icons and React stack. Validate text contrast; do not reuse pale decorative colours for essential text. Comfortable primary controls should be at least 44px high. Retain visible focus, semantic headings, accessible names and keyboard operation.

Use original SVG/CSS sound artwork, live HTML copy, subtle hover feedback and decorative motion with prefers-reduced-motion support. Do not animate layout height during editing, fake microphone activity, or imply decorative waves represent audio. Do not add dependencies for decorative effects.

## Screens
### Home
Match the reviewed preview: concise hero, original microphone/sound artwork, Create a voiceover and Record my voice. The latter opens the existing recording dialog through its real callback. Below it: manually controlled, swipeable use-case carousel (storytelling, own voice, creator voiceovers, character dialogue); compact Script → Preview → Export guide; one own-voice callout. Avoid fake testimonials, metrics, autoplaying sound and sample scripts. All feature claims must match existing capabilities.

### Shared header and footer
Keep Home, Studio, Projects, Voice library and Help route names and links. Use the same light header and active-link treatment throughout. Preserve mobile menu, Escape dismissal and skip link. Home gets a fuller product/support footer; workspace screens get a compact footer. Studio content padding must account for its persistent player and footer. Never put a fabricated Aarav take in shared UI.

### Studio
Keep the project name and save status prominent. Script takes about 70% of wide-screen content width; compact narrator/delivery/pronunciation panel takes the rest. Show each line's editable text once and preserve speaker identification. Keep Preview/Retake next to the active line and existing advanced controls available without duplicating them. Keep generation/recovery status and error actions nearby. Preserve take history, comparison and exports in the existing bottom player. At narrow widths stack settings and ensure the final line remains editable above the player.

### Projects
Keep actual saved projects, names, language and take counts. Compact rows/cards with Continue editing and a clear New project action that reveals the name field. Distinguish hover, focus, active and disabled states; do not turn labels unreadable after clicking. Empty states explain how to begin without inventing projects.

### Voice library and My voice
Retain Browse voices and My voice. Present voice cards and useful filters early; keep A/B comparison available on demand. Use consistent voice names across cards, comparison and playback. Describe personal voice profiles accurately rather than labelling every Hindi-capable voice as Kokoro. Keep engine restrictions and available actions explicit. Preserve existing recording → review → comparison/approval flow and working audio-reactive animation; improve spacing and button contrast, not the underlying recording lifecycle.

### Help
Keep the recent topic dashboard, anchors and grouped FAQs. Align typography, surfaces and buttons to the new palette. Retain truthful guidance for recording, supported generation, recovery and downloads; do not insert backend setup instructions into everyday user guidance.

## Boundaries
Frontend only. No backend, TTS model/provider, API contract, storage key, project data or generated audio changes. Preserve drafts, retakes, recovery, history, languages, downloads and personal voice approval. No paid services, login, media-library features or new generation behaviour.

## Validation and rollout
Back up current frontend source before edits, excluding credentials and runtime data. Preserve dirty work and use the established scoped branch/PR workflow without resetting the local checkout. Implement screen by screen: shared system/Home, Studio, Projects/voices/recording, Help and final consistency.

Check 320, 390, 768, 1440 and 1920px widths: no page-wide horizontal overflow, clipped Hindi, overlapping actions or covered final script line. Verify carousel arrows/swipe/keyboard; mobile navigation; project create/edit/persistence; narrator selection; line preview/retake; generation/recovery feedback; take playback and WAV/MP3/SRT links. Test empty, loading, failed and populated states. Use disposable data only. Report physical-device checks as pending unless actually performed.

Capture before/after desktop and mobile screenshots. Run build/TypeScript/architecture and all four existing frontend scripts. Require a final code review and green CI before merging. Do not claim audio quality improvements from visual changes.

## Review refinements
The carousel does not autoplay; disable Previous at the start and Next at the end, retain keyboard focus and update boundary states after scrolling/resizing. Recording close/Escape must retain the existing media-track cleanup and consent/approval behaviour.

## Additional approved visual refinements
Own-voice callout moves directly after the hero. Replace the plain recording icon circle with original blue/silver microphone artwork and a live analyser-reactive halo. Saved voices separate a profile list from the selected preview; technical details and another-sentence controls expand on demand. Prefer light backgrounds throughout, including Help and footer; use the same 1240px content rail for header, workspace and footer. Recording review cards use opaque white, not legacy cream.

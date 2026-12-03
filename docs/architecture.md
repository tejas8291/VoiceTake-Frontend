# Frontend architecture

VoiceTake uses feature folders inside an independent React + TypeScript package. `main.tsx` mounts the application; installed libraries and generated build files do not belong in `src`.

```text
src/
  main.tsx
  app/                    Application composition, navigation and site frame
  pages/                  HomePage and HelpPage
  features/
    studio/               Script segmentation, delivery settings, editor, takes and player
    generation/           Job polling, recovery and progress components
    projects/             Project list, browser persistence and draft-save hook
    voices/               Voice selection and existing hosted voice UI
    myVoice/              Local recording dialog, input hook, waveform and reviewed profiles
    characters/           Character profile rules and editing UI
    pronunciation/        Risk detection, dictionary editor and preview UI
  shared/
    api/client.ts         HTTP requests and download URLs
    types/voiceTake.ts    Shared API/domain contracts
    constants/            Supported delivery identifiers
    lib/                  Language detection and voice display names
    components/           Reusable playback and pause controls
  styles/global.css       Existing visual system, unchanged rules
  assets/                 Static images and rendering animation
```

## Ownership and dependency rules

Application composition imports features and pages. Features may use shared contracts, helpers and components. Shared modules must not import application or feature code. Features must not import app/pages; shared navigation types live in shared/types/navigation.ts. Pages and the site frame use `app/navigation.ts`; navigation does not depend on the app controller. Pure models and text helpers do not import the HTTP client.

`app/VoiceTakeApp.tsx` owns the current project, take cache and generation actions. Controlled views receive state and callbacks. `features/generation/hooks/useGenerationJob.ts` owns polling/reconnection, and `features/projects/hooks/useDraftSave.ts` owns persistence feedback. Do not introduce a second job poller or project store inside a component.

Components/pages use PascalCase `.tsx`, hooks use `use` + PascalCase `.ts`, and non-UI modules use descriptive camelCase `.ts`. Keep code beside its feature. Add a shared module only when it has a real shared responsibility. No empty provider/repository folders are needed to imitate a different framework.

## State and security boundaries

Drafts and character profiles remain in browser localStorage; takes, pronunciation rules and audio remain in the local backend. Storage keys, route paths and JSON contracts have not changed. No credentials belong in client configuration. This local app has no account/session ownership; public deployment requires authentication, per-record authorization and usage controls.

## Validation and known limits

Run `npm run build`, `npm run test:script`, `npm run test:pronunciation` and `npm run test:characters`. The build includes strict TypeScript, unused-code checks and scripts/check-architecture.mjs, which verifies relative imports and shared/feature dependency boundaries. Test runners compile the real nested source paths.

The app coordinator still contains substantial page/action state. Extracting further page controllers and consolidating accumulated CSS overrides should be separate, behavior-tested changes. Browser draft parsing needs stronger runtime validation and preservation of damaged records. Folder organization improves navigation; it does not make those issues disappear.

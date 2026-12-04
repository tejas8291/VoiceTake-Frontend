# VoiceTake Help dashboard

## Purpose
Help creators find instructions for their current task without scanning one long FAQ list. Preserve VoiceTake's green-and-cream visual identity and the existing Help route.

## Approaches considered
1. Help dashboard: compact introduction, four topic cards, grouped FAQs. Recommended for quick task discovery; selected by the user.
2. Guided walkthrough: a script-to-export journey. Useful for beginners, but requires more scrolling.
3. Compact FAQ: refine the existing list. Smallest change, but weaker topic discovery.

## Proposed layout and behavior
- Keep existing site navigation and footer.
- Replace the oversized promotional introduction with a compact green banner: “How can we help?” and a short sentence explaining the page.
- Show four topic cards: Getting started, My voice, Editing narration, and Downloads. Each has a consistent Lucide icon, short description, and a real in-page link to its FAQ group.
- Place grouped FAQ accordions beneath the cards. Each group has a clear heading and matching anchor. Keep answers concise, with existing Studio and Voice Library links where useful.
- Cover supported workflows: creating a narration, selecting a narrator, recording/uploading and approving a voice, microphone access, Hindi/Hinglish pronunciation rules, line previews and retakes, interrupted generation, exports, and local draft storage.
- Explain engine limitations accurately: Kokoro presets adjust pacing/pauses/volume; local voice cloning is a separate optional model. No guaranteed emotion or similarity claims.
- Use a four-column topic row on large screens, two columns at intermediate widths, and one column on narrow phones. FAQs remain readable with natural wrapping and no horizontal scrolling.
- Add subtle hover/focus feedback and short chevron transitions; respect reduced-motion preferences. Preserve native keyboard-accessible accordions. Anchor targets must stay visible when reached.

## Scope and constraints
Frontend Help page only. No new API, search system, support-chat service, dependencies, navigation labels, or backend changes. Do not modify stored projects, voices, audio, or settings. Use page-scoped CSS to avoid changing other screens.

## Validation
Run TypeScript/architecture/build checks and existing frontend test scripts. In the browser, test each topic link, FAQ expansion and keyboard use, Studio/Voice Library links, and mobile/desktop layouts. Check narrow 320 px screens, readable Hindi text, focus visibility, and reduced-motion rules. Capture representative desktop and mobile screenshots.

## Implementation choices proposed by the developer
Keep content local to the Help page; use a small dedicated Help stylesheet rather than adding more global overrides. No search field because the content is small and topic links provide direct navigation.

## Approval
The user approved this brief with “sounds good” and explicitly requested implementation.

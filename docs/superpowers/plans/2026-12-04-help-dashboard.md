# Help Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Turn Help into a compact dashboard with four working topic links and readable grouped FAQs.

**Architecture:** Keep the existing HelpPage navigation prop and route. Use native anchor links and details/summary, with a page-scoped stylesheet beside the page. No backend changes or new dependencies.

**Tech Stack:** React, TypeScript, CSS, existing Lucide icons.

**Spec:** docs/superpowers/specs/2026-12-04-help-dashboard-design.md

## Global Constraints
- Preserve green-and-cream branding, existing navigation and footer.
- No changes to projects, voice profiles, audio generation, storage keys or API contracts.
- Topic cards must link to real content; do not introduce a decorative search field.
- Use local page-scoped CSS and honor reduced-motion preferences.

## Review Focus
- Narrow 320 px screens: cards, controls and Hindi text must wrap without horizontal overflow.
- Keyboard users: topic links and native accordion controls must be focusable and usable.
- Topic navigation: targets must be visible and focus must follow the selected topic.
- Product claims: explain local storage, recovery and model restrictions accurately.
- Existing Studio/Voice Library links: preserve supported navigation and modifier-key behavior.

### Task 1: Help dashboard and content
**Files:** Modify src/pages/HelpPage.tsx; create src/pages/helpPage.css.
**Interfaces:** Preserve HelpPage({ navigate }: { navigate: Navigate }). Four local topic IDs: getting-started, my-voice, editing, downloads.
- [x] Back up current HelpPage before changing it.
- [x] Implement compact banner, four topic cards, grouped FAQs and compact bottom CTA using existing routes.
- [x] Give target headings tabIndex=-1 and focus them from topic links without changing the app route; preserve modifier-key link behavior.
- [x] Add scoped responsive styles at four/two/one columns, visible focus, restrained transitions and reduced-motion override.
- [x] Run npm run build plus test:script, test:pronunciation, test:characters and test:voice-preview. Expected: all pass.

### Task 2: Browser validation and publication
**Files:** Design/plan docs above; external screenshots/report under VoiceTake-Studio-review/2026-12-04.
- [x] Test four topic links, native accordion keyboard operation and page navigation.
- [x] Check 320, 390, 768 and 1440 px viewports, target visibility and Hindi wrapping. Capture mobile and desktop screenshots.
- [x] Review scoped diff and request code review; fix blockers.
- [ ] Publish only HelpPage, helpPage.css and these docs from current remote main on a descriptive branch. Wait for Ubuntu/Windows CI before merging using established workflow. Preserve all unrelated local changes.

No automated test is needed for static copy/layout. Browser interaction checks exercise anchor focus, accordions and navigation directly; existing regression suites protect unaffected behavior.

## Validation record
- Production build, TypeScript, architecture, script import, pronunciation, character-profile and preview-restoration tests passed on 4 December 2026.
- Browser checks: four topic anchors focus their headings; targets visible; Enter expands native accordions; another answer in the same group closes the previous one; Studio and Voice Library links work.
- Layout checked at 320, 390, 768 and 1440 px; no horizontal overflow. Hindi answer text wraps correctly. Representative desktop and phone screenshots inspected.
- Physical iPhone/Windows checks remain outside this task. Reduced-motion behavior is implemented in scoped CSS; system-preference emulation was not tested.
- Static content and CSS verified through the actual browser rather than adding tests that mirror markup.
- Final review: corrected recovery guidance to include Retry narration and older takes. No blocking code-review findings. All frontend checks passed again after this copy correction.

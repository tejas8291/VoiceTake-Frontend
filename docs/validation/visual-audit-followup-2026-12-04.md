# Follow-up visual audit — 4 December 2026

Fresh browser inspection covered Home, Studio, Projects, Browse voices, My voice, the recording dialog, Help and shared navigation/footer. Checked desktop 1440px and phone 390px screenshots; all five routes also checked at 320, 768 and 1366px with no document overflow. Header and workspace left edges align (100px at 1440, 20px at 390); Home is intentionally full width with aligned inner sections.

## Issues found and fixed
- Pronunciation badges had approximately 4.31:1 text contrast. Use shared pale tint and darker accent text; increase badge text to 12px.
- Help topic numbers had approximately 3.40:1 contrast. Use shared muted text and 12px type.
- Help bottom-callout body text had approximately 4.16:1 contrast. Use the shared lighter tint. Corrected solid-surface text pairs exceed 4.5:1.
- Compact recording step labels were 9.6px; essential step, guidance, clock-note and footer text is now at least 12px. At 320×740 the Start recording control remains visible and dialog width stays 320px.
- Corrected “Play previews a sample”, transient account wording before engine status arrives, “1 suggestions” and “1 script lines”.

## Validation
Production build, TypeScript and architecture pass. Browser computed-style checks confirm corrected colours, 12px labels and singular suggestion copy. Source review found no material issues. These are targeted contrast checks of solid surfaces, not a complete WCAG certification; gradients, every interaction state and native media-control internals were not exhaustively analysed. No backend, storage, generation or personal recording changes. Personal voice approval/deletion and physical device tests were not repeated.

Seven source files backed up separately before these fixes. Changes belong to the existing blue-design PR as a separately named audit commit.

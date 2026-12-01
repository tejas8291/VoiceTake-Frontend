# Pronunciation review suggestions

Scan the existing draft locally without changing script text. Suggest review of currency amounts, numeric dates/times, numbers, abbreviations, Latin-script words in Hindi/Hinglish, possible capitalized English names/brands and a small explicit Hindi review list. These are heuristics, not pronunciation error detection or general named-entity recognition. Deduplicate normalized terms and show their global line references. Prefer specific whole date/currency matches over overlapping numeric fragments.

Review opens the existing pronunciation form, preserving the relevant line speaker/settings for preview. Allow word-only preview or sentence context. Corrections remain explicit and use the existing project/shared dictionary endpoints. Original script and SRT spelling are unchanged. Never auto-save corrections, retake or block generation because a suggestion exists. No paid services, external text transmission or backend/model changes.

Validate Unicode boundaries, Hindi digits, date/currency overlaps, repeated terms/line references, language-sensitive Latin terms, selected-line preview and saved-rule editing. Unknown names and subjective delivery may be missed; numeric/date readings must be supplied by the creator.

## Validation and limitations

Automated review tests cover date/currency overlap, Hindi digits, Unicode word boundaries, repeated terms with 200 line references, language-sensitive Latin words and unchanged input data. TypeScript, production build and existing script-import checks pass. In the browser, a separate test project flagged ₹1,499, 01/12/2026, YouTube, offer and आरव. A short corrected amount preview was generated with local Omega, saved to the project dictionary and remained after reload. Context preview selected line 1 even while line 2 (Alpha speaker) was active; original script spelling stayed unchanged. Desktop/mobile screenshots captured; no horizontal overflow at 320, 390, 768 or 1440px.

The scanner cannot hear audio or guarantee a pronunciation is wrong. It does not recognize every name/brand, validate calendars, infer the intended reading of numbers, or generate spoken-number wording. English capitalized words can produce false positives. The Hindi review list is intentionally small. The existing All projects dictionary remains available, but this change's browser save test used an isolated project dictionary. Physical mobile testing and subjective voice/pronunciation listening remain unverified.

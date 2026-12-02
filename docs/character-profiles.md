# Reusable character voice profiles

In Studio, open Character profiles in the right panel and create a named character. Choose an installed local Hindi voice, narration/dialogue type, delivery, speed, gain and pauses. A saved profile is available in this browser's other projects and future episodes. Select it in a line's Character menu to copy those settings without changing text or line order. A Narrator profile can use narration type and an explicit installed voice.

Manual per-line overrides remain supported and are labelled Custom line settings. Apply the profile to that line to reset overrides. Editing and saving a profile changes its shared definition only; existing lines are not silently rewritten. Apply to assigned lines explicitly updates all lines assigned to that profile in the current project, including overridden settings. Other profiles, unassigned lines, other projects and existing generated takes remain unchanged. Generate a new narration to hear changed draft settings.

Clearing a line's character assignment keeps its existing voice/settings. Removing a script line carries no risk of shifting another line's identity: the optional character ID lives on the scene itself. Restoring a historical line restores its historical character ID too. A missing profile definition does not remove the line's concrete voice/settings; it is shown as unavailable when the character menu is present.

## Validation and limits

Up to 24 profiles, unique normalized names of 1–40 characters, UUID identity, supported delivery/speed, gain -12 to +6 dB and pauses 0–5000 whole milliseconds. Malformed optional library entries are ignored while existing project data stays intact. Applying a profile requires Hindi/Hinglish, local Kokoro and an installed corresponding voice. It cannot enable unsupported languages, cloning or true emotion prompting. Existing narrator/voice restrictions still apply.

Profiles use the same browser localStorage as drafts and are not synced by GitHub, across devices or between localhost origins. Saved takes keep the ID and concrete generation settings, not a server-side profile library. No backend schema or model changes are required; the API accepts optional character_id metadata. Existing drafts without profiles continue unchanged. No automatic character detection, new voices, profile deletion or cloud accounts are included.

Run npm run test:characters, npm run test:script, npm run test:pronunciation and npm run build.

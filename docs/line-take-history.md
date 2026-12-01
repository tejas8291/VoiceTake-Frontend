# Compare and restore a saved line

Open a generated script line, then Line versions. A full generation starts a new history; retakes and restores keep its line positions. Current and earlier saved recordings play directly, without calling TTS. Only one audio player plays at a time. Identical line recordings/settings copied through other retakes are collapsed.

Select an earlier version and choose Restore this line version. This copies its historical text, settings and audio into a new full take. Other lines and original takes remain saved. Existing global pronunciation rules are not rolled back. The draft's other lines must match the selected take and its gap/line count before restore is enabled. This prevents unsaved edits from silently disappearing.

The timing checkbox controls whether following lines stay at their current times. With fixed timing, short audio is padded and longer audio is rejected. Turn fixed timing off if a longer version should shift later lines. WAV/SRT are rebuilt from actual durations; MP3 still uses the existing export action.

History only follows ancestors of the selected take. Unrelated full generations, deleted/reordered script positions, missing history or corrupt/missing source audio are not guessed. Physical mobile playback still requires device testing. No favourites, version deletion, paid service or model change is included.

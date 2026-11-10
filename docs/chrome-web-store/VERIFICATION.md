# Chrome Web Store release — 2.1.9

Upload `animated-lyrics-2.1.9-chrome-web-store.zip` from `dist/release/`.

- Size: 413,029 bytes.
- SHA-256: `00511c5f8e4d2a6a21ba7d184912d19f1bd922523a0330dd11d0440af0dffee6`.
- Built and verified: 10 November 2026.

## Changes

- Add a Resume lyrics button that appears after manual scrolling. Clicking it returns immediately to the current lyric and continues following, without seeking or starting paused music.
- Remove automatic return-to-current detection and its timer. Manual browsing stays paused until an explicit resume, lyric seek, or song change.
- Keep the song-relative clock fixes for gapless playback and keep the popup version number hidden.
- Patch explicit renderer resume to force a scroll update, including after its internal timeout on a long line or outro.

## Verification

- All 76 Node test entries pass, including the parser file’s 56 assertions. JavaScript syntax checks and `git diff --check` pass.
- Content tests exercise the actual panel’s wheel and button handlers and verify that resume does not seek or start paused music.
- A regression using the actual bundled renderer reproduces the stale long-line position after 30 seconds and verifies that explicit resume recenters it.
- The runtime-only ZIP has manifest.json at its root, declares version 2.1.9, and excludes tests and build tools.

## Submission

The ZIP is prepared for the user to upload to the existing Animated Lyrics for YouTube Music item. Version 2.1.9 has not been uploaded or submitted by this task.

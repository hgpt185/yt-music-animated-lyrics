# Chrome Web Store release — 2.1.8

Upload `animated-lyrics-2.1.8-chrome-web-store.zip` from `dist/release/`.

- Size: 413,144 bytes.
- SHA-256: `a57a66ba2f180ecd88bb66ae744ee1b811b926039bbb5b5eb57a0190b2a51dfd`.
- Built and verified: 10 November 2026.

## Changes

- Use the current song’s player clock for gapless playback, lyric highlighting, progress, and click-to-seek. Reject playback snapshots for another song.
- Keep the manually chosen scroll position while lyric highlighting continues. Remove the Resume lyrics button and automatic return timers.
- Resume following when the user scrolls back to the current lyric and lets the gesture settle. Passing through the current lyric does not capture the scroll.
- Remove the version number from the popup.
- Apply the renderer scroll-control patch during vendor rebuilds so manual browsing cannot trigger the renderer’s own automatic scroll.

## Verification

- All 76 Node test entries pass, including the parser file’s 56 assertions. JavaScript syntax checks and `git diff --check` pass.
- Regression tests cover continuous stream offsets, track identity races, paused seeks, playback speed, partial stream durations, manual browsing, return-to-current behavior, and cancellation when scrolling past the current lyric.
- Live YouTube Music checks confirmed correct opening lyrics after automatic track changes even when the raw media clock retained hundreds of seconds from the previous track.
- Live manual browsing checks held the viewport in both directions for 40 seconds while highlighting continued. The resume button and popup version were absent.
- The latest return-to-current behavior is covered by automated tests; it was not rechecked live before packaging because the Chrome window was unavailable at that time.
- Every file in the ZIP matches its source file. The manifest is at the ZIP root and declares version 2.1.8. Tests, tools, and development files are excluded.

## Submission

Use `LISTING.md` for store copy and reviewer guidance. Upload the ZIP as an update to the existing Animated Lyrics for YouTube Music item. Building or pushing the repository does not publish the extension; the developer dashboard records upload, review, and publication status.

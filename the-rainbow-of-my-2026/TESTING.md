# Test results and limitations

Local environment: Windows Server 2022, Python 3.13.12, Streamlit 1.56.0, Chrome. The pinned application dependency installed successfully and pip reported a consistent environment.

## Automated checks

Run from the project root with the virtual environment active.

```sh
python -m pip check
python -m unittest discover -s tests -v
node tests/countdown.mjs
```

The final command uses Node.js for development testing only. Streamlit runs the site with Python alone.

- Three Python tests passed against the rendered Streamlit component. They check section order and text, local media references, optional audio defaults and the absence of response controls or tracking calls in the story.
- All 57 chapter, letter and wish entries matched the supplied text when imported. The rendering preserves the text and groups repeated words with the Thai mark ๆ.
- Countdown assertions passed with Bangkok, UTC and Los Angeles host time zones. The target is 17:00 UTC on 31 December 2026. The last millisecond still shows one second remaining. At the target and afterward the output is Happy New Year! The test uses simulated times.

## Browser checks

Tested a running local Streamlit instance in Chrome at 320, 375, 390, 430, 768 and 1440 CSS pixels. Mobile checks used viewport and touch emulation.

| Check | Result |
| --- | --- |
| Opening, chapter sequence, scroll, progress, keyboard navigation, replay | Passed. Replay returns to the opening and closes the letter. |
| Visual review of all eight chapters at all six widths | Passed. Night and café artwork loaded, rainbow and drinks animated, headings wrapped without horizontal overflow. |
| Envelope, letter, invitation, ending | Passed. The complete text and signature are reachable. The only wish button advances to the New Year scene. |
| Music | Passed. Paused initially, then played, paused and resumed on request. An intercepted 404 hid the music control while the story remained usable. |
| Reduced motion | Passed. The chapter animations and fireworks were suppressed. |
| Privacy during local navigation | No off-origin HTTP requests, form submissions, interaction WebSocket messages or changes to browser storage keys or cookies observed. |
| Final typography regression checks | Passed. The heart, two-line opening and five repeated word pairs in the letter render correctly at 320 px. The music control stays clear of the letter through the signature. All six widths passed the overflow check after the final CSS adjustment. |

## Limitations

- Mobile emulation cannot confirm behavior on physical phones, iOS Safari, Android Chrome or messaging-app webviews. Those environments and the live Community Cloud deployment remain untested.
- The countdown depends on the reader's device clock. Background tabs can delay a refresh. Each tick recomputes time from the absolute target.
- Mobile browsers may restrict volume control or suspend playback when backgrounded. The story works with music off.
- Browser observations cover the application during local testing. A hosting provider may add its own interface, cookies or operational logs.

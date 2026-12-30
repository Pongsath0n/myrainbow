# Editing the gift

Keep text files in UTF-8. Save a backup before editing the letter. Restart the application and refresh the browser after edits.

## Story and names

- **Chapter titles, subtitles and Thai paragraphs** live under `chapters` in `frontend/story.json`. Each string in `paragraphs` creates a new paragraph. Keep all eight entries in order. The eighth uses the letter instead of a paragraph list.
- **Letter** is the `letter` array in the same file. The first entry is the salutation. The last two are the greeting and signature. Edit the paragraphs between them. Keep JSON double quotes and commas. Check the result with `python -m json.tool frontend/story.json`.
- **Invitation** uses the `wish` array. Its title, closing line and neutral navigation label are in `frontend/index.html` under `id="wish"`.
- **Opening, envelope and finale** are in `frontend/index.html`. Edit the final greeting in `id="celebration"`. The browser tab title is in `app.py`.
- **Names** occur in the text above and in the graduation and drink captions in `app.py`. Search for Rung, Ong, รุ้ง and อ๋อง in those three files. Review the Thai wording and accessibility labels manually.
- **Countdown** uses the `time` element's ISO datetime in `frontend/index.html`. Keep the explicit +07:00 offset for Thailand. The script compares this instant with the reader's clock. A year change also affects story text, the book artwork and the expected date in `tests/countdown.mjs`.

## Design and media

- Change the palette variables in `#rainbow-story` at the start of `frontend/styles.css`. The night sky uses landscape and portrait paintings. Chapter captions and image alternatives are in `app.py` and `frontend/index.html`.
- Replace images under `static/illustrations/` with optimized WebP files. Preserve the filenames and transparency of the two glass cutouts. The opening uses 3:2 and 2:3 paintings. Other scenes are square. Keep the subject away from the upper corners of the arch.
- Replace `static/audio/afterglow.mp3` with a permitted MP3 to change music. Adjust `song.volume` in `frontend/script.js` if needed. Removing the file hides the music control on the next render. Playback attempts to start automatically, then starts on the first interaction when a browser blocks audible autoplay, and loops until paused.

## Sources and rights

| Material | Origin and terms |
| --- | --- |
| Personal story, letter and wishes | Supplied by Ong for this gift. Personal content, with no general reuse license granted here. |
| WebP paintings and cutouts | Original AI-generated illustrations created for this project using OpenAI image generation. The glasses were extracted from the illustrated still life. These depict symbolic scenes and imagined possibilities. No third-party stock images or real portraits were used. Use is subject to the applicable generation service terms. |
| Stars, paths, rainbow, music icon, envelope, letter and fireworks | Original CSS, markup and JavaScript artwork made for this application. |
| Afterglow | Original 16-bar synthesized piano instrumental created for this project using additive synthesis, encoded as an MP3 with FFmpeg. No third-party recordings or samples. |
| Cormorant Garamond Medium and Medium Italic | [Google Fonts](https://fonts.google.com/specimen/Cormorant+Garamond), SIL Open Font License 1.1. Keep [the bundled license](static/fonts/cormorantgaramond-OFL.txt) with the fonts. |
| Noto Sans Thai Regular and Medium | [Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans+Thai), SIL Open Font License 1.1. Keep [the bundled license](static/fonts/notosansthai-OFL.txt) with the fonts. |

All visual and audio files ship with the project. Google Fonts and external media services are unnecessary at runtime.

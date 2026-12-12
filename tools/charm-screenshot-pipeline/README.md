# Charm Screenshot Pipeline

Capture a Muse Charm app at exactly 480×480 and frame it in a rendered
Charm bezel, ready for GitHub READMEs and social posts. Built by Alex Brie
([@alexbrie on Threads](https://www.threads.com/@alexbrie)) for his own
Charm apps; the geometry is measured from a real Charm.

![Example: Shuffle Mini framed in the rendered bezel](example.png)
![Empty Charm panel, white screen](empty-panel.png)

## The pipeline

1. **Capture** — `capture.mjs` screenshots a page (local HTML file or URL)
   in headless Chromium at exactly 480×480, device scale factor 1. It
   refuses to call the result a Charm screenshot if the viewport or the PNG
   comes back any other size. Repeatable `--click "Visible text"` drives
   flows (Continue → Start → Quiz) before the shot.
2. **Frame** — `frame.py` composites the raw capture into the device:
   ~92px black bezel per side of the 480 screen (the screen is only ~72%
   of the body width on the real device), screen corner radius ~124px,
   camera notch dipping into the top center of the screen, outer shell
   closer to a circle than a square (superellipse exponent ~2.7). No
   lanyard, no buttons, no speaker holes. Output is 1688×1688 on white
   (or transparent with `--bg transparent`).

## Usage

One command, capture + frame:

```sh
./screenshot.sh path/to/app.html out.png
./screenshot.sh path/to/app.html out.png --click "Start" --click "Quiz"
```

Or the two steps separately:

```sh
node capture.mjs path/to/app.html --out shots --name home
python3 frame.py shots/home.png shots/home-framed.png
```

Already have a 480×480 screenshot? Skip capture and frame it directly:

```sh
python3 frame.py screenshot.png framed.png
```

## Requirements

- Node (any recent version; zero npm dependencies)
- A Chromium/Chrome binary for capture — found via `--chrome`, `$CHROME`,
  `$PUPPETEER_EXECUTABLE_PATH`, the Muse sandbox wrapper when present, then
  `chromium` / `google-chrome` on PATH
- Python 3 with Pillow for framing (`pip install pillow`)

## Notes for Muse agents

- A private, unshared Muse Space cannot be embedded or captured from
  outside. Capture from a local copy or repo of the app when one exists,
  get the screenshot during an edit of that Space, or ask the user for a
  screenshot and frame that.
- Keep the raw 480×480 shots next to the framed ones in a repo (for
  example `screenshots/` raw, `screenshots/framed/` framed) so the set can
  be re-framed when the rendering improves.
- Do not use photo-composite mockups of a real Charm for this; they come
  out tilted and skewed. The drawn rendering above is the approved look.

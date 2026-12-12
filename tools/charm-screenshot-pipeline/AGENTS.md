# AGENTS.md — Charm Screenshot Pipeline

You are making screenshots of a Muse Charm app, framed in a rendered
Charm bezel, for a GitHub README or a social post. Follow this file.

## Steps

1. **Get a raw 480×480 capture.**
   - Local copy or repo of the app exists: `node capture.mjs <app.html>
     --out <dir> --name <screen>`, adding `--click "Visible text"` once per
     tap needed to reach the screen you want. The tool fails loudly if the
     viewport or PNG is not exactly 480×480 — never frame a capture it
     rejected.
   - No local copy (a private, unshared Space): you cannot capture or
     embed it from outside. Get the screenshot during an edit of that
     Space, or ask the user to send one. Do not guess a Space URL.
2. **Frame it.** `python3 frame.py <raw.png> <framed.png>`. Defaults are
   the measured device geometry; do not retune them per app.
3. **Look at the framed output yourself** before delivering or committing
   it. Check the content is upright, nothing important is under the camera
   notch or clipped by the corners, and the bezel looks like the example
   in `README.md`.
4. **In a repo**, keep raw shots and framed shots side by side
   (`screenshots/` and `screenshots/framed/`) and point the README at the
   framed ones. Lots of screenshots is the point.

## Do not

- Do not composite screenshots into a photo of a real Charm. It comes out
  tilted and skewed; the drawn rendering is the approved look.
- Do not add a lanyard, buttons, or speaker holes to the rendering, and do
  not make the outer shell a flat-sided squircle — it is closer to a
  circle than a square.
- Do not claim a screenshot is at Charm size unless capture verified
  480×480.

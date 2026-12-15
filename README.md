# Edit Lab

[Try the interactive demo](https://jacob-ondrasik06.github.io/#edit) · [Test runs](https://github.com/Jacob-Ondrasik06/edit-lab/actions/workflows/checks.yml) · [My other projects](https://github.com/Jacob-Ondrasik06/Jacob-Ondrasik06/blob/main/PROJECTS.md)

Two pool balls cross at the start of a shot. A tracking ring helps the viewer pick out the stripe, but only if it appears after the overlap.

I used AI-assisted scripting to compare three edits on the same timeline. The clean shot, question-only version and tracked version shared the same audio. I hand-checked 18 positions on a 1280 × 720 proxy. This public example recreates the motion in the browser with drawn shapes so the source footage stays private.

## Step through the cue

* **Frame 6** is the first measured position. The ring is hidden.
* **Frames 7–36** use interpolated positions. A fast entrance and a slower fade keep the ring from snapping on or off.
* **Frame 22** puts the center at (321, 475). Switch versions here to see how the overlay changes the shot.
* **Frame 37** removes the ring before the rest of the play.

The [JavaScript port](track.mjs) uses the same coordinates, easing and timing as my Python/OpenCV edit. The demo shows two seconds at 30 fps. Motion outside frames 6–40 is extrapolated for the illustration.

```sh
node --input-type=module -e "import {pose} from './track.mjs'; console.log(pose(22))"
node --test
```

Node.js 22 or newer. [Tests](track.test.mjs) check the measured points, halfway interpolation, fade boundaries and invalid frame requests.

The wider Edit Lab project compares nine cuts across pool, motorcycle and hiking footage. I use synced playback to judge framing, titles and sound. The timing tests verify the edit mechanics. They cannot tell me which version viewers prefer.

---

An independent project by [Jacob Ondrasik](https://github.com/Jacob-Ondrasik06), developed with AI-assisted coding and review.

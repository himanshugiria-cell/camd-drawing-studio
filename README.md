# CAMD Drawing Studio

[Open CAMD Drawing Studio on GitHub Pages](https://himanshugiria-cell.github.io/camd-drawing-studio/)

A Semester II Computer Aided Machine Drawing teaching studio for Poornima Institute of Engineering & Technology, Jaipur. Based on the 2025–26 CAMD Lab Manual (252ME3-31), the studio follows the visual design of the Semester I CAEG Drawing Studio. Teachers and students can follow AutoCAD 2020 command sequences, inspect original plates, switch drawing overlays, practise viva questions and save progress in their browser.

| Manual sequence | Work covered |
|---|---|
| Zero Lab | Sheet layout, title block, projection and drawing conventions |
| Exercise I | Basic AutoCAD drawing, editing, display, annotation and hatch commands |
| Exercise II · Sheet 1 | Front, side and top views of a webbed bracket, forked boss and arm casting |
| Exercise III · Sheet 2 | Full, half, broken-out, revolved, offset and removed sections |
| Exercise IV · Sheet 3 | Screw heads, grub screws, set-screw ends, studs and tapped holes |
| Exercise V | Hexagonal nut, bolt and washer assembly |
| CAD practice · Sheet 4 | Spanner, bracket, four thread profiles, riveted lap joints and protected flange coupling |

## Open or publish

Open `index.html` locally, or serve the repository root with `python3 -m http.server 8000`. For GitHub Pages, select **Deploy from a branch → main → / (root)**. The site uses relative paths and requires no build or package installation.

## Edit the studio

- `index.html`, `style.css` and `script.js` provide the interface and interactions.
- `sheets/catalog.js` lists lessons and manual pages. The individual lesson files supply labelled geometry in millimetres.
- `sheets/teaching.js` and `sheets/tools.js` contain instructional notes, viva answers and command guidance.
- `assets/` holds the manual illustrations. Lessons identify classroom dimensions and assumptions where the source leaves a choice.

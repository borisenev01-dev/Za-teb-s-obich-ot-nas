# MEAWI4 Spatial Functions

An interactive study site for the MEAWI4 course on functions of several variables: 16 topics with live 3D figures, worked examples, practice problems, past exam questions with solutions, a timed mock exam, a 3D lab and a formula sheet.

It is a plain static site. There is no build step, and nothing is loaded from other servers.

## Run it

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly also works.

## Publish it with GitHub Pages

In the repository, go to **Settings → Pages**, choose **Deploy from a branch**, and pick the branch and the `/ (root)` folder.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Page shell: header, tabs, footer |
| `css/style.css` | All styling, light and dark |
| `js/data.js` | All course content: topics, exam questions, mock exam, accuracy notes |
| `js/app.js` | Views, figures, progress and the 3D lab |
| `vendor/` | KaTeX 0.16.9, Plotly 2.35.2 and the Archivo font, with their licences |

To change or add content, edit `js/data.js`. Maths is LaTeX between `$...$`; in this file each backslash is written twice (`\\frac`).

Progress is stored in the browser (`localStorage`), so it does not follow you to another device.

## Birthday page

`za-teb/` holds a separate, self-contained page in Bulgarian ("За теб, с обич от нас"). It shares nothing with the study site. It is hosted outside GitHub. The family videos live in `za-teb/media/`, which is ignored by git on purpose: never commit them. Text is in `za-teb/index.html`, styling in `za-teb/style.css`, behaviour in `za-teb/script.js`.

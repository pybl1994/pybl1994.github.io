# Binghan & Friends — website source

A free, non-commercial teaching and science-communication website:
*Explore. Learn. Chill.* 一起探索，一起学习。

This folder is the complete, maintainable source of the site that
lives at <https://pybl1994.github.io/>. It is plain HTML, CSS and
vanilla JavaScript — no framework, no build step required to run.
If you can read Python, you can maintain this; a short primer for
Python programmers is at the end.

## Run it locally

```bash
cd binghan-friends-site
python3 -m http.server 8000
# open http://localhost:8000
```

(A local server is needed because the JavaScript uses ES modules,
which browsers refuse to load from `file://` URLs.)

## Directory structure

```
index.html                  Page structure and all static text/markup
css/
  base.css                  Layout and components (original design system)
  notebook.css              Coloured-pencil surfaces, language toggle, petrichor palette
  handwriting.css           Handwriting fonts and sizes (Dancing Script + Ma Shan Zheng)
  cosmic-gateway.css        The entrance: painted scenes, door, scale ruler
  seasons.css               Seasonal palettes/backdrop, season orbit, responsive gateway
data/                       EDITABLE CONTENT (start here for most changes)
  translations.js           Every UI string, English + Chinese
  courses.js                Subjects, 45 courses, sample PDFs, chapters
  blog-posts.js             Blog posts, English + Chinese
js/
  main.js                   Entry point: starts every module, in order
  state.js                  Shared state: language, reduced-motion, registry
  language.js               EN / 中文 switching
  navigation.js             View switching (home/catalogue/about/blog/…)
  catalogue.js              Subject grid + searchable course catalogue
  course-page.js            One course's page + PDF preview modal
  course-demo.js            Small per-subject animation on course pages
  calculus-demo.js          Interactive Lab: differentiation/integration 1D·2D·3D
  blog.js                   Blog rendering
  gallery.js                "Beyond the glass" carousel + paper-figure card
  seasons.js                Four seasons: backdrop painting + accent colours
  audio.js                  Debussy, Clair de lune player (door music)
  cosmic-gateway.js         Scroll journey: universe → Milky Way → Solar System → seasons
  early-paint.js            Tiny pre-paint script (no flash for returning visitors)
assets/
  images/                   Photos, paintings, figures, icons, posters
  video/                    Season backdrop loops + blog dog video
  audio/                    clair-de-lune.mp3
  documents/                Sample PDFs (replace with real notes)
build.py                    Optional packaging (see Deployment)
```

CSS files are linked from `index.html` **in the order listed
above** and later files intentionally override earlier ones —
that stacking is how the design evolved (notebook → petrichor →
handwriting → gateway → seasons). Keep the order.

## How it works, module by module

- **index.html** holds the static skeleton: header, hero (betta
  fish + Hubble/Webb carousel), paper-figure card, exploration
  areas, and empty containers that JavaScript fills (course grid,
  blog list, course detail, …). Static text carries
  `data-i18n="key"` attributes; the actual words live in
  `data/translations.js`.
- **js/early-paint.js** runs synchronously before first paint:
  if the visitor already entered this session
  (`sessionStorage: bf-cosmic-entered`) the gateway is hidden
  immediately; the saved season (`localStorage: bf-season`) and
  language (`bf-lang`) are applied so nothing flashes.
- **js/main.js** imports every module and starts them in the
  same order the original single-file script ran, then applies
  the saved language, which triggers the first render of all
  dynamic sections.
- **js/state.js** is the shared-globals module: current language,
  `pick(en, zh)` helper, reduced-motion flag, and a registry of
  "re-render yourself when the language changes" callbacks.
- **js/language.js** fills `data-i18n` text from
  `data/translations.js`, then calls the registry so each module
  re-renders its dynamic text. The visitor's place (open course
  or post, scroll position) is preserved.
- **js/navigation.js** shows/hides views. The site is one page;
  "views" are sections, like turning notebook pages.
- **js/catalogue.js + data/courses.js** render the subject grid
  and the searchable/filterable course catalogue.
- **js/course-page.js** builds one course's page (chapters,
  PDFs with preview modal, prerequisites) and starts its demo.
- **js/calculus-demo.js** is the Interactive Lab centrepiece.
  Differentiation = "how fast is it changing here?" (slope /
  gradient); integration = adding tiny pieces (`dx`, `dx·dy`,
  `dx·dy·dz`). The readout shows the numerical sum converging
  to the true value as the slice count *n* grows.
- **js/gallery.js** rotates the Hubble/Webb images and the
  Paper I / II / III figure card (tabs, captions in
  `index.html` as `data-title` / `data-note` attributes).
- **js/seasons.js** owns the four seasons: backdrop video,
  poster, accent palette (CSS variables in `css/seasons.css`),
  the little Earth menu in the navigation, and persistence.
- **js/cosmic-gateway.js** is the entrance: a scroll-driven
  camera move across three painted scenes plus the season-choice
  orbit (Earth's 23.5° axial tilt, Northern-Hemisphere seasons —
  deliberately *not* distance-based). The door ("Enter with
  sound / Enter in silence") starts `js/audio.js` if chosen.
- **js/audio.js** plays the public-domain Clair de lune
  recording, fetched only after the visitor chooses sound,
  with gentle fades and a mute switch.

## Editing content (the common jobs)

### Change any wording
Edit `data/translations.js` (both languages). For hero/About
prose that lives in `index.html`, edit there — English and
Chinese blocks sit side by side (`data-lang-block="en"/"zh"`).

### Add a course
Add one line to `COURSES` in `data/courses.js`:

```js
{s:"physics", level:"University", title:"Astrophysics", desc:"…"},
```

Optionally add its Chinese title/description to `COURSE_CHINESE`
in the same file, keyed `"University|Astrophysics"`. The
catalogue, counts and search update automatically.

### Add real PDFs
Put the file in `assets/documents/`, then point a `DOCS` entry
in `data/courses.js` at it (`file:"assets/documents/…"`).

### Add a blog post
Add an object to the top of `POSTS` in `data/blog-posts.js`
(id, cat, date, title, excerpt, body = one string per
paragraph), and its Chinese version in `POST_CHINESE` under the
same id. Optional `video:` / `poster:` paths under `assets/`.

### Add/replace a paper figure
Put the image in `assets/images/`, then edit the corresponding
`<img class="paper-slide" …>` in `index.html` — caption text is
in its `data-title` / `data-note` (and `-zh`) attributes.

### Change a season painting/video
Replace the files in `assets/images/season-…-poster.jpg` and
`assets/video/season-…​.webm/.mp4` (keep the names), or edit
the `SEASONS` table at the top of `js/seasons.js`.

## Deployment (GitHub Pages)

The source tree *is* the website. With ordinary git:

```bash
git add -A && git commit -m "Update site" && git push
```

GitHub Pages serves `index.html` from the repository root; no
build step, no backend.

`build.py` covers two special cases (standard library only):

- `python3 build.py` — copy the tree to `dist/` unchanged.
- `python3 build.py --single-file` — inline everything into one
  `dist/index.html` (~17 MB) for sharing as a single file.
- `python3 build.py --connector` — for uploading through the
  Muse GitHub connector, which only accepts UTF-8 text files
  and rejects very large requests: media is split into
  `dist/assets/a1.js…a7.js` base64 chunks (~2 MB each) plus a
  small loader in `dist/index.html`. Push `index.html` and the
  chunks in batches of about 4 MB. You do **not** need this
  mode if you deploy with `git push`.

## A primer for a Python programmer

- **HTML** is the document tree: nested tags like
  `<section><h2>Title</h2></section>`. Think of it as a nested
  data structure the browser renders. `id` = unique name,
  `class` = reusable label (like a CSS "type").
- **CSS** is pattern-matching on that tree: `selector { property:
  value; }` means "every element matching selector gets these
  styles". When rules conflict, the more specific selector wins;
  ties are broken by file order (later wins) — the "cascade".
  `--name: value` defines a variable, used as `var(--name)`.
- **JavaScript** here is vanilla (no framework). ES modules are
  Python imports: `import { pick } from './state.js'` ≈
  `from state import pick`, and `export function pick…` ≈ a
  public function. Imported `let` variables are *live*: if
  `state.js` changes `currentLanguage`, every importer sees the
  new value (unlike Python's `from x import y` copy).
- **The DOM** is the live document tree as objects:
  `document.getElementById('courseGrid')` finds an element;
  setting `.innerHTML` replaces its children with parsed HTML;
  `.textContent` sets plain text safely.
- **Events** are callbacks: `button.addEventListener('click',
  function () { … })` ≈ registering a handler. Animation uses
  `requestAnimationFrame(loop)`, which asks the browser to call
  `loop` before the next repaint (~60×/second) — the canvas
  demos redraw each frame from a time parameter.
- **Canvas** (`<canvas>`) is immediate-mode 2D drawing, like
  matplotlib without the figure: paths, fills, text, in pixel
  coordinates with y pointing *down*.
- **localStorage** is a tiny persistent key–value store in the
  browser (like a dict that survives reloads, per site). We use
  `bf-lang` and `bf-season`; `sessionStorage` (`bf-cosmic-entered`)
  lasts only for the tab session.
- Debugging: open the browser's developer console (F12). Errors
  name the file and line, just like a Python traceback.

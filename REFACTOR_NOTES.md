# Refactor notes — 2026-12-12

Source: `~/workspace/your_files/mr-liu-s-classroom/mr-liu-s-classroom.html`
(single exported file, ~16 MB, 5,150 lines). Backup untouched at
`~/workspace/website-backup-2026-12-12/` and GitHub branch
`backup-before-refactor-2026-12-12`. The Muse artifact was not modified.

## What was done

- **Media extracted**: all 43 unique base64 assets decoded to real
  files under `assets/images|video|audio|documents/` with
  descriptive names (hash-verified against the original files).
  Correct extensions/MIME: Clair de lune is MP3, season loops
  WebM+MP4, sample documents PDF. No base64 left in source
  (except tiny inline SVG squiggle data URIs in CSS, as before).
- **Recovered media**: spring/autumn/winter season videos were
  referenced by constructed URL in the original and therefore
  *not* inlined in the export (they would 404 on the current
  GitHub Pages build). The original files were recovered and are
  included as `assets/video/season-{spring-sakura,autumn-maple,
  winter-snow}.{webm,mp4}` — 49 media files total.
- **CSS split + consolidated**: the 1,570-line `<style>` block
  (original design + notebook + petrichor + four successive
  handwriting layers + gateway + seasons) became five files in
  the same cascade order. A cascade analysis removed 1,044
  redundant declarations (exact media+selector+property duplicates
  where a later rule always wins; `!important` respected).
  Selector lists were expanded where only some selectors were
  overridden. Responsive rules stay inside their layer files.
- **JS split into ES modules** (see README): data separated from
  logic (`data/translations.js`, `data/courses.js`,
  `data/blog-posts.js`); gateway, seasons, audio, language,
  navigation, catalogue, course page, calculus demo, course
  demos, blog and galleries each own a module. Code chunks were
  moved largely verbatim; cross-module wiring uses imports plus
  a small language-refresh registry in `js/state.js` instead of
  the original `window.__*` globals (all removed).
- **Renames** (descriptive, behaviour-neutral): `LANG` →
  `currentLanguage`, `L()` → `pick()`, `I18N` → `UI_TEXT`,
  `gw` → `gatewayElement`, `raf` → `animationFrameId`,
  `anim` → `courseDemoAnimation`, `state` → `catalogueFilter`,
  `esc` → `escapeHtml`, `reduced` → `prefersReducedMotion`,
  `CATS/POST_ZH/…` → `POST_CATEGORIES/POST_CHINESE/…`.
  DOM ids/classes, localStorage keys (`bf-lang`, `bf-season`,
  `bf-cosmic-entered`), text content and timings unchanged.
- **Audio extracted** from the gateway door code into
  `js/audio.js` (same volume, fades, loop, toggle behaviour).
- **build.py** (stdlib only): plain copy, `--single-file`
  (~17 MB inlined), and `--connector` (media as ~2 MB base64
  JS chunks + loader) for the UTF-8-only GitHub connector.

## Verification performed

- `node --check` passes on every JS/data file, on the bundled
  single-file inline scripts, and on every connector chunk.
- Import graph check: every imported name is exported by its
  target module.
- CSS equivalence: effective winning declarations computed for
  old vs new CSS — 3,054 winners both sides, identical except
  one whitespace-only difference inside a gradient value.
- Visible text (tags stripped, incl. alt/title/data-note
  attributes): byte-identical old vs new (23,924 chars).
- All 115 `data-i18n` keys, all element ids and storage keys
  preserved (ids/classes that "moved" live in JS templates).
- Local HTTP serve + fetch of every referenced file (80 refs
  incl. constructed season paths): no 404s.
- Runtime smoke test in Node with a minimal DOM stub built from
  the real index.html: `main.js` executes end-to-end (gateway
  init, seasons, galleries, calculus demo), language switches
  EN→中文→EN, catalogue and blog render. This caught and fixed
  one real bug (gateway language refresh calling a removed
  audio-label function).
- `build.py` all three modes run; connector output has no
  leftover data URIs except 1×1 placeholder pixels, and the
  audio element receives `window.__A[n]` (not the placeholder
  bug that broke the first GitHub deployment).

## Not done / risks

- **No headless browser** was available in this environment
  (no Chromium/Playwright), so no screenshot pixel comparison.
  Mitigations: CSS winner-equivalence proof, identical visible
  text/DOM ids, runtime smoke test. A visual pass on the live
  deployment is still recommended before announcing.
- CSS consolidation only removes *exact* selector/property
  duplicates. Shorthand/longhand interactions (e.g. `font` vs
  `font-size`) and cross-selector specificity overlaps were
  deliberately left untouched — some dead-ish rules remain,
  by design, where removal could change computed styles.
- The calculus demo and gateway canvas code were moved verbatim
  (with renames + module headers); internal variable names
  inside those large functions are mostly original. Comments
  explaining the maths already existed and were kept.
- One pre-existing mojibake string was preserved verbatim
  (astronomy subject description in Chinese contains replacement
  characters in the original export) — fixing it would change
  content, so it was left for Binghan to approve.
- `dist/` is generated output (gitignored); regenerate with
  `python3 build.py [--single-file|--connector]`.

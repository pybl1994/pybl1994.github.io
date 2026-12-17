#!/usr/bin/env python3
"""
build.py — prepare a deployable copy of the site in dist/.

The source tree (index.html + css/ + js/ + data/ + assets/) is
already a complete static website: GitHub Pages can serve it
as-is, and `python3 -m http.server` runs it locally. This
script exists for the two situations where a single folder of
plain files is not quite enough:

  python3 build.py
      Copy the source tree to dist/ unchanged (and sanity-check
      that every referenced file exists). Deploy dist/ anywhere
      static: GitHub Pages via git push, Netlify, a USB stick.

  python3 build.py --single-file
      Inline CSS, JavaScript and media into ONE dist/index.html
      (~16 MB, mostly the Clair de lune MP3). Handy for sharing
      the whole site as a single file. Note: the three
      non-summer season videos are referenced by constructed
      URL in js/seasons.js, so they are inlined by replacing
      the constructed paths with data URIs in a lookup table.

  python3 build.py --connector
      Like --single-file, but then split the inlined media back
      out into dist/assets/a1.js, a2.js, ... base64 chunks of
      ~2 MB each, with a tiny loader in index.html. This is the
      format the Muse GitHub connector can upload: it only
      accepts UTF-8 text files and rejects very large requests,
      so binary media travels as base64 text in small pieces.
      Push index.html and assets/*.js in batches of ~4 MB.
      (If you deploy with ordinary `git push`, you do not need
      this mode at all — push the source tree as-is.)

Standard library only. Run from the site root.
"""

import base64
import mimetypes
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, "dist")

# JavaScript modules in dependency order for single-file bundling.
# (In the source tree the browser resolves imports itself; here we
# concatenate, so data and state must come before their users, and
# main.js — which starts everything — comes last.)
JS_ORDER = [
    "data/translations.js",
    "data/courses.js",
    "data/blog-posts.js",
    "js/state.js",
    "js/language.js",
    "js/catalogue.js",
    "js/course-demo.js",
    "js/navigation.js",
    "js/course-page.js",
    "js/blog.js",
    "js/calculus-demo.js",
    "js/gallery.js",
    "js/seasons.js",
    "js/audio.js",
    "js/cosmic-gateway.js",
    "js/main.js",
]
CSS_ORDER = [
    "css/base.css",
    "css/notebook.css",
    "css/handwriting.css",
    "css/cosmic-gateway.css",
    "css/seasons.css",
]


def read(path):
    with open(os.path.join(ROOT, path), encoding="utf-8") as f:
        return f.read()


def media_data_uri(relative_path):
    """Read a media file and return it as a base64 data URI."""
    full = os.path.join(ROOT, relative_path)
    mime, _ = mimetypes.guess_type(full)
    if relative_path.endswith(".mp3"):
        mime = "audio/mpeg"
    elif relative_path.endswith(".webm"):
        mime = "video/webm"
    elif relative_path.endswith(".mp4"):
        mime = "video/mp4"
    with open(full, "rb") as f:
        encoded = base64.b64encode(f.read()).decode("ascii")
    return f"data:{mime};base64,{encoded}"


def check_references():
    """Warn about any local file referenced but missing."""
    missing = []
    for dirpath, _dirs, files in os.walk(ROOT):
        if "dist" in dirpath:
            continue
        for name in files:
            if not name.endswith((".html", ".css", ".js")):
                continue
            text = open(os.path.join(dirpath, name), encoding="utf-8").read()
            for ref in re.findall(r'"(assets/[^"]+)"', text):
                if "'" in ref or ref.endswith('/'):
                    continue  # constructed path, e.g. "assets/video/" + base
                if not os.path.exists(os.path.join(ROOT, ref)):
                    missing.append(ref)
    for ref in sorted(set(missing)):
        print(f"  warning: referenced but missing: {ref}")
    return not missing


def build_plain():
    if os.path.exists(DIST):
        shutil.rmtree(DIST)
    os.makedirs(DIST)
    for item in ["index.html", "css", "js", "data", "assets"]:
        src = os.path.join(ROOT, item)
        dst = os.path.join(DIST, item)
        if os.path.isdir(src):
            shutil.copytree(src, dst)
        else:
            shutil.copy(src, dst)
    print("dist/ ready: plain static site (deploy as-is).")


def bundle_single_file():
    """Return one HTML string with CSS/JS/media inlined."""
    html = read("index.html")

    # Inline stylesheets, in link order (cascade order matters).
    css = "\n".join(read(path) for path in CSS_ORDER)
    # CSS url(../assets/...) -> url(assets/...) before inlining media.
    css = css.replace('url("../assets/', 'url("assets/')
    html = re.sub(r'<link rel="stylesheet"[^>]*>\n?', "", html)
    html = html.replace("</head>", f"<style>\n{css}\n</style>\n</head>", 1)

    # Inline the early-paint script.
    early = read("js/early-paint.js")
    html = html.replace(
        '<script src="js/early-paint.js"></script>',
        f"<script>\n{early}\n</script>")

    # Concatenate JS modules: drop import statements and the
    # `export` keyword; everything shares one scope, which is
    # safe because top-level names are unique across modules.
    js_parts = []
    for path in JS_ORDER:
        code = read(path)
        code = re.sub(r"import\s*\{[^}]*\}\s*from\s*'[^']+';", "", code, flags=re.S)
        code = re.sub(r"^export\s+(function|const|let|var)\s", r"\1 ", code, flags=re.M)
        js_parts.append(f"/* ===== {path} ===== */\n{code}")
    js = "\n".join(js_parts)
    html = html.replace(
        '<script type="module" src="js/main.js"></script>',
        f"<script>\n{js}\n</script>")

    # Inline every media file referenced by path. Season videos
    # are built by string concatenation in seasons.js /
    # cosmic-gateway.js ("assets/video/" + base + ".webm"), so
    # those are handled by a lookup table injected below.
    asset_paths = sorted(set(re.findall(r'["\'](assets/[^"\']+)["\']', html)))
    for path in asset_paths:
        if os.path.isfile(os.path.join(ROOT, path)):
            uri = media_data_uri(path)
            html = html.replace(f'"{path}"', f'"{uri}"')
            html = html.replace(f"'{path}'", f"'{uri}'")

    season_media = {}
    for season in ["spring-sakura", "summer-rain", "autumn-maple", "winter-snow"]:
        for kind, folder, ext in [("poster", "images", "jpg"),
                                  ("webm", "video", "webm"),
                                  ("mp4", "video", "mp4")]:
            rel = f"assets/{folder}/season-{season}" + (
                "-poster.jpg" if kind == "poster" else f".{ext}")
            season_media[rel] = media_data_uri(rel)
    lookup = (
        "<script>window.__seasonMedia = "
        + repr(season_media).replace("'", '"')
        + ";</script>\n")
    html = html.replace("</head>", lookup + "</head>", 1)
    # Rewrite constructed season paths to consult the lookup.
    html = html.replace(
        'video.poster="assets/images/"+base+"-poster.jpg";',
        'video.poster=window.__seasonMedia["assets/images/"+base+"-poster.jpg"];')
    html = html.replace(
        'seasonVideo.poster="assets/images/"+base+"-poster.jpg";',
        'seasonVideo.poster=window.__seasonMedia["assets/images/"+base+"-poster.jpg"];')
    html = re.sub(
        r"""'<source src="assets/video/'\+base\+'\.(webm|mp4)" type="video/\1">""",
        r"""'<source src="'+window.__seasonMedia["assets/video/"+base+".\1"]+'" type="video/\1">""",
        html)
    return html


def build_single_file():
    if os.path.exists(DIST):
        shutil.rmtree(DIST)
    os.makedirs(DIST)
    html = bundle_single_file()
    with open(os.path.join(DIST, "index.html"), "w", encoding="utf-8") as f:
        f.write(html)
    print(f"dist/index.html ready: single file, {len(html)/1e6:.1f} MB.")


def build_connector():
    """Single-file bundle, then media split into base64 JS chunks."""
    html = bundle_single_file()
    pattern = re.compile(r"data:[^;,]+;base64,[A-Za-z0-9+/=]+")
    unique = list(dict.fromkeys(pattern.findall(html)))
    index_of = {uri: i + 1 for i, uri in enumerate(unique)}

    # CSS url("data:...") -> var(--asset-n), filled by the loader.
    html = re.sub(r'url\("(data:[^";]+;base64,[^"]+)"\)',
                  lambda m: f"var(--asset-{index_of[m.group(1)]})", html)
    # HTML attributes src/href/poster="data:..." -> placeholder +
    # data-asset="n". Only inside tags (a leading '<' on the line
    # segment), never in JavaScript assignments like audio.src=.
    pixel = ("data:image/gif;base64,"
             "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7")
    def attribute_repl(m):
        return f'{m.group(1)}="{pixel}" data-asset="{index_of[m.group(2)]}"'
    html = re.sub(r'(?<=[<\s])(src|href|poster)="(data:[^";]+;base64,[^"]+)"',
                  attribute_repl, html)
    # Remaining JS string literals "data:..." -> (window.__A[n]).
    html = re.sub(r'''["'](data:[^"';]+;base64,[^"']+)["']''',
                  lambda m: f"(window.__A[{index_of[m.group(1)]}])"
                  if m.group(1) in index_of else m.group(0), html)
    # The season lookup table values are data URIs in an object;
    # the regex above already rewrote them to window.__A[n]
    # expressions, which is exactly what we want.

    # The Clair de lune MP3 is ~43% of the bundle by weight, yet
    # js/audio.js only needs it after "Enter with sound". In the
    # plain source tree the browser fetches it lazily; bundling
    # must not undo that, or silent visitors download 5.6 MB of
    # base64 before the main script can start (2026-12-14).
    # Keep audio out of the initial chunks and load it on demand.
    audio_indexes = [i for i, uri in enumerate(unique, 1)
                     if uri.startswith("data:audio/")]
    for i in audio_indexes:
        part_count = -(-len(unique[i - 1]) // 1_800_000)
        file_list = ",".join(
            f'"assets/audio{n}.js"' for n in range(1, part_count + 1))
        lazy = (
            f"(function(el){{var files=[{file_list}],next=0;"
            "function step(){if(next>=files.length){"
            f"el.src=window.__A[{i}];"
            "if(soundIsOn){el.volume=0;playAudio();"
            "fadeVolumeTo(TARGET_VOLUME,2400);}return;}"
            "var s=document.createElement(\"script\");"
            "s.src=files[next++];s.onload=step;"
            "document.head.appendChild(s);}step();})(audioElement);")
        html = html.replace(
            f"audioElement.src = (window.__A[{i}]);", lazy)

    # Chunk the assets into ~2 MB JS files (splitting long
    # strings across chunks with += when needed).
    chunks, current, size = [], [], 0
    for i, uri in enumerate(unique, 1):
        if i in audio_indexes:
            continue
        parts = [uri[j:j + 1_800_000] for j in range(0, len(uri), 1_800_000)]
        for part_index, part in enumerate(parts):
            entry = (f'window.__A[{i}]="{part}";\n' if part_index == 0
                     else f'window.__A[{i}]+="{part}";\n')
            if size + len(entry) > 2_200_000 and current:
                chunks.append(current)
                current, size = [], 0
            current.append(entry)
            size += len(entry)
    if current:
        chunks.append(current)

    if os.path.exists(DIST):
        shutil.rmtree(DIST)
    os.makedirs(os.path.join(DIST, "assets"))
    names = []
    for chunk_index, entries in enumerate(chunks, 1):
        name = f"assets/a{chunk_index}.js"
        names.append(name)
        with open(os.path.join(DIST, name), "w", encoding="utf-8") as f:
            f.write("window.__A=window.__A||{};\n" + "".join(entries))

    # Audio chunks, fetched only by the lazy loader above.
    audio_names = []
    for i in audio_indexes:
        uri = unique[i - 1]
        parts = [uri[j:j + 1_800_000]
                 for j in range(0, len(uri), 1_800_000)]
        for part_index, part in enumerate(parts):
            name = f"assets/audio{len(audio_names) + 1}.js"
            audio_names.append(name)
            entry = (f'window.__A[{i}]="{part}";\n' if part_index == 0
                     else f'window.__A[{i}]+="{part}";\n')
            with open(os.path.join(DIST, name), "w",
                      encoding="utf-8") as f:
                f.write("window.__A=window.__A||{};\n" + entry)

    scripts = "".join(f'<script src="{name}"></script>' for name in names)
    # Load the ~13 MB of asset chunks AFTER the page body (and the
    # door) has painted, just before the main bundle runs. In the
    # <head> they blocked first paint entirely on slow connections
    # ("loads forever", dead door buttons — 2026-12-13). The
    # early-paint failsafe handles clicks while chunks download.
    # The __seasonMedia lookup references window.__A, so it must
    # move after the chunks too.
    lookup_match = re.search(
        r"<script>window\.__seasonMedia = .*?</script>\n", html, re.S)
    lookup = ""
    if lookup_match:
        lookup = lookup_match.group(0)
        html = html.replace(lookup, "", 1)
    marker = "<script>\n/* ===== data/translations.js"
    assert marker in html
    html = html.replace(marker, scripts + lookup + marker, 1)
    loader = (
        "<script>(function(){"
        "document.querySelectorAll('[data-asset]').forEach(function(el){"
        "var v=window.__A[el.getAttribute('data-asset')];if(!v)return;"
        "if(el.hasAttribute('src'))el.src=v;"
        "if(el.hasAttribute('href'))el.href=v;"
        "if(el.hasAttribute('poster'))el.poster=v;});"
        "Object.keys(window.__A).forEach(function(k){"
        "document.documentElement.style.setProperty("
        "'--asset-'+k,'url(\"'+window.__A[k]+'\")');});"
        "})();</script>")
    html = html.replace("</body>", loader + "</body>", 1)

    with open(os.path.join(DIST, "index.html"), "w", encoding="utf-8") as f:
        f.write(html)
    total = sum(os.path.getsize(os.path.join(DIST, n)) for n in names)
    audio_total = sum(os.path.getsize(os.path.join(DIST, n))
                      for n in audio_names)
    print(f"dist/ ready for connector upload: index.html "
          f"({len(html)/1e6:.1f} MB) + {len(names)} asset chunks "
          f"({total/1e6:.1f} MB loaded up front) + "
          f"{len(audio_names)} audio chunks "
          f"({audio_total/1e6:.1f} MB, only on 'Enter with sound'). "
          f"Push in batches of ~4 MB.")


def main():
    check_references()
    if "--connector" in sys.argv:
        build_connector()
    elif "--single-file" in sys.argv:
        build_single_file()
    else:
        build_plain()


if __name__ == "__main__":
    main()

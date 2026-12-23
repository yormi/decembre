# app/

Web-app UI source. Entry = `app/index.html`, assembled from `@include` partials by `scripts/build.mjs`. `dist/index.html` is a gitignored build artifact — never edit; dev server rebuilds on save.

Layout mirrors the navigation:

- `core/` — app-wide chrome: router (`setPage`/`setCrop`/`toggleAdmin`), menus, shared crop state + greenhouse constants, solar/week helpers. Never names a page: each page folder has a `module.js` that brings its scripts and calls `registerModule` (contract: `core/modules.js`). New page = its folder + include lines in `index.html` (css, html, `module.js`). Powers both operator and admin.
- `operator/` — operator-facing pages, `<section>/<function>/<crop>/` (e.g. `operator/nutrition/foliar/tomato/`, `operator/effeuillage/lettuce/`, `operator/lumiere/lettuce/`). A page that serves all crops from one shared toggle drops the `<crop>` level (e.g. `operator/nutrition/fertigation/`).
- `admin/` — admin pages: `nutrition/{bilan,builder,historique}/`, `irrigation/<crop>/`, `diagnostic/`, `week/`, `rendement/`, `croquis/`.
- `lib/` — shared styles + cross-cutting primitives (`global.css`, `admin.css`, `sun.js`, `spec-strings.js`, `tomato.css`).

Elm island: `admin/nutrition/bilan/tomato/Main.elm` is the tomato Bilan (`elm.json` at repo root; `build.mjs` compiles it to `dist/elm-bilan-tomato.js` every build, watches `.elm`). The legacy JS Bilan lives in `admin/nutrition/bilan/tomato.backup/`, reachable via the « Tomates (backup) » crop button; verifier + `loadTomatoApp` target it (jsdom doesn't load the external Elm script).

Partials also pull model/spec code from `nutrition/` and `yield-range/` (each subproject's `domain/` + `protocol/`). `nutrition/lib/` holds nutrition-shared helpers (`format.js`, `pourquoi.js`, …) and stays put.

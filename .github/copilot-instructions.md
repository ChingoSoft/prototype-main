## Repo overview

This is a small static website (HTML/CSS/JS) based on the "Furni" Bootstrap template from Untree.co. The site is not a Node/React/Vue app — it is static files served as-is. Key top-level files and folders:

- `index.html`, `about.html`, `product.html`, `shop.html`, `cart.html`, `checkout.html`, `contact.html`, `thankyou.html`
- `css/` — `bootstrap.min.css`, `style.css`, `tiny-slider.css`
- `js/` — `bootstrap.bundle.min.js`, `tiny-slider.js`, `sliders.js`, `custom.js`
- `images/` — all static assets used by pages
- `README.txt` — template metadata (Untree.co)

Agents should treat this repository as a static front-end prototype. There is no server-side code, build pipeline, or tests present.

## Primary goals for an AI coding agent

- Make safe, minimal edits to HTML/CSS/JS with the expectation that changes must work by opening the HTML files in a browser (file:// or a simple static server).
- Prefer non-breaking, incremental changes: add new classes, small JavaScript enhancements, or create helper files rather than large refactors.
- Keep original template credits intact where present (see top comments in `index.html` and `README.txt`).

## Project-specific conventions and patterns

- This codebase uses vanilla Bootstrap 5 and small third-party sliders (`tiny-slider` and `swiper` via CDN). Look for initialization code in `js/sliders.js` and `js/custom.js` when modifying sliders or hero sections.
- Styles are written in `css/style.css`. The project includes an `scss/` folder with `style.scss` but no build step is provided; don't assume SCSS is compiled automatically.
- Images contain non-ASCII filenames (Cyrillic). Preserve existing filenames and encodings; when adding new images prefer ASCII names to avoid cross-platform issues.
- Navigation and content are static — pages link to each other by filename (e.g., `about.html`). Keep internal links relative and consistent.

## How to run locally (developer workflows)

There is no project build system. Recommended quick ways to preview and test changes:

- Open `index.html` (or other pages) directly in a browser (double-click). For features that require HTTP (e.g., some fetch/XHR or service worker), run a simple static server. Example (PowerShell):

```powershell
# from repository root (where index.html sits)
# using Python 3 (if installed)
python -m http.server 8000; Start-Process "http://localhost:8000"
```

- If you prefer Node-based static server:

```powershell
npm install -g serve; serve -s . -l 8000
```

## Files to inspect first when making changes

- `index.html` — main layout, navbar, hero slider, footer. Many pages are copies of the same layout.
- `css/style.css` — primary visual rules and site brand colors (see `.custom-navbar`, `.hero`, `.btn` rules).
- `js/custom.js` and `js/sliders.js` — client-side widgets (sliders, quantity controls). Use these files when adding interactivity.
- `scss/style.scss` — source SCSS (present) but no watcher; only edit if you also add a compile step and document it.

## Typical small tasks and examples

- Add a new product card: update `product.html` with a `.product-item` block and include an image from `images/`. Use existing classes from `style.css` to match layout.
- Fix slider autoplay speed: edit `js/custom.js` (see initialization of `tns()` / `tiny-slider`) and adjust `autoplayTimeout`.
- Add an accessibility improvement: ensure images have `alt` attributes and form fields have associated labels.

Example: incrementing product quantity uses `.quantity-container` and `js/custom.js` functions `sitePlusMinus()` — when fixing bugs in quantity logic, modify `custom.js` (note legacy for-loop style used). See lines where `getElementsByClassName` and event listeners are attached.

## Integration points & external dependencies

- CDN libraries: Swiper is loaded from `https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js` in `index.html`. Font Awesome and some CSS also use external CDNs.
- No package.json, no CI config, no linter or test framework found. If introducing tooling, add docs so maintainers can follow.

## Safety rules for AI edits

- Preserve copyright/license comments near the top of HTML/CSS files (Untree/author credits).
- Avoid introducing build steps or changing file encodings without documenting them — this repo is delivered as static files.
- Do not remove or rename images with non-ASCII filenames unless you rename all references.

## Deliverable checklist for PRs

- Keep changes focused and minimal per PR (single feature or bug). Include a short README or PR description explaining manual verification steps (what pages to open).
- If adding JS behavior, test by opening affected pages in a browser and confirm there are no console errors.

---

If any of these points are unclear or you want more details on build/SCSS workflows, tell me which area to expand and I will update this file.

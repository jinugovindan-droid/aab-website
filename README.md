# Accounting Website

Static HTML website.

## Structure

- `index.html` — main page
- `assets/` — images and media
- `scripts/` — JavaScript
- `styles/` — CSS

## Local dev

From the project root:

```bash
npm run dev
```

The dev server starts on port **5173** (or the next free port if that one is busy) and prints the URLs in the terminal.

Or without npm:

```bash
python3 scripts/dev-server.py
```

Example URLs (port may differ — check terminal output):

- Home — http://localhost:5173/
- Contact — http://localhost:5173/#contact
- Insights — http://localhost:5173/#insights
- About — http://localhost:5173/#about

If you see `Address already in use`, another server is still running. Stop it with `Ctrl+C` in that terminal, or run `lsof -i :5173` to find the process.

Use hash URLs (`/#page`) for direct links. Opening `/contact` without the hash will 404 — the site is a single `index.html` with client-side routing.

Do not open `index.html` directly as a `file://` URL; use a local server so scripts and assets load correctly.

## The home page (since 31 Dec 2026)

`index.html` is the new home page. It is built from the redesign, not here: `node scripts/build-home-release.mjs` in the redesign folder writes it, with `dist/home`, `dist/play`, `assets/drawings` and `assets/play`.
The template of all the other pages is the old home page, kept in `scripts/home-classic.html`. After publishing a note here, run the home build again so that it shows among the latest three.

## The whole site since 31 December 2026

Every page, `dist/`, `styles/` and `assets/` here are finished files made from the redesign, which is kept in its own folder and is not in this repository
(`node scripts/build-release.mjs`, then `node scripts/build-release.mjs copy`, both run there). The older `scripts/` and `tests/` in this repository
are kept for history: running them would put the old site back. To undo the change of 31 December 2026, revert that one commit.

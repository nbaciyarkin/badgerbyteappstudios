# BadgerByte App Studios

Single-page website for BadgerByte App Studios — an independent mobile product studio.

Pure static HTML/CSS/JS (no build step), ready for **GitHub Pages**.

## Files
- `index.html` — main page; `pricing.html` — packages and quote wizard; `privacy.html` — privacy policy
- `assets/` — images (app icons)
- `.nojekyll` — tells GitHub Pages to serve files as-is

## Publish on GitHub Pages
1. Create a repo (this one: `nbaciyarkin/badgerbyteappstudios`) and push this folder to the `main` branch.
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `/ (root)`.
3. Live at https://nbaciyarkin.github.io/badgerbyteappstudios/

Custom domain: add a `CNAME` file containing your domain (e.g. `badgerbyte.studio`) and point DNS to GitHub Pages.

## Local preview
```bash
python3 -m http.server 8080
```
then open http://localhost:8080

# Nazari

## Cursor Cloud specific instructions

### What this project is
This repo hosts **nooran candles**, a static, right-to-left (Persian) e-commerce
storefront for a candle/gift shop. It is plain front-end with **no build step and
no package manager**:

- `index.html` — page structure, products, cart, and order form
- `styles.css` — responsive styling / visual identity
- `script.js` — mobile menu, shopping cart, price totals, order message

> Note: the storefront files (`index.html`, `styles.css`, `script.js`) may live on a
> feature branch / open PR rather than `main`. `main` may contain only this file and
> `README.md` until that work is merged.

### Running it (dev)
There is nothing to install for the site itself. Serve the static files with any
static web server from the repo root, e.g.:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Editing `index.html`/`styles.css`/`script.js`
and refreshing the browser is the full dev loop — there is no hot reload, bundler,
or compile step.

### Lint / test / build
- **Build:** none (static assets are served as-is).
- **Tests:** none defined.
- **Lint:** none configured. If you add tooling, prefer a `package.json` so the
  startup update script (`if [ -f package.json ]; then npm install; fi`) picks it up
  automatically.

### Gotchas
- The page is `dir="rtl"` and in Persian; layout is right-to-left by design.
- Cart totals are computed client-side in `script.js`; verify cart/total behavior in
  the browser after changes (e.g. add a product and confirm the مجموع/total updates).

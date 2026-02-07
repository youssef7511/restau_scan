# Menu PDF + QR Generator

Generates a **print-friendly PDF menu** and a **QR code** that opens that PDF on a phone.

Why a URL QR (not “QR contains the PDF”)?
- A PDF is usually **far too large** to embed inside a QR code.
- The reliable approach is: **host the PDF** (Netlify/GitHub Pages) and the **QR encodes the link**.

## Quick start

```bash
cd menu-pdf-qr-generator
npm install
npm run generate -- --baseUrl http://localhost:8080
# (fallback) npm run generate -- http://localhost:8080
npm run serve
```

Open:
- `http://localhost:8080/` (landing page)
- `http://localhost:8080/menu.pdf` (PDF)

Outputs are written into `public/`:
- `public/menu.pdf`
- `public/menu-qr.png`
- `public/menu-qr.svg`
- `public/index.html`

## Deploy

### Why localhost doesn’t work on other phones
`http://localhost:8080` only exists on *your* computer. Other people scanning the QR won’t be able to reach it.

### Netlify (recommended)
This repo includes a `netlify.toml` at the workspace root. Netlify will:
- build from `menu-pdf-qr-generator/`
- publish the generated `public/`
- automatically use the site URL (Netlify sets `DEPLOY_PRIME_URL` / `URL` during builds)

Steps:
1. Push this workspace to GitHub
2. In Netlify: "Add new site" → "Import from Git"
3. Netlify should auto-detect settings from `netlify.toml` and deploy
4. Print/Share `public/menu-qr.svg` (best for print) or `public/menu-qr.png`

### Netlify Drop (manual)
1. Run: `npm run generate -- --baseUrl https://YOUR-SITE.netlify.app`
2. Upload the **contents of `public/`** to https://app.netlify.com/drop

## Customize the menu
Edit the menu data in `src/menu/menu.ts`, then rerun `npm run generate -- --baseUrl ...`.

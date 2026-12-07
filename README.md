# West Wales Windows and Doors — Conservatory Roof Funnel

Two-page direct-enquiry funnel: **Page 1** (`index.html`) captures the enquiry with the GHL survey, and **Page 2** (`thank-you.html`) thanks the visitor, explains next steps and shows conservatory guide prices.

Plain HTML/CSS/vanilla JS, bundled with Vite, deployed as a Cloudflare Worker (static assets).

## Files (flat, no folders)

| File | Purpose |
|---|---|
| `index.html` | Page 1: enquiry landing page (no prices; every button → `#form`) |
| `thank-you.html` | Page 2: thank-you page + guide prices (served at `/thank-you`) |
| `thankyou.html` | Redirect alias `/thankyou` → `/thank-you` |
| `404.html` | Not-found page |
| `styles.css` | All styles. The client-specific mobile order block is at the bottom; keep it verbatim |
| `funnel.js` | Updates the footer year |
| `logo.webp`, `hero.webp`, `hero-mobile.webp`, `favicon.svg` | Assets |
| `vite.config.js` | 4 HTML inputs + dev/preview rewrites for `/thank-you` and `/thankyou` |
| `wrangler.jsonc` | Worker config (assets from `./dist`) |

## Commands

```
npm install
npm run dev       # local dev (Bolt preview)
npm run build     # → dist/
npm run preview   # preview the built site
```

## Placeholders to replace (search for `GHL`)

- `index.html`: `<!-- GHL SURVEY EMBED GOES HERE -->`. Paste the GHL survey embed verbatim, replacing the `#ghl-form-placeholder` div.
- In GHL, set the survey's redirect to `https://<subdomain>.<domain>/thank-you`.
- Tracking: comment slots in `<head>` of both pages (fire the Lead event on `thank-you.html`).

## Content sources

- Guide prices come from the client's *Pricing Information Sheet* (conservatory lines only):
  - Solid tiled roofs for conservatory: £8,000 – £18,000 (ex VAT)
  - Conservatories: £10,000 – £30,000 (ex VAT)
- Copy claims come from westwaleswindowsanddoors.com/conservatories: tiled conservatory roofs, roof replacement/upgrade, repairs to older conservatories, help with planning approval, free no-obligation estimate after a property visit, and communication at every step. The company is Llanelli-based.
- Generic badges (no verifiable third-party proof was found): Free, No-Obligation Quotes · Local Llanelli-Based Team · No Pressure, No Hard Sell · Fixed Written Quotes.

## Build notes / VERIFY before launch

- **"Fixed Written Quotes"** is a generic badge. Confirm the client actually fixes the quoted price.
- **"Most enquired about"** tag on the tiled-roof card is a framing label, not a sales stat. Remove it if the client prefers.
- Finance is **not** mentioned anywhere, so no FCA disclaimer is included. If finance is added later, the client's verbatim disclaimer must go in both footers.
- The hero photo is taken from the client's website (`Conservatory-1.jpg`). Confirm it's their own install / they have rights to use it.
- No contact info anywhere, by design.

# Project memory

## Product intent & audience

- Direct enquiry funnel: single main page (`index.html`, Page 1) whose only CTA is an enquiry form (`#form` with a survey embed) → `thank-you.html` conversion page. No prices anywhere on the site.
- `thank-you.html` is the booking step: a visible 15-minute pre-appointment call calendar (GHL embed, id `NmTSXbu1s96m5hQbxKN5_1796654800245` + `form_embed.js`, pasted verbatim, never toggled/collapsed) placed between "What happens next" and "Get the most from your visit".
- Legacy `price-guide.html` redirects to `/thank-you` (meta refresh + `location.replace('/thank-you' + search + hash)`, robots noindex); `vite.config.js` keeps it as an input, dev/preview middleware rewrites `/price-guide` → `thank-you.html` alongside `/thank-you` and `/thankyou`.
- Business context: conservatory roof inspections for West Wales Windows and Doors (UK, VAT-relevant audience).

## Brand personality & voice

- Reassuring, low-pressure, benefit-led copy ("quick, no-pressure chat", "free, no-obligation", "speed things up").

## Visual design & UX direction

- Accent colour is teal `#18B5AD` (replaced the former gold). Variable names retained (`--gold`, `--gold-btn`, `--gold-btn-hover: #129089`, `--gold-tint: #e3f7f6`) so `--gold`-based rules (e.g. `.form-card` border-top) pick it up automatically.
- Accent usage rule: teal appears only on buttons, badges and small highlights — never as large section backgrounds.
- Buttons (`.btn`): teal background with `--ink` (#141414) text; hover keeps `#129089` background with white text; focus outline retained.
- Derived teal values: hero `.eyebrow`/h1 `.hl` highlight `#7fe0da`; badge icons, `.card-ico`, `.step::before` ring/text and `.ticks li::before` SVG tick stroke `#18B5AD` (encoded `%2318B5AD` in the data URL); hero `.badge` border `rgba(24, 181, 173, 0.5)`; `.ty-tick` circle teal with `#141414` tick. Logo (`logo.webp`, `favicon.svg`) intentionally unchanged.
- Section-based pages with reusable patterns: `.section` / `.section--dark`, `.wrap`, `.section-head` (h2 + intro paragraph).
- Calendar section `#calendar`: dark section, centered white `.calendar-card` (max-width 860px, `--radius`, `--shadow`, padding 18px) holding the GHL embed; `#calendar { scroll-margin-top: 76px; }` for nav anchor offset.
- Thank-you nav simplified to logo + single right-aligned `btn` "Book My Call" linking to `#calendar`.

## Decisions, constraints & rationale

- No contact info anywhere (no phone, email, address, `tel:`, `mailto:`); footer is plain text, no links — do not reintroduce these.
- Calendar must always be visible — no toggles or click-to-reveal patterns.
- `index.html` is off-limits except via explicit instruction: all links go to `#form` only, survey embed unchanged.
- Flat file structure; user prefers surgical, scoped edits; `npm run build` used to verify after changes (plus route checks on `/`, `/thank-you`, `/thankyou`, `/price-guide`, mobile and desktop).
- When replacing colour values, watch for same-value rules formatted on a single line that a naive first-match replacement could miss — sweep all occurrences across `.html`/`.css`/`.js`.

## Open questions & assumptions

- Whether an old `thankyou.html` (duplicate spelling) still exists separately or is aliased by middleware — both routes are expected to work.
- GHL calendar iframe renders externally; actual embed rendering was not visually verified in-session.
- Assumed redirect parity (query/hash preserved via `location.replace`) covers any inbound price-guide links.
- Teal-on-ink button text contrast was set per explicit instruction; not independently contrast-checked.
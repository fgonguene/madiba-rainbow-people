# madiba-rainbow-people.org — site files (v1, 2 Dec 2026)

Static site, no build step, no dependency. Ready for GitHub Pages.

## Deploy (GitHub Pages)
1. Push the content of this folder to the root of the repository (the `CNAME` file already contains `madiba-rainbow-people.org`).
2. Settings → Pages → Deploy from branch `main` / root. Then point the domain DNS to GitHub Pages and tick "Enforce HTTPS".

## Structure
- `index.html` — the seven-arc page (I Book · II History · III Fable · IV Word · V Voices · VI Events · VII Press)
- `css/site.css` — the "Spectre de l'Umfè" system (tokens at the top)
- `js/site.js` — behaviour; **CONFIG block at the top** · `js/data.js` — captions (prologue + RFI FR/EN) · `js/illus.js` — the illustration library (flyer pillars, tiles, crests, emblems, trailer scenes), all vector, generated in the page
- `assets/` — fonts (WOFF, OFL / LPPL licences), images, videos (web encodes of the trailers V2 with the real QR), audio (prologue 3:19 + 4-second M1 signature), captions (.vtt), press kit zip

## To configure in `js/site.js` → CONFIG
- `newsletterEndpoint`: form endpoint (Formspree, Mailchimp form action, Buttondown…). Empty = local thank-you message only.
- `frenchMasterReady`: switch to `true` only when the French master of the audiobook exists (marathon of 24 December).
- `seasons`: copy of the three campaign windows. Season is automatic by date (Christmas until 6 Jan · Black History Month 7 Jan–28 Feb · Francophonie in March); force one with `?season=bhm`, `?season=francophonie`, `?season=christmas`; `#preview` shows a season switcher.
- Contact address `contact@madiba-rainbow-people.org` is used in `index.html`, `site.js` and the fact sheet: create the mailbox or replace it.

## Naming
Section captures: `madiba_site_<section>_<desktop|mobile>.png`.

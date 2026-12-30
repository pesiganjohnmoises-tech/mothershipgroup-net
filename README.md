# Mothership Group — internal homepage

A static, single-page internal homepage for Mothership Group, built around the Company Directory's palette, type and brand mark. The primary audience is Mothership Group employees, and the main call to action is the Company Directory login.

## Preview locally

- Serve the folder from a local static server and open the local URL — for example `py -3 -m http.server 8000`, then visit `http://localhost:8000/`. Use a server rather than double-clicking `index.html`: Chrome blocks self-hosted font files loaded from `file://`.
- `404.html` uses root-relative paths, so test it through the local server (`http://localhost:8000/404.html` or any missing path). Netlify serves it automatically for missing URLs.
- `_headers` is applied by Netlify only; a basic local server will not send those headers.

## Deploy to Netlify

1. Upload this folder (or a zip of it) through Netlify Drop, or connect it as a site with no build command and `.` as the publish directory.
2. Add `mothershipgroup.net` under domain management and force HTTPS. Pick either the apex domain or `www` and redirect the other.
3. Leave the existing `directory.mothershipgroup.net` and mail/DNS records untouched.
4. After deploy, confirm the response headers and test the Directory links on the live domain.

The site is plain HTML, CSS and JavaScript — no build step, package manager or server required. If the folder is deployed from Git, use the repository's default branch.

## Files

```text
index.html              Homepage markup, copy and inline SVG icon sprite
404.html                Branded not-found page (root-relative assets)
styles.css              Fonts, tokens, layout, components, motion and responsive rules
init.js                 Early document setup: JS flag, reduced-motion check, intro state
script.js               Mobile menu, header state, active nav, ticker, reveals and route animation
robots.txt              Disallows all crawlers
_headers                Netlify headers: noindex tag, CSP, and security headers
assets/favicon.svg      Browser tab icon using the brand mark
assets/fonts/           Self-hosted variable fonts and their OFL licence texts
assets/images/          Local WebP photos and the 1200×630 JPEG share card
CREDITS.md              Photo and font credits
```

## Things to know

- **Company Directory URL:** every Directory button points to `https://directory.mothershipgroup.net/login` and opens in the same tab.
- **Internal-only indexing:** `index.html` and `404.html` carry `noindex, nofollow`; `robots.txt` disallows all crawling; `_headers` adds `X-Robots-Tag: noindex, nofollow`. These discourage search indexing but are **not access control** — keep confidential material behind the Directory login or another authenticated system.
- **Security headers:** `_headers` adds CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and the robots tag. The CSP is self-only (`script-src 'self'` and `font-src 'self'`). If you later add third-party embeds or scripts, update the CSP deliberately. HTTPS/HSTS is handled by Netlify's domain and HTTPS settings.
- **Fonts:** Manrope and DM Sans are self-hosted variable WOFF2 files in `assets/fonts/` (latin subset, SIL Open Font License). There are no Google Fonts requests. `init.js` adds the `.js` class; `styles.css` declares the `@font-face` rules.
- **Images:** two Pexels photos and one Unsplash photo are stored locally as responsive WebP files. `assets/images/og-card.jpg` is a 1200×630 share card taken from the hero photo. See `CREDITS.md` for sources and licences.
- **Share image:** Open Graph tags point at `https://mothershipgroup.net/assets/images/og-card.jpg`. Update the absolute URLs if the final domain changes.
- **Motion:** the first-visit intro plays once per browser (`localStorage` key `mg-intro-seen`). The service ticker makes one 32-second pass, then offers **Replay**; it can be paused/played, pauses on hover, and pauses off-screen with the hero drift. All animation is disabled for visitors who prefer reduced motion, and content remains visible without JavaScript.
- **No backend:** the page has no forms, cookies, analytics, tracking, serverless functions or third-party scripts. Privacy and cookie notices are therefore not required for this page as built. If analytics, forms or embedded media are added, revisit that and the CSP.

## Pre-launch checks

- Upload, connect the domain, force HTTPS, and verify the apex/`www` redirect.
- Confirm response headers on the live site (`Content-Security-Policy`, `X-Robots-Tag`, `X-Content-Type-Options`, `Referrer-Policy`).
- Check `https://mothershipgroup.net/robots.txt` returns the disallow rule.
- Visit a missing URL to confirm `404.html` is served.
- Open the homepage on a real phone and one other browser; click every Company Directory link.
- Run Lighthouse on the live desktop and mobile URL and check the Console tab for CSP errors.

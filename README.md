# Danube Energy Limited — website

Multi-page static site for Danube Energy Limited (EPIC services, Warri, Nigeria). Sister site: danubeservices.com.

## Pages
- `index.html` — home (hero, 12 disciplines panel, EPIC, HSE, values, credentials, CTA)
- `services/index.html` + one page per service in `services/`
- `how-we-work.html`, `hse-quality.html`, `about.html`, `contact.html`

## Editing
All content lives in `build.py`. Edit it, then run `python3 build.py` to regenerate the HTML. Shared styles and scripts: `assets/site.css`, `assets/site.js`.

## Deploy
No build step needed on the host: deploy the folder as-is (Cloudflare Pages, Vercel, any static host).

## Before launch
- Replace logo/photos in `assets/img/` with final brand files (currently extracted from the 2026 company profile).
- Set `FORM_ENDPOINT` in `assets/site.js` to a form-service URL so enquiries are delivered.
- Point the "Danube Services" links in `build.py` (`SISTER`) if that domain changes.

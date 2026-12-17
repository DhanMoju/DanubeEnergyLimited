# Danube Energy Limited — website

Next.js (App Router) + Tailwind CSS site for Danube Energy Limited, the EPIC arm of the Danube group. Built to match the design system of the sister site, danubeservices.com.

## Develop
```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static export to ./out
```

## Structure
- `lib/site.ts` — all content: contact details, the 12 services, EPIC stages, HSSE phases, values, equipment, credentials
- `components/` — Header, Footer, Logo, shared UI (cards, bands, hero), 12-disciplines panel, contact form
- `app/` — pages: home, services, services/[slug] (12), how-we-work, hse-quality, about, contact
- `public/brand/` — logo marks; `public/images/` — photography

## Deploy (Cloudflare Pages)
Build command `pnpm build`, output directory `out`. The site is a fully static export.

## Before launch
- Enquiries are delivered by Web3Forms (access key in `lib/site.ts`; override with `NEXT_PUBLIC_WEB3FORMS_KEY`). The receiving inbox is set in the Web3Forms dashboard.
- Swap in more project photography in `public/images/` when available.

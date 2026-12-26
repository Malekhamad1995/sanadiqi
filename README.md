# صناديقي — Sanadiqi

The store's introduction site at **sanadiqi.com**: who Sanadiqi is, and one tap to the store.
Arabic first (`/ar`, the default), English at `/en`. Next.js 16, React 19, Tailwind CSS 4, GSAP.

```bash
npm install
npm run dev     # http://localhost:3000 → /ar
npm run check   # lint + types + production build
```

## Pages

| Page | Path |
| --- | --- |
| Home: logo, headline, tagline, Shop now, product sections, delivery/payment/returns | `/ar`, `/en` |
| About us | `/ar/about` |
| Contact (e-mail, phone, WhatsApp, social, form) | `/ar/contact` |
| Privacy policy | `/ar/privacy` |
| Terms & returns | `/ar/terms` |

"Shop now" is in the header of every page (and on mobile), in the footer, the hero and the closing band.

## Identity

Follows `Sanadiqi Brand Guidelines.pdf` and `Sanadiqi Brand Kit/` (v1.0, December 2026):

- **Colours:** `#176449` green · `#F17B27` orange · `#F6F0E7` cream · `#0E3B2B` deep forest · `#2B2B2B` charcoal · white. Tokens are at the top of `src/app/globals.css`.
- **Light and dark:** the page follows the device until the visitor uses the switch in the header. Dark uses deep forest and green, and the logo changes to its official reverse version.
- **Fonts:** Cairo (Arabic) and Montserrat (Latin), self-hosted in `public/fonts`.
- **Logo:** `src/components/sq/logo.tsx` draws the kit's own outlines (`brand-art.ts`, generated from the kit SVGs). Animations always end on the untouched artwork. Don't stretch, rotate, recolour or retype it. Minimum widths: 180px horizontal, 120px vertical, 24px icon.
- **Kraft box, orange tape and pattern:** `box.tsx`, `PackingTape` in `hero.tsx`, `public/brand/pattern-*.svg`.
- **Opening animation:** plays once per visit. Add `?intro` to any address to replay it.

## Search and sharing

Titles, descriptions, Open Graph, hreflang and structured data are in `src/lib/seo.ts`; `sitemap.ts`, `robots.ts` and `manifest.ts` are in `src/app`.
The WhatsApp/Facebook preview images are `public/brand/og-ar.jpg` and `og-en.jpg` (1200×630).

## Where to edit

| What | File |
| --- | --- |
| All copy (Arabic and English), store link, contact details, product sections | `src/content/site.ts` |
| Privacy policy and terms | `src/content/legal.ts` |

## Settings on the host (Vercel)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_STORE_URL` | The store address for every "Shop now" button (overrides `STORE_URL`). |
| `NEXT_PUBLIC_SITE_URL` | `https://sanadiqi.com` (default) |
| `RESEND_API_KEY` | Sends contact-form messages to info@sanadiqi.com through [Resend](https://resend.com). Verify the sanadiqi.com domain there. |
| `CONTACT_TO`, `CONTACT_FROM` | Optional: another inbox, or another sender address. |

## Before launch

- [ ] Real store link (`STORE_URL` or `NEXT_PUBLIC_STORE_URL`), and the link of each product section (`CATEGORIES`).
- [ ] Real product sections (names and order) in `CATEGORIES`.
- [ ] Phone, WhatsApp and social accounts in `CONTACT` (empty ones stay hidden).
- [ ] Return window `POLICY.returnDays`, and the delivery and payment facts in the copy and in `legal.ts`.
- [ ] Final text for "About us".
- [ ] Have the privacy policy and terms reviewed.
- [ ] `RESEND_API_KEY` set, domain verified, one test message sent.
- [ ] Point sanadiqi.com at the Vercel project.

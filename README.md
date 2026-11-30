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

Colours, fonts and logo follow the approved identity:
`#0F4C5C` primary · `#E36414` Shop button with dark text · `#B84E0C` orange text on light ·
`#F4A261` orange text on dark · `#FFF7ED` backgrounds · `#CDE5E4` borders and secondary text on dark · `#14252B` text.
Cairo (Arabic) and Geom (Latin), self-hosted in `public/fonts`. Logo files in `public/brand` (from `sanadiqi-geom-logo-kit.zip`).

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

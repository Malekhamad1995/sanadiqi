# صناديقي · Sanadiqi — landing page

Landing page for **Sanadiqi**, the delivery & operations system for e-commerce (orders, stock, packing,
couriers, cash on delivery), installed from the Shopify App Store. Arabic first (`/ar`), English at `/en`.

```bash
npm install
npm run dev        # http://localhost:3000 → /ar
npm run build && npm start
```

## Before launch

Open `src/content/site.ts`:

- `SHOPIFY_APP_URL` — the app's Shopify App Store listing (every “Install on Shopify” button)
- `APP_URL` — where a merchant continues setup after installing
- `CONTACT` — email / WhatsApp (left empty = hidden)
- the feature list, FAQ answers and sample figures: confirm every line with the team

Set `NEXT_PUBLIC_SITE_URL` to the real domain (for share previews and hreflang).

## Arriving from Shopify

Shopify opens apps with `?shop=<store>.myshopify.com`. When that parameter is present the hero greets the
store by name and offers “Finish setup” (→ `APP_URL`). Try: `http://localhost:3000/ar?shop=demo-store.myshopify.com`.

## Where things live

| What | Where |
| --- | --- |
| All copy (ar/en), links, brand colours | `src/content/site.ts` |
| Isometric box, cart, mark (from the logo kit) | `src/components/sq/box.tsx` |
| Header, install button, footer, scroll rail | `src/components/sq/chrome.tsx` |
| Hero (live cart), Shopify welcome banner, marquee | `src/components/sq/hero.tsx` |
| Order journey (pinned, six stops) | `src/components/sq/journey.tsx` |
| Features, dashboard, Shopify flow, why, FAQ, final CTA | `src/components/sq/sections.tsx` |
| Logo kit (PNG + SVG) | `public/brand/` |

# ASH.CO

High-converting storefront **and** self-serve admin for **[@ash.conigeria](https://instagram.com/ash.conigeria)** — a street-fashion & essentials store in Abuja, Nigeria. *How may we Ash-ist you?*

Built with Next.js (App Router). Dark retro-street identity by default, with a full light mode. Orders are placed on-site and handed off to WhatsApp for confirmation and delivery.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then edit the values (see below)
npm run dev                  # http://localhost:3010
```

> For a clean local preview with **no** dev overlays (and to mirror production), run `npm run build && npm start`.

## Environment (`.env.local`)

| Variable | What it's for |
|---|---|
| `ADMIN_USER` / `ADMIN_PASSWORD` | Credentials for `/admin`. **Change before deploying.** |
| `SESSION_SECRET` | Signs the admin session cookie. Generate: `node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"` |
| `NEXT_PUBLIC_WHATSAPP` | Number orders are sent to (international, no `+`). Default `2348156008620`. |

## Light & dark mode

The site ships **dark** (the brand's identity). A toggle in the nav switches to a warm kraft-paper **light** mode; the choice is saved to `localStorage` and applied before first paint (no flash). The nav, video hero and footer stay dark in both modes so the chrome always anchors the page. Both themes are tuned to WCAG AA contrast.

## Admin panel

Visit **`/admin`** (also linked in the footer as "Store admin"). Sign in with the credentials from `.env.local`.

- **Dashboard** — revenue booked, new/fulfilled orders, average order value, products live, and a restock alert; plus latest orders and best-sellers / needs-attention.
- **Orders** — every checkout lands here with the customer's WhatsApp link, items and delivery choice. Track status: New → Contacted → Fulfilled / Cancelled.
- **Products** — add / edit / delete, set price (₦), stock, label (e.g. `RETRO KIT`), feature on the homepage, or hide. Pick photos from the catalog grid or upload new ones (auto-converted to WebP).

## How ordering works

Cart → checkout (pickup / Abuja delivery / nationwide) → the order is saved to the database and the shopper gets an order code (e.g. `ASH-1001`) plus a one-tap **"Send order on WhatsApp"** button, pre-filled with their items and total, to `NEXT_PUBLIC_WHATSAPP`.

## Data

- Lives in **`data/db.json`**, auto-created from **`data/seed.json`** on first run (products + orders).
- Reset the store to seed state: delete `data/db.json` and restart.
- `db.json` is git-ignored, so orders never end up in the repo.

## Images

- Optimized WebP catalog is committed under `public/catalog/` (1400px) and `public/catalog/t/` (560px thumbs); brand marks in `public/brand/`; hero clip in `public/media/`.
- The **raw** phone/Telegram source photos are git-ignored to keep the repo lean. If you have them locally, `npm run prep:images` regenerates the WebP catalog.

## Deploying

- **Render / Railway / any Node host:** `npm run build && npm start` works as-is (the JSON DB and uploads persist on disk).
- **Vercel:** the file-based DB and image uploads won't persist on serverless. The data layer is isolated in `lib/db.js` — swap it for a hosted DB (e.g. Neon Postgres) before deploying there.
- Before going live: set a strong `ADMIN_PASSWORD` and a fresh `SESSION_SECRET` in the host's env settings.

## Project structure

```
app/                 routes (home, shop, product, admin) + API routes
components/           Nav, Footer, cart, product views, admin UI
lib/                 db.js (JSON store), auth.js (cookie session), format.js
data/seed.json       seed products & settings
public/catalog/      optimized product imagery (WebP)
scripts/             prep-images.mjs (raw → WebP pipeline)
```

## Stack

Next.js 15 · React 19 · plain-CSS design system (`app/globals.css`) · file-based JSON store · HMAC-signed cookie sessions · `sharp` for image processing. Type: Big Shoulders / Archivo / Permanent Marker / Space Mono.

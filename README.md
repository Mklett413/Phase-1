# Ironjaw — Meat Processing Tools (Marketing Site)

A bold, meat-forward marketing website for a meat processing tools shop. Static HTML / CSS / JS — zero build step — designed to plug into a Shopify store.

## What's here

| Page                       | File                         |
| -------------------------- | ---------------------------- |
| Home                       | `index.html`                 |
| Product catalog (filters)  | `products.html`              |
| Guides / blog index        | `guides.html`                |
| Sample article             | `guides/sample-post.html`    |
| Contact + FAQ              | `contact.html`               |
| Shared styles              | `css/styles.css`             |
| Shared JS (nav, FAQ, filter) | `js/main.js`               |

## Preview locally

No install needed. Either:

```bash
# Option A: just open it
open index.html     # macOS
xdg-open index.html # Linux

# Option B: serve over HTTP (recommended for accurate relative paths)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Connect to your Shopify store

Placeholder cards are wired as plain `<a href="#">Shop</a>` links. Replace them using one of these paths:

### Option 1 — Shopify Buy Button (fastest, no backend)

1. In Shopify admin: **Sales channels → Buy Button → Create a Buy Button** (for a product or collection).
2. Copy the generated embed snippet (a `<div id="product-component-...">` + `<script>`).
3. In `products.html` (or `index.html`), replace the inner HTML of a `.product-card` with the snippet. The cart opens as a Shopify-hosted overlay — customers never leave your site.

### Option 2 — Link out to Shopify

Replace every `href="#"` on `.shop` links, CTAs, and the `.cart-link` with your Shopify URLs:

- Collection: `https://<your-store>.myshopify.com/collections/grinders`
- Product:    `https://<your-store>.myshopify.com/products/ironjaw-22-grinder`
- Cart:       `https://<your-store>.myshopify.com/cart`

### Option 3 — Port into a Shopify Liquid theme

The markup is modular (header / hero / sections / footer). Each section maps 1:1 to a Shopify `sections/*.liquid` file. Copy the relevant HTML, swap hard-coded product data for `{% for product in collection.products %}` loops, and move the CSS into `assets/styles.css`.

## Design system (quick reference)

Defined as CSS custom properties at the top of `css/styles.css`:

- `--red: #8B0E0E`  — primary / buttons / accents
- `--charcoal: #1A1A1A` — header, footer, dark sections
- `--bone / --cream` — page background
- `--gold: #C9A24B` — nav hover, eyebrow accents
- Fonts: Playfair Display (headings) + Inter (body), loaded from Google Fonts

## Swap the placeholder imagery

Product and guide images currently reference Unsplash URLs inline (`style="background-image:url(...)"`) so you can review the design without any assets. To use real photography:

1. Add files to `images/` (e.g., `images/grinder-22.jpg`).
2. Replace the inline URL with a relative path: `url('images/grinder-22.jpg')`.
3. For a CMS-driven catalog, use Option 1 or 3 above — Shopify handles the imagery.

## Deploy

Anywhere that serves static files: Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, or Shopify itself (as theme assets). No build, no environment variables, no backend.

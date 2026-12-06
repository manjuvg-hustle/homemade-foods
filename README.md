# Homemade Foods — website

A simple, fast website for our homemade products. Customers browse products, add packs to an
order and send it to us on WhatsApp in one tap.

**Live site:** https://manjuvg-hustle.github.io/homemade-foods/

No build step and no tools needed — it is plain HTML, CSS and JavaScript.

## Where things are

| File | What it holds |
|---|---|
| `assets/js/products.js` | **Every product**: names, descriptions, ingredients, prices, FAQs, pictures |
| `assets/js/site-config.js` | Brand name, WhatsApp and phone numbers, website link |
| `assets/img/products/<product-id>/` | Pictures for each product (hero, how-to, posters) |
| `assets/img/ingredients/` | Ingredient pictures, shared by all products |
| `tools/build.mjs` | Builds the real HTML pages (for Google & WhatsApp previews) — run after any change |
| `index.html`, `<product-id>.html`, `404.html`, `sitemap.xml`, `robots.txt` | **Generated** by the build — don't edit by hand |
| `product.html` | Generated redirect so old `product.html?p=…` links still work |
| `assets/js/render.js`, `cart.js`, `main.js` | Page builder, order cart, animations — no edits needed |

## Add a new product (about 10 minutes)

1. Open `assets/js/products.js`.
2. **Quickest start:** at the bottom there are "coming soon" products that are one line each, e.g.
   ```js
   { id: 'kobri-pudi', status: 'coming-soon', name: 'Kobri Pudi', shortName: 'Kobri', tagline: 'Dry coconut chutney powder.', color: '#8A6A4A', tint: '#F1E7DA' },
   ```
   Add a line like this and the product appears on the home page with a "Tell me when it's ready" button.
3. **When it's ready to sell:** copy the whole `groundnut-pudi` block (from its `{` to its `},`),
   paste it in place of the one-line entry, then:
   - change `id` (lowercase, dashes, no spaces — this becomes the page link: `kobri-pudi.html`)
   - set `status: 'available'`
   - update the text, ingredients, `pricing.packs` and `faq`
   - delete any section you don't need (`howTo`, `compare`, `audience`, `posters`…) — it just won't show
4. **Pictures (optional):** make a folder `assets/img/products/<id>/` and put images there (WebP or
   JPG, around 700 px wide). Point `image`, `howTo.image` and `posters` at them. With no picture,
   the site draws a jar in the product's `color` with its name on the label.
5. Optional `seo` block: `title`, `description` and `category` for Google (copy one from an existing product).
6. Run `node tools/build.mjs`, open `index.html` in your browser to check, then publish (below).

Tips:
- `color` is the product's accent colour and `tint` a soft background shade.
- Text in `intro`, `faq` answers and `pricing.lead` may use `<strong>bold</strong>`.
- Available `audience` icons: `home`, `bag`, `heart`, `train`, `sun`, `gift`, `leaf`, `sparkle`, `clock`.
- To change a price, edit `price` in `pricing.packs`. The order cart updates automatically.
- Hide a product by deleting its block (or set `status: 'coming-soon'`).

## Publish a change

From inside this `website` folder:

```
git pull
node tools/build.mjs
git add -A
git commit -m "Add Kobri Pudi"
git push
```

GitHub Pages updates the live site in about a minute. If you forget the build step, GitHub runs it
for you (see `.github/workflows/build.yml`) and commits the result — that's why `git pull` comes first.

## Google & analytics

- `site-config.js` → `gaId`: your Google Analytics 4 ID (`G-…`). WhatsApp taps, calls and sent orders
  are counted as events (`contact_whatsapp`, `contact_call`, `send_order_whatsapp`, `share`).
- `site-config.js` → `googleVerification`: Search Console verification code, if you verify by meta tag.
- Every page gets its own title, description, share image and structured data (Product, prices, FAQ)
  from `products.js`. Share images live at `assets/img/products/<id>/og.jpg` (1200 × 630).

## Share preview

`assets/img/og-image.jpg` (1200 × 630) is the picture WhatsApp shows when the home page is shared
(product pages use their own `og.jpg`).
Replace it when you add products if you want them in the preview.

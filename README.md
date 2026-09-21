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
| `index.html` / `product.html` | Page shells — you don't need to edit these |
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
   - change `id` (lowercase, dashes, no spaces — this becomes the page link: `product.html?p=kobri-pudi`)
   - set `status: 'available'`
   - update the text, ingredients, `pricing.packs` and `faq`
   - delete any section you don't need (`howTo`, `compare`, `audience`, `posters`…) — it just won't show
4. **Pictures (optional):** make a folder `assets/img/products/<id>/` and put images there (WebP or
   JPG, around 700 px wide). Point `image`, `howTo.image` and `posters` at them. With no picture,
   the site draws a jar in the product's `color` with its name on the label.
5. Save, open `index.html` in your browser to check, then publish (below).

Tips:
- `color` is the product's accent colour and `tint` a soft background shade.
- Text in `intro`, `faq` answers and `pricing.lead` may use `<strong>bold</strong>`.
- Available `audience` icons: `home`, `bag`, `heart`, `train`, `sun`, `gift`, `leaf`, `sparkle`, `clock`.
- To change a price, edit `price` in `pricing.packs`. The order cart updates automatically.
- Hide a product by deleting its block (or set `status: 'coming-soon'`).

## Publish a change

From inside this `website` folder:

```
git add -A
git commit -m "Add Kobri Pudi"
git push
```

GitHub Pages updates the live site in about a minute.

## Share preview

`assets/img/og-image.jpg` (1200 × 630) is the picture WhatsApp shows when the link is shared.
Replace it when you add products if you want them in the preview.

/* =========================================================
   Build — turns products.js into real HTML pages that Google,
   WhatsApp link previews and other crawlers can read without
   running JavaScript.

   Run from the website folder:   node tools/build.mjs
   (GitHub runs it for you on every push; see .github/workflows.)

   Writes: index.html, one <product-id>.html per available product,
   product.html (redirects old links), 404.html, sitemap.xml, robots.txt
   ========================================================= */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(ROOT, f), 'utf8');
const write = (f, s) => { writeFileSync(join(ROOT, f), s); console.log('wrote', f); };

/* ---------- Load the site data ---------- */
const data = { window: {} };
data.window.window = data.window;
vm.createContext(data);
vm.runInContext(read('assets/js/site-config.js'), data);
vm.runInContext(read('assets/js/products.js'), data);
const S = data.window.SITE;
const PRODUCTS = data.window.PRODUCTS;
const available = PRODUCTS.filter((p) => p.status !== 'coming-soon');
const BASE = S.siteUrl.endsWith('/') ? S.siteUrl : `${S.siteUrl}/`;
const BASE_PATH = new URL(BASE).pathname;
const abs = (path) => new URL(path, BASE).href;

/* ---------- Icon sprite (inlined so icons show before JS runs) ---------- */
let sprite = '';
vm.runInNewContext(read('assets/js/icons.js'), {
  document: { body: { insertAdjacentHTML: (_, html) => { sprite = html.trim(); } } },
});

/* ---------- Run render.js with a tiny fake browser ---------- */
const renderPage = (page, productId) => {
  const app = { innerHTML: '', hasAttribute: () => false };
  const ctx = {
    window: { SITE: S, PRODUCTS },
    document: {
      body: { dataset: { page, product: productId } },
      title: '',
      getElementById: () => app,
      querySelector: () => null,
      documentElement: { style: { setProperty() {} } },
    },
    location: { search: '' },
    URLSearchParams,
  };
  vm.runInNewContext(read('assets/js/render.js'), ctx);
  return { html: app.innerHTML, title: ctx.document.title };
};

/* ---------- Helpers ---------- */
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = (s = '') => String(s).replace(/<[^>]+>/g, '');
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const ogImageFor = (p) => (existsSync(join(ROOT, `assets/img/products/${p.id}/og.jpg`)) ? `assets/img/products/${p.id}/og.jpg` : 'assets/img/og-image.jpg');
const phoneE164 = S.phone;
const waE164 = `+${S.whatsapp}`;

const ORG = {
  '@type': 'Organization',
  '@id': `${BASE}#org`,
  name: S.brand,
  url: BASE,
  description: `Homemade ${available.map((p) => p.name).join(', ')} made fresh in small batches. No preservatives.`,
  contactPoint: [
    { '@type': 'ContactPoint', telephone: waE164, contactType: 'sales', contactOption: 'WhatsApp', availableLanguage: ['English', 'Kannada', 'Telugu'] },
    { '@type': 'ContactPoint', telephone: phoneE164, contactType: 'customer service' },
  ],
};

const analytics = S.gaId ? `
  <script async src="https://www.googletagmanager.com/gtag/js?id=${esc(S.gaId)}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${esc(S.gaId)}');
  /* Count WhatsApp / call taps as conversions */
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
  if(/wa\\.me\\//.test(h))gtag('event',a.hasAttribute('data-cart-send')?'send_order_whatsapp':(/^https:\\/\\/wa\\.me\\/\\?/.test(h)?'share':'contact_whatsapp'),{link_url:h.split('?')[0]});
  else if(/^tel:/.test(h))gtag('event','contact_call');},true);</script>` : '';

const head = ({ title, description, path, ogType = 'website', image = 'assets/img/og-image.jpg', robots = 'index,follow', ld = [], base = '' }) => `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">${base ? `\n  <base href="${esc(base)}">` : ''}
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${robots}">
  ${path !== null ? `<link rel="canonical" href="${esc(abs(path))}">` : ''}
  <meta name="theme-color" content="#7A2A1C">${S.googleVerification ? `\n  <meta name="google-site-verification" content="${esc(S.googleVerification)}">` : ''}${S.bingVerification ? `
  <meta name="msvalidate.01" content="${esc(S.bingVerification)}">` : ''}

  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${esc(S.brand)}">
  <meta property="og:locale" content="en_IN">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">${path !== null ? `\n  <meta property="og:url" content="${esc(abs(path))}">` : ''}
  <meta property="og:image" content="${esc(abs(image))}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(abs(image))}">

  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+Tamma+2:wght@500;600;700;800&family=Caveat:wght@600&family=Nunito:wght@400;600;700;800&display=swap">
  <link rel="stylesheet" href="assets/css/styles.css">
  ${ld.map(jsonLd).join('\n  ')}${analytics}
</head>`;

const scripts = `
  <script src="assets/js/site-config.js" defer></script>
  <script src="assets/js/products.js" defer></script>
  <script src="assets/js/render.js" defer></script>
  <script src="assets/js/cart.js" defer></script>
  <script src="assets/js/main.js" defer></script>`;

const body = (page, html, productId) => `
<body data-page="${page}"${productId ? ` data-product="${esc(productId)}"` : ''}>
  ${sprite}
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="progress" aria-hidden="true"><span></span></div>

  <!-- GENERATED by tools/build.mjs from assets/js/products.js — edit products.js, not this file. -->
  <div id="app" data-prerendered>${html}</div>
${scripts}
</body>
</html>
`;

const faqLd = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: strip(f.q), acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })),
});

/* ---------- Home ---------- */
{
  const { html } = renderPage('home');
  const names = available.map((p) => p.name);
  const title = `${names.join(' & ')} – Homemade, No Preservatives | ${S.brand}`;
  const description = `Homemade ${names.join(' and ').toLowerCase()} made fresh every week in small batches. Pure jaggery, no preservatives, no colour, traditional Andhra-style family recipes. From ₹${Math.min(...available.flatMap((p) => p.pricing?.packs || []).map((k) => k.price))} – order on WhatsApp.`;
  const ld = [{
    '@context': 'https://schema.org',
    '@graph': [
      ORG,
      { '@type': 'WebSite', '@id': `${BASE}#website`, url: BASE, name: S.brand, publisher: { '@id': `${BASE}#org` }, inLanguage: 'en-IN' },
      { '@type': 'ItemList', name: 'Our products', itemListElement: available.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`${p.id}.html`), name: p.name })) },
    ],
  }];
  write('index.html', head({ title, description, path: '', ld }) + body('home', html));
}

/* ---------- Product pages ---------- */
for (const p of available) {
  const { html } = renderPage('product', p.id);
  const path = `${p.id}.html`;
  const title = `${p.seo?.title || `${p.name}${p.kicker ? ` (${p.kicker})` : ''} – Homemade`} | ${S.brand}`;
  const description = p.seo?.description || strip(p.tagline);
  const images = [p.image?.src, ...(p.posters || []).map((o) => o.src)].filter(Boolean).map(abs);
  const altNames = [...(p.native || []).map((n) => n.text), ...((p.aka || '').replace(/^Also known as /i, '').split(/,| or /).map((s) => s.trim()).filter(Boolean))];
  const faqs = p.faq || [];
  const ld = [{
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': `${abs(path)}#product`,
        name: p.name,
        alternateName: altNames,
        description: strip(p.intro || p.tagline),
        image: images,
        category: p.seo?.category,
        brand: { '@type': 'Brand', name: S.brand },
        manufacturer: { '@id': `${BASE}#org` },
        isFamilyFriendly: true,
        ...(p.pricing ? {
          offers: p.pricing.packs.map((k) => ({
            '@type': 'Offer',
            name: `${p.name} – ${k.label || k.size}`,
            price: String(k.price),
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            itemCondition: 'https://schema.org/NewCondition',
            url: abs(path),
            seller: { '@id': `${BASE}#org` },
          })),
        } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Products', item: abs('') },
          { '@type': 'ListItem', position: 2, name: p.name, item: abs(path) },
        ],
      },
      ...(faqs.length ? [faqLd(faqs)] : []),
      ORG,
    ],
  }];
  write(path, head({ title, description, path, ogType: 'product', image: ogImageFor(p), ld }) + body('product', html, p.id));
}

/* ---------- Old product.html?p=… links → new pages ---------- */
write('product.html', `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <title>${esc(S.brand)}</title>
  <meta name="robots" content="noindex,follow">
  <link rel="canonical" href="${esc(BASE)}">
  <script>
    var ids = ${JSON.stringify(available.map((p) => p.id))};
    var id = new URLSearchParams(location.search).get('p');
    location.replace(ids.indexOf(id) > -1 ? id + '.html' + location.hash : './');
  </script>
</head>
<body>
  <p><a href="./">Continue to ${esc(S.brand)}</a></p>
</body>
</html>
`);

/* ---------- 404 ---------- */
{
  const { html } = renderPage('notfound');
  write('404.html', head({ title: `Page not found · ${S.brand}`, description: 'This page does not exist. See all our homemade products.', path: null, robots: 'noindex', base: BASE_PATH }) + body('notfound', html));
}

/* ---------- sitemap.xml + robots.txt ---------- */
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[{ loc: BASE, imgs: available.map((p) => p.image?.src).filter(Boolean) },
  ...available.map((p) => ({ loc: abs(`${p.id}.html`), imgs: [p.image?.src, ...(p.posters || []).map((o) => o.src)].filter(Boolean) }))]
  .map((u) => `  <url>
    <loc>${esc(u.loc)}</loc>${u.imgs.map((i) => `\n    <image:image><image:loc>${esc(abs(i))}</image:loc></image:image>`).join('')}
  </url>`).join('\n')}
</urlset>
`);

write('robots.txt', `User-agent: *
Allow: /

Sitemap: ${abs('sitemap.xml')}
`);

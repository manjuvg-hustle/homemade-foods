/* =========================================================
   Page builder — turns SITE + PRODUCTS into the page.
   You should not need to edit this file to add a product.
   ========================================================= */
(() => {
  const S = window.SITE;
  const ALL = window.PRODUCTS || [];
  const available = ALL.filter((p) => p.status !== 'coming-soon');
  const page = document.body.dataset.page; // 'home' | 'product'

  /* ---------- Helpers ---------- */
  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const strip = (s = '') => String(s).replace(/<[^>]+>/g, '');
  const icon = (name, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const wa = (text) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const productUrl = (p) => `${encodeURIComponent(p.id)}.html`;
  const minPrice = (p) => Math.min(...(p.pricing?.packs || []).map((k) => k.price));
  const listNames = (arr) => arr.length < 2 ? arr.join('') : `${arr.slice(0, -1).join(', ')} and ${arr[arr.length - 1]}`;

  const img = (o, { cls = '', lazy = true, priority = false, alt } = {}) => o ? `<img src="${esc(o.src)}"${o.width ? ` width="${o.width}" height="${o.height}"` : ''}${lazy && !priority ? ' loading="lazy"' : ''}${priority ? ' fetchpriority="high"' : ''} alt="${esc(alt ?? o.alt ?? '')}"${cls ? ` class="${cls}"` : ''}>` : '';

  // Illustrated jar used when a product has no picture yet
  const jar = (p, cls = 'jar') => {
    const c = p.color || '#7A2A1C';
    const label = esc(p.shortName || p.name);
    return `<svg class="${cls}" viewBox="0 0 200 220" role="img" aria-label="${esc(p.name)} jar illustration">
      <rect x="62" y="10" width="76" height="20" rx="8" fill="${c}" opacity=".85"/>
      <rect x="46" y="26" width="108" height="30" rx="10" fill="${c}"/>
      <path d="M50 56h100a14 14 0 0 1 14 14v118a22 22 0 0 1-22 22H58a22 22 0 0 1-22-22V70a14 14 0 0 1 14-14z" fill="#FFF8EC" stroke="${c}" stroke-width="5"/>
      <path d="M42 120h116v68a18 18 0 0 1-18 18H60a18 18 0 0 1-18-18z" fill="${c}" opacity=".78"/>
      <circle cx="78" cy="84" r="4" fill="${c}" opacity=".6"/><circle cx="100" cy="78" r="4" fill="${c}" opacity=".6"/><circle cx="122" cy="84" r="4" fill="${c}" opacity=".6"/>
      <rect x="58" y="112" width="84" height="54" rx="8" fill="#fff"/>
      <text x="100" y="141" text-anchor="middle" font-family="Baloo Tamma 2, sans-serif" font-weight="800" font-size="${label.length > 8 ? 17 : 21}" fill="#4A160D">${label}</text>
      <text x="100" y="158" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="9" letter-spacing="2" fill="${c}">HOMEMADE</text>
    </svg>`;
  };
  const productArt = (p, opts = {}) => p.image ? img(p.image, opts) : jar(p);

  const titleWithMark = (p) => {
    const name = esc(p.name);
    if (!p.highlight || !p.name.includes(p.highlight)) return name;
    return name.replace(esc(p.highlight), `<span class="u-mark">${esc(p.highlight)}</span>`);
  };
  const nativeLine = (p) => p.native?.length
    ? `<p class="hero__native reveal">${p.native.map((n) => `<span lang="${esc(n.lang)}">${esc(n.text)}</span>`).join(' · ')}</p>` : '';

  const sectionHead = ({ eyebrow, title, lead }, center = false) => `
    <header class="section__head${center ? ' section__head--center' : ''} reveal">
      ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
      <h2>${esc(title)}</h2>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </header>`;

  const marquee = (items) => {
    if (!items?.length) return '';
    const row = items.map((t) => `<span>${esc(t)}</span><span>✦</span>`).join('');
    return `<div class="marquee" aria-hidden="true"><div class="marquee__track">${row}${row}</div></div>`;
  };

  /* ---------- Shared chrome ---------- */
  const brandMark = `<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="15" fill="#B4541A"/><path d="M7 19h26" stroke="#4A160D" stroke-width="3" stroke-linecap="round"/><path d="M11 26c3 3 15 3 18 0" stroke="#F2A93B" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M17 12c0-3 3-3 3-6M23 12c0-3 3-3 3-6" stroke="#7A2A1C" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  const orderText = `Hi! I'd like to order from ${S.brand}.`;

  const header = (links) => `
    <header class="site-header" data-header>
      <div class="container nav">
        <a href="index.html" class="brand" aria-label="${esc(S.brand)}, home">
          <span class="brand__mark" aria-hidden="true">${brandMark}</span>
          <span class="brand__text"><strong>${esc(S.brand)}</strong><small>${esc(S.tagline)}</small></span>
        </a>
        <nav class="nav__menu" id="nav-menu" aria-label="Main">
          <ul>${links.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('')}</ul>
          <a class="btn btn--wa nav__cta" href="${wa(orderText)}" target="_blank" rel="noopener">${icon('wa')} Order on WhatsApp</a>
        </nav>
        <button class="nav__toggle" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu"><span></span><span></span><span></span></button>
      </div>
    </header>`;

  const orderCta = (title = 'Bring home the taste of home.') => `
    <section class="order" id="order">
      <div class="container order__inner reveal">
        <p class="eyebrow eyebrow--light">Call or WhatsApp to order</p>
        <h2>${esc(title)}</h2>
        <div class="order__phones">
          <a href="${wa(orderText)}" target="_blank" rel="noopener" class="phone">${icon('wa')}<span><small>WhatsApp</small>${esc(S.whatsappDisplay)}</span></a>
          <a href="tel:${esc(S.phone)}" class="phone">${icon('phone')}<span><small>Call</small>${esc(S.phoneDisplay)}</span></a>
        </div>
        <p class="order__note script">Taste of home, made with love</p>
      </div>
    </section>`;

  const footer = () => `
    <footer class="footer">
      <div class="container footer__inner">
        <p class="footer__brand"><strong>${esc(S.brand)}</strong></p>
        <nav aria-label="Products"><ul class="footer__links">${available.map((p) => `<li><a href="${productUrl(p)}">${esc(p.name)}</a></li>`).join('')}</ul></nav>
        <p>${S.promises.slice(0, 4).map(esc).join(' · ')}</p>
        <p><small>© ${new Date().getFullYear()} ${esc(S.brand)} · Cooked with care in a home kitchen.</small></p>
      </div>
    </footer>
    <a class="wa-fab" href="${wa(orderText)}" target="_blank" rel="noopener" aria-label="Order on WhatsApp">${icon('wa')}</a>`;

  const lightbox = `<dialog class="lightbox" aria-label="Poster preview">
      <button class="lightbox__close" aria-label="Close preview">${icon('x')}</button><img src="" alt="">
    </dialog>`;

  const gallery = (posters, { title = 'Share our posters', shareText }) => {
    if (!posters.length) return '';
    return `
    <section class="section gallery" id="gallery">
      <div class="container">
        ${sectionHead({ eyebrow: 'From our kitchen wall', title, lead: 'Tap to view full size — forward them to your apartment or office group!' })}
        <div class="gallery__track">
          ${posters.map((o) => `<button class="shot reveal" data-full="${esc(o.src)}" data-alt="${esc(o.alt)}">${img(o)}</button>`).join('')}
          <a class="shot shot--share reveal" href="https://wa.me/?text=${encodeURIComponent(shareText)}" target="_blank" rel="noopener">
            ${icon('wa')}
            <span class="shot__title">Know someone who misses home food?</span>
            <span class="shot__cta">Share on WhatsApp</span>
            <span class="script">they'll thank you!</span>
          </a>
        </div>
      </div>
      ${lightbox}
    </section>`;
  };

  const faqList = (items, title = 'Questions, answered') => items.length ? `
    <section class="section faq" id="faq">
      <div class="container container--narrow">
        ${sectionHead({ eyebrow: 'Good to know', title })}
        <div class="faq__list">
          ${items.map((f) => `<details class="reveal"><summary>${esc(f.q)}</summary><p>${f.a}</p></details>`).join('')}
        </div>
      </div>
    </section>` : '';

  const orderingFaq = [
    { q: 'How do I order?', a: 'Tap <strong>Add to order</strong> on any pack — you can mix products — then tap <strong>Send order on WhatsApp</strong>. Or simply message or call us with what you need.' },
    { q: 'When will my order be ready?', a: "We cook and grind in small batches every week. We'll reply on WhatsApp with your total, when the next batch is ready and how to collect it." },
    { q: 'Can I order more than one product?', a: 'Of course. Add everything you like to one order and it goes to us as a single WhatsApp message.' },
  ];

  /* ---------- Product card (home + "more from our kitchen") ---------- */
  const productCard = (p) => {
    const soon = p.status === 'coming-soon';
    const href = soon ? wa(`Hi! Please let me know when ${p.name} is ready.`) : productUrl(p);
    return `
    <article class="card pcard${soon ? ' pcard--soon' : ''} reveal" style="--accent:${esc(p.color || 'var(--c-tamarind)')};--tint:${esc(p.tint || 'var(--c-sand)')}">
      <div class="pcard__art">${productArt(p, { alt: '' })}${soon ? '<span class="pcard__flag">Coming soon</span>' : ''}</div>
      <div class="pcard__body">
        ${p.kicker ? `<p class="pcard__kicker">${esc(p.kicker)}</p>` : ''}
        <h3><a class="pcard__link" href="${href}"${soon ? ' target="_blank" rel="noopener"' : ''}>${esc(p.name)}</a></h3>
        ${p.native?.length ? `<p class="pcard__native">${p.native.map((n) => `<span lang="${esc(n.lang)}">${esc(n.text)}</span>`).join(' · ')}</p>` : ''}
        <p class="pcard__tagline">${esc(p.tagline)}</p>
        ${p.badges?.length ? `<ul class="pcard__badges">${p.badges.slice(0, 3).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        <div class="pcard__foot">
          ${soon
            ? `<span class="pcard__cta pcard__cta--soon">${icon('bell')} Tell me when it's ready</span>`
            : `${p.pricing ? `<span class="pcard__price"><small>from</small> ₹${minPrice(p)}</span>` : ''}<span class="pcard__cta">See details ${icon('arrow')}</span>`}
        </div>
      </div>
    </article>`;
  };

  /* ================= HOME ================= */
  const renderHome = () => {
    const names = available.map((p) => p.name.toLowerCase());
    const stack = available.filter((p) => p.image).slice(0, 2);
    const allPosters = available.flatMap((p) => p.posters || []);

    document.title = `${S.brand} · ${available.map((p) => p.name).join(', ')}`;

    return `
    ${header([['#products', 'Products'], ['#why', 'Why homemade'], ['#how-to-order', 'How to order'], ['#faq', 'FAQ']])}
    <main id="main">
      <section class="hero hero--home" id="top">
        <div class="hero__bg" aria-hidden="true"><span class="blob blob--1"></span><span class="blob blob--2"></span><span class="blob blob--3"></span></div>
        <div class="container hero__grid">
          <div class="hero__copy">
            <p class="eyebrow reveal">Fresh · Homemade · Small batch</p>
            <h1 class="hero__title reveal"><span class="hero__kicker">Homemade ${esc(listNames(available.map((p) => p.name)))}</span>Taste of home, <span class="u-mark">made fresh</span></h1>
            <p class="lead reveal">Traditional ${esc(listNames(names))}, made in small batches the way our family always has. <strong>No preservatives, no shortcuts — order on WhatsApp in seconds.</strong></p>
            <div class="hero__actions reveal">
              <a class="btn btn--primary btn--lg" href="#products">Explore products ${icon('arrow')}</a>
              <a class="btn btn--ghost btn--lg" href="${wa(orderText)}" target="_blank" rel="noopener">${icon('wa')} Order on WhatsApp</a>
            </div>
            <ul class="hero__badges reveal" aria-label="Our promises">
              <li><span class="veg" aria-hidden="true"></span>100% veg</li><li>No preservatives</li><li>Pure jaggery</li><li>Fresh every week</li>
            </ul>
          </div>
          <div class="hero__media hero-stack reveal">
            ${stack.map((p, i) => `
              <a class="hero-stack__item hero-stack__item--${i + 1}" href="${productUrl(p)}" style="--accent:${esc(p.color)}">
                ${img(p.image, { priority: i === 0, lazy: i !== 0 })}
                <span class="hero-stack__label">${esc(p.name)}</span>
              </a>`).join('')}
            ${available.length ? `<span class="float-chip float-chip--2" aria-hidden="true">₹${Math.min(...available.filter((p) => p.pricing).map(minPrice))} onwards</span>` : ''}
            <span class="float-chip float-chip--3 script" aria-hidden="true">made with love!</span>
          </div>
        </div>
        <a href="#products" class="scroll-cue" aria-label="Scroll to products"><span></span></a>
      </section>

      ${marquee(S.promises)}

      <section class="section products" id="products">
        <div class="container">
          ${sectionHead({ eyebrow: 'Our kitchen', title: 'Pick your favourite', lead: 'Each one made in small batches with a handful of honest ingredients. Tap a product for ingredients, how to use it and prices.' })}
          <div class="cards cards--products">${ALL.map(productCard).join('')}</div>
        </div>
      </section>

      <section class="section why" id="why">
        <div class="container">
          ${sectionHead({ eyebrow: 'Why homemade', title: 'Made like we make it for our own family' })}
          <div class="cards cards--audience">
            ${[
              ['leaf', 'No preservatives, no colour', 'Just real ingredients you can pronounce — nothing to make it last on a shop shelf.', 'var(--c-curry)'],
              ['sparkle', 'Pure jaggery, never sugar', 'Sweetness the traditional way, balancing tang, spice and nuttiness.', 'var(--c-saffron)'],
              ['clock', 'Fresh, small batches', 'Cooked and ground every week, so it reaches you fresh — not months later.', 'var(--c-chilli)'],
              ['heart', 'Family recipes', 'The same recipes and methods we grew up with, done by hand.', 'var(--c-tamarind)'],
            ].map(([ic, t, d, a]) => `
              <article class="card aud reveal" style="--accent:${a}">
                <span class="aud__icon" aria-hidden="true">${icon(ic)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p>
              </article>`).join('')}
          </div>
        </div>
      </section>

      <section class="section how how--order" id="how-to-order">
        <div class="container">
          ${sectionHead({ eyebrow: 'Three taps', title: 'Ordering is easy', lead: 'No app, no sign-up. Everything happens on WhatsApp.' })}
          <ol class="steps steps--row" data-steps>
            ${[
              ['Pick your packs', 'Open a product and tap “Add to order”. Mix as many products as you like.'],
              ['Send on WhatsApp', 'Your order arrives to us as one tidy message with sizes and total.'],
              ['We confirm', "We'll reply with your total and when your fresh batch is ready."],
            ].map(([t, d], i) => `
              <li class="step reveal"><span class="step__num">${i + 1}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}
          </ol>
        </div>
      </section>

      ${gallery(allPosters, { shareText: `Try these homemade ${listNames(available.map((p) => p.name))}! Order on WhatsApp: ${S.whatsappDisplay} — ${S.siteUrl}` })}
      ${faqList(orderingFaq.concat([{ q: 'Do the products contain allergens?', a: 'Several of our products contain <strong>peanuts (groundnuts)</strong>, sesame or mustard. Each product page lists its allergens in the FAQ. Everything we make is 100% vegetarian.' }]))}
      ${orderCta()}
    </main>
    ${footer()}`;
  };

  /* ================= PRODUCT ================= */
  const renderProduct = (p) => {
    const others = ALL.filter((o) => o.id !== p.id);
    const soon = p.status === 'coming-soon';
    document.title = `${p.name}${p.kicker ? ` (${p.kicker})` : ''} · ${S.brand}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', strip(p.tagline));
    document.documentElement.style.setProperty('--accent', p.color || 'var(--c-chilli)');

    const links = [['index.html#products', 'All products']];
    if (p.howTo) links.push(['#how', 'How to use']);
    if (p.ingredients) links.push(['#inside', "What's inside"]);
    if (p.pricing) links.push(['#prices', 'Prices']);
    links.push(['#faq', 'FAQ']);

    const productOrderText = `Hi! I'd like to order ${p.name}.`;

    const hero = `
      <section class="hero" id="top">
        <div class="hero__bg" aria-hidden="true"><span class="blob blob--1"></span><span class="blob blob--2"></span><span class="blob blob--3"></span></div>
        <div class="container hero__grid">
          <div class="hero__copy">
            <a class="crumb reveal" href="index.html#products">${icon('back')} All products</a>
            <p class="eyebrow reveal">${soon ? 'Coming soon' : 'Fresh · Homemade · Small batch'}</p>
            <h1 class="hero__title reveal">${p.kicker ? `<span class="hero__kicker">${esc(p.kicker)}</span>` : ''}${titleWithMark(p)}</h1>
            ${nativeLine(p)}
            ${p.aka ? `<p class="hero__aka reveal">${esc(p.aka)}</p>` : ''}
            <p class="lead reveal">${p.intro || esc(p.tagline)}</p>
            <div class="hero__actions reveal">
              ${soon
                ? `<a class="btn btn--wa btn--lg" href="${wa(`Hi! Please let me know when ${p.name} is ready.`)}" target="_blank" rel="noopener">${icon('bell')} Tell me when it's ready</a>`
                : `${p.pricing ? `<a class="btn btn--primary btn--lg" href="#prices">See prices ${icon('arrow')}</a>` : ''}
                   <a class="btn btn--ghost btn--lg" href="${wa(productOrderText)}" target="_blank" rel="noopener">${icon('wa')} Order on WhatsApp</a>`}
            </div>
            ${p.badges?.length ? `<ul class="hero__badges reveal" aria-label="Our promises">${p.badges.map((b) => `<li>${/veg/i.test(b) ? '<span class="veg" aria-hidden="true"></span>' : ''}${esc(b)}</li>`).join('')}</ul>` : ''}
          </div>
          <div class="hero__media reveal">
            <div class="hero__plate${p.image ? '' : ' hero__plate--jar'}">
              ${productArt(p, { cls: 'hero__img', priority: true })}
              <div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>
            </div>
            ${p.chips?.[0] ? `<span class="float-chip float-chip--1" aria-hidden="true">${esc(p.chips[0])}</span>` : ''}
            ${p.pricing ? `<span class="float-chip float-chip--2" aria-hidden="true">₹${minPrice(p)} onwards</span>` : ''}
            ${p.chips?.[1] ? `<span class="float-chip float-chip--3 script" aria-hidden="true">${esc(p.chips[1])}</span>` : ''}
          </div>
        </div>
      </section>`;

    const how = p.howTo ? `
      <section class="section how" id="how">
        <div class="container">
          ${sectionHead(p.howTo)}
          <div class="how__grid">
            <ol class="steps" data-steps>
              ${p.howTo.steps.map((s, i) => `<li class="step reveal"><span class="step__num">${i + 1}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join('')}
              <span class="steps__line" aria-hidden="true"><span></span></span>
            </ol>
            ${p.howTo.image ? `<figure class="how__media reveal">${img(p.howTo.image)}${p.howTo.caption ? `<figcaption class="script">${esc(p.howTo.caption)}</figcaption>` : ''}</figure>` : ''}
          </div>
        </div>
      </section>` : '';

    const inside = p.ingredients ? `
      <section class="section inside" id="inside">
        <div class="container">
          ${sectionHead(p.ingredients)}
          <div class="cards cards--ingredients">
            ${p.ingredients.items.map((it) => `
              <article class="card ing reveal" style="--tint:${esc(it.tint || '#F6E6CC')}">
                <div class="ing__img">${it.img ? `<img src="${esc(it.img)}" loading="lazy" alt="">` : `<span class="ing__letter" aria-hidden="true">${esc(it.name[0])}</span>`}</div>
                <h3>${esc(it.name)}</h3><p>${esc(it.text)}</p>
              </article>`).join('')}
          </div>
          ${p.compare ? `
          <div class="compare reveal">
            <div class="compare__col compare__col--us"><h3>${esc(p.compare.us.title)}</h3><ul>${p.compare.us.items.map((t) => `<li>${icon('check')}${esc(t)}</li>`).join('')}</ul></div>
            <div class="compare__col compare__col--them"><h3>${esc(p.compare.them.title)}</h3><ul>${p.compare.them.items.map((t) => `<li>${icon('x')}${esc(t)}</li>`).join('')}</ul></div>
          </div>` : ''}
        </div>
      </section>` : '';

    const prices = p.pricing ? `
      <section class="section prices" id="prices">
        <div class="container">
          ${sectionHead({ eyebrow: 'Simple pricing', title: 'Pick your pack', lead: p.pricing.lead })}
          <div class="cards cards--prices">
            ${p.pricing.packs.map((k) => `
              <article class="card price${k.featured ? ' price--featured' : ''} reveal" data-tilt>
                ${k.ribbon ? `<span class="price__ribbon${k.featured ? '' : ' price__ribbon--alt'}">${esc(k.ribbon)}</span>` : ''}
                <p class="price__size">${esc(k.label || k.size)}</p>
                <p class="price__amount"><span>₹</span>${k.price}</p>
                ${k.meta?.length ? `<ul class="price__meta">${k.meta.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>` : ''}
                <div class="pack-action" data-product="${esc(p.id)}" data-size="${esc(k.size)}" data-featured="${k.featured ? 1 : 0}"></div>
                <a class="price__quick" href="${wa(`Hi! I'd like to order the ${k.size} ${p.name} (₹${k.price}).`)}" target="_blank" rel="noopener">or order just this on WhatsApp</a>
              </article>`).join('')}
          </div>
          <p class="prices__note reveal">${icon('bag')} Add packs from any product to one order — we'll confirm on WhatsApp.</p>
        </div>
      </section>` : '';

    const audience = p.audience ? `
      <section class="section for-you" id="for-you">
        <div class="container">
          ${sectionHead({ eyebrow: 'Made for', title: p.audience.title })}
          <div class="cards cards--audience">
            ${p.audience.items.map((a) => `
              <article class="card aud reveal" style="--accent:${esc(a.accent || 'var(--c-tamarind)')}">
                <span class="aud__icon" aria-hidden="true">${icon(a.icon || 'heart')}</span><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p>
              </article>`).join('')}
          </div>
        </div>
      </section>` : '';

    const more = others.length ? `
      <section class="section more" id="more">
        <div class="container">
          ${sectionHead({ eyebrow: 'More from our kitchen', title: 'You might also like' })}
          <div class="cards cards--products">${others.map(productCard).join('')}</div>
        </div>
      </section>` : '';

    return `
    ${header(links)}
    <main id="main">
      ${hero}
      ${marquee(p.marquee)}
      ${how}${inside}${prices}${audience}
      ${gallery(p.posters || [], { title: `Share our ${p.shortName || p.name} posters`, shareText: `Try this homemade ${p.name}! Order on WhatsApp: ${S.whatsappDisplay} — ${S.siteUrl}${productUrl(p)}` })}
      ${faqList([...(p.faq || []), ...(soon ? [] : orderingFaq.slice(0, 2))])}
      ${more}
      ${orderCta()}
    </main>
    ${footer()}`;
  };

  const renderNotFound = () => {
    document.title = `Product not found · ${S.brand}`;
    return `
    ${header([['index.html#products', 'All products']])}
    <main id="main">
      <section class="section notfound">
        <div class="container container--narrow">
          ${sectionHead({ eyebrow: 'Oops', title: "We couldn't find that product", lead: 'It may have been renamed. Have a look at everything we make:' }, true)}
          <div class="cards cards--products">${ALL.map(productCard).join('')}</div>
        </div>
      </section>
      ${orderCta()}
    </main>
    ${footer()}`;
  };

  /* ---------- Mount ---------- */
  // Pages are pre-rendered to plain HTML by tools/build.mjs (for Google and
  // link previews). If this page already has its content, leave it alone.
  const app = document.getElementById('app');
  if (!app.hasAttribute('data-prerendered')) {
    if (page === 'product') {
      const id = document.body.dataset.product || new URLSearchParams(location.search).get('p');
      const product = available.find((p) => p.id === id);
      app.innerHTML = product ? renderProduct(product) : renderNotFound();
    } else if (page === 'notfound') {
      app.innerHTML = renderNotFound();
    } else {
      app.innerHTML = renderHome();
    }
  }

  // Expose helpers for cart.js
  window.SITE_HELPERS = { esc, icon, wa, productUrl };
})();

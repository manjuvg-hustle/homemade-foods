/* =========================================================
   Order cart — collect packs from any product, then send the
   whole order as one WhatsApp message. Saved in this browser
   only, so a half-built order survives a page reload.
   ========================================================= */
(() => {
  const S = window.SITE;
  const { esc, icon, wa, productUrl } = window.SITE_HELPERS;
  const KEY = 'hf-order-v1';

  // Index every pack by "productId|size"
  const packs = new Map();
  (window.PRODUCTS || []).forEach((p) => {
    if (p.status === 'coming-soon') return;
    (p.pricing?.packs || []).forEach((k) => packs.set(`${p.id}|${k.size}`, { product: p, pack: k }));
  });

  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { cart = {}; }
  // Drop items whose product or price no longer exists
  Object.keys(cart).forEach((k) => { if (!packs.has(k) || !(cart[k] > 0)) delete cart[k]; });

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* private mode: keep in memory */ } };
  const lines = () => Object.entries(cart).map(([key, qty]) => ({ key, qty, ...packs.get(key) }));
  const count = () => lines().reduce((n, l) => n + l.qty, 0);
  const total = () => lines().reduce((n, l) => n + l.qty * l.pack.price, 0);

  const message = () => {
    const body = lines().map((l) => `• ${l.product.name} – ${l.pack.size} × ${l.qty} = ₹${l.qty * l.pack.price}`).join('\n');
    return `Hi! I'd like to order:\n${body}\n\nTotal: ₹${total()}\n\nPlease let me know when it's ready. Thank you!`;
  };

  const setQty = (key, qty) => {
    if (qty > 0) cart[key] = Math.min(qty, 50); else delete cart[key];
    save(); render();
  };

  /* ---------- UI ---------- */
  const stepper = (key, qty, label) => `
    <div class="stepper" role="group" aria-label="${esc(label)} quantity">
      <button type="button" class="stepper__btn" data-step="-1" data-key="${esc(key)}" aria-label="Remove one ${esc(label)}">${icon(qty === 1 ? 'trash' : 'minus')}</button>
      <span class="stepper__qty" aria-live="polite">${qty}<span class="sr-only"> in order</span></span>
      <button type="button" class="stepper__btn" data-step="1" data-key="${esc(key)}" aria-label="Add one more ${esc(label)}">${icon('plus')}</button>
    </div>`;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="cart-bar" data-cart-bar hidden>
      <button type="button" class="cart-bar__summary" data-cart-open aria-haspopup="dialog">
        <span class="cart-bar__icon">${icon('bag')}<span class="cart-bar__count" data-cart-count>0</span></span>
        <span class="cart-bar__text"><strong data-cart-total>₹0</strong><small>Review order</small></span>
      </button>
      <a class="btn btn--wa cart-bar__send" data-cart-send href="#" target="_blank" rel="noopener">${icon('wa')} Send order</a>
    </div>
    <dialog class="cart" aria-labelledby="cart-title">
      <div class="cart__head">
        <h2 id="cart-title">Your order</h2>
        <button type="button" class="cart__close" data-cart-close aria-label="Close order">${icon('x')}</button>
      </div>
      <div class="cart__body" data-cart-lines></div>
      <div class="cart__foot">
        <p class="cart__total"><span>Total</span><strong data-cart-total>₹0</strong></p>
        <a class="btn btn--wa btn--lg cart__send" data-cart-send href="#" target="_blank" rel="noopener">${icon('wa')} Send order on WhatsApp</a>
        <p class="cart__note">We'll confirm your total and when your fresh batch is ready.</p>
        <button type="button" class="cart__clear" data-cart-clear>Clear order</button>
      </div>
    </dialog>`);

  const bar = document.querySelector('[data-cart-bar]');
  const dialog = document.querySelector('dialog.cart');
  const linesEl = document.querySelector('[data-cart-lines]');

  function render() {
    const n = count();
    document.body.classList.toggle('has-cart', n > 0);
    bar.hidden = n === 0;
    document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = n; });
    document.querySelectorAll('[data-cart-total]').forEach((el) => { el.textContent = `₹${total()}`; });
    document.querySelectorAll('[data-cart-send]').forEach((el) => { el.href = n ? wa(message()) : wa(`Hi! I'd like to order from ${S.brand}.`); });

    // Price cards
    document.querySelectorAll('.pack-action').forEach((el) => {
      const key = `${el.dataset.product}|${el.dataset.size}`;
      const entry = packs.get(key);
      if (!entry) return;
      const label = `${entry.pack.size} ${entry.product.name}`;
      const qty = cart[key] || 0;
      el.innerHTML = qty
        ? `<p class="pack-action__added">${icon('check')} Added to your order</p>${stepper(key, qty, label)}`
        : `<button type="button" class="btn ${el.dataset.featured === '1' ? 'btn--primary' : 'btn--ghost'} pack-action__add" data-add="${esc(key)}">${icon('plus')} Add ${esc(entry.pack.size)} to order</button>`;
    });

    // Drawer
    linesEl.innerHTML = n ? `<ul class="cart__lines">${lines().map((l) => `
      <li class="cart__line">
        <div class="cart__info">
          <a href="${productUrl(l.product)}" class="cart__name">${esc(l.product.name)}</a>
          <span class="cart__meta">${esc(l.pack.size)} · ₹${l.pack.price} each</span>
        </div>
        ${stepper(l.key, l.qty, `${l.pack.size} ${l.product.name}`)}
        <strong class="cart__sub">₹${l.qty * l.pack.price}</strong>
      </li>`).join('')}</ul>`
      : `<div class="cart__empty"><p>Your order is empty.</p><a class="btn btn--ghost" href="index.html#products">Browse products</a></div>`;
  }

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      setQty(add.dataset.add, 1);
      bar.classList.remove('is-bump'); void bar.offsetWidth; bar.classList.add('is-bump');
      // Keep focus on the control that replaced the button
      document.querySelector(`.pack-action [data-key="${CSS.escape(add.dataset.add)}"][data-step="1"]`)?.focus();
      return;
    }
    const step = e.target.closest('[data-step]');
    if (step) {
      const key = step.dataset.key;
      const inDrawer = !!step.closest('dialog.cart');
      const next = (cart[key] || 0) + Number(step.dataset.step);
      setQty(key, next);
      const sel = `[data-key="${CSS.escape(key)}"][data-step="${step.dataset.step}"]`;
      const again = (inDrawer ? dialog : document).querySelector(inDrawer ? sel : `.pack-action ${sel}`);
      if (again) again.focus();
      else if (inDrawer) (dialog.querySelector('[data-step]') || dialog.querySelector('[data-cart-close]')).focus();
      else document.querySelector(`.pack-action [data-add="${CSS.escape(key)}"]`)?.focus();
      return;
    }
    if (e.target.closest('[data-cart-open]')) { if (dialog.showModal) dialog.showModal(); return; }
    if (e.target.closest('[data-cart-close]') || e.target === dialog) { dialog.close(); return; }
    if (e.target.closest('[data-cart-clear]')) { cart = {}; save(); render(); dialog.close(); }
  });

  render();
})();

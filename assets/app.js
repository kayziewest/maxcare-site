/* ============================================================
   MAXCARE prototype — shared framework (v3, premium)
   Brand-blue nav · deep-navy footer · line-icon set · motion.
   Include data.js then app.js. Drop <div data-nav></div> /
   <div data-foot></div>. Render products with Maxcare.renderProducts.
   ============================================================ */
window.Maxcare = (function () {
  const D = window.MAXCARE_DATA;
  const PRODUCTS = D.PRODUCTS, CATEGORIES = D.CATEGORIES, BRANDS = D.BRANDS, BANNERS = D.BANNERS || {};
  const money = (n) => "₦" + Number(n).toLocaleString("en-NG");
  const qs = (k) => new URLSearchParams(location.search).get(k);
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const inCat = (s) => PRODUCTS.filter((p) => p.category === s);
  const cat = (s) => CATEGORIES.find((c) => c.slug === s);
  const deals = () => PRODUCTS.filter((p) => p.oldPrice);
  const featured = () => PRODUCTS.filter((p) => ["Bestseller", "Top rated", "New"].includes(p.badge));
  const search = (q) => { q = (q || "").toLowerCase().trim(); return q ? PRODUCTS.filter((p) => (p.name + " " + p.brand + " " + p.category).toLowerCase().includes(q)) : []; };

  /* ---- line icons (stroke, currentColor) ---- */
  const I = {
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.4 12.3a2 2 0 0 0 2 1.7h8.2a2 2 0 0 0 2-1.6L22 8H6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    heart: '<path d="M12 20S4 14.5 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 14.5 12 20 12 20Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 6.5"/>',
    star: '<path d="M12 3l2.5 6.5L21 10l-5 4 1.6 7L12 17l-5.6 4L8 14l-5-4 6.5-.5z"/>',
    pill: '<rect x="3" y="8" width="18" height="8" rx="4"/><path d="M12 8v8"/>',
    cross: '<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M12 8v8M8 12h8"/>',
    drop: '<path d="M12 3s6 6.4 6 10.5A6 6 0 0 1 6 13.5C6 9.4 12 3 12 3Z"/>',
    leaf: '<path d="M4 20c0-8 6-14 16-14 0 10-6 16-16 14Z"/><path d="M9 15c2-2 4-3 7-4"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2"/>',
    baby: '<circle cx="12" cy="7" r="3"/><path d="M6 21c0-4 2.7-7 6-7s6 3 6 7"/><path d="M10 6.5h0M14 6.5h0"/>',
    pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    spray: '<path d="M9 8h6l1.5 12a1 1 0 0 1-1 1.2H8.5a1 1 0 0 1-1-1.2L9 8Z"/><path d="M9 8V4h6M18 5h1M20 3h1M19 7h1"/>',
    shield: '<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    truck: '<rect x="1" y="6" width="13" height="10" rx="1.5"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="6" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/>',
    lock: '<rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    chat: '<path d="M4 5h16v11H9l-4 3v-3H4z"/>',
    bag: '<path d="M6 8h12l1 12H5z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/>',
    arrow: '<path d="M7 17L17 7M8 7h9v9"/>',
    flower: '<circle cx="12" cy="12" r="2.3"/><circle cx="12" cy="6" r="2.3"/><circle cx="12" cy="18" r="2.3"/><circle cx="6.2" cy="9" r="2.3"/><circle cx="17.8" cy="9" r="2.3"/><circle cx="7.2" cy="15.4" r="2.3"/><circle cx="16.8" cy="15.4" r="2.3"/>',
    mortar: '<path d="M4 11h16"/><path d="M6 11a6 6 0 0 0 12 0"/><path d="M12 17v3"/><path d="M8.5 20h7"/><path d="M13.5 3.5l3.8 3.8"/>',
    basket: '<path d="M5.5 9h13l-1.1 9a2 2 0 0 1-2 1.7H8.6a2 2 0 0 1-2-1.7z"/><path d="M9 9l1.6-4.5M15 9l-1.6-4.5"/><path d="M4 9h16"/><path d="M10 13v3M14 13v3"/>',
    stetho: '<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M5 3h2M13 3h2"/><path d="M10 15a5 5 0 0 0 5 5 4 4 0 0 0 4-4v-1.5"/><circle cx="18.5" cy="12" r="1.7"/>',
    bottle: '<path d="M9.5 3h5v2.6l1 2.2V19a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V7.8l1-2.2z"/><path d="M8.5 12h7"/>',
    tooth: '<path d="M7 3.5c-2.2 0-3.2 2-3.2 4.2 0 3 1.1 4 1.7 7.3S6 20.5 8 20.5s1.6-4.2 4-4.2 2 4.2 4 4.2 1.1-2.7 1.7-5.5S20.2 9.7 20.2 7.7c0-2.2-1-4.2-3.2-4.2-1.8 0-2.6 1.1-5 1.1S8.8 3.5 7 3.5z"/>',
    brush: '<path d="M4 20l7-7"/><path d="M13.5 3.5l7 7-4 4-7-7z"/><path d="M9.5 11.5l3 3"/>',
    truck2: '<rect x="1" y="6" width="13" height="10" rx="1.5"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="6" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/>',
  };
  const icon = (n, s = 22, sw = 1.8) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ""}</svg>`;
  const arrowUR = (s = 15) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>`;
  const stars = (r) => { let s = ""; const f = Math.round(r); for (let i = 0; i < f; i++) s += `<svg viewBox="0 0 24 24"><path d="M12 3l2.5 6.5L21 10l-5 4 1.6 7L12 17l-5.6 4L8 14l-5-4 6.5-.5z"/></svg>`; return s; };
  const CAT_ICON = { "vitamins-supplements": "pill", "pain-medicine": "mortar", "cough-cold": "drop", "allergy": "leaf", "skincare": "flower", "makeup": "brush", "haircare": "bottle", "toiletries": "tooth", "personal-care": "heart", "fragrance": "bottle", "baby-care": "baby", "devices": "stetho" };
  const catIcon = (slug, s = 24) => icon(CAT_ICON[slug] || "basket", s);
  const chip = (name, s = 26) => `<span class="ichip">${icon(name, s)}</span>`;
  // Wordmark: "Maxcare" with the red smile arcing from the first 'a' to the second 'a' (Amazon-style)
  const LOGO = (cls) => `<a class="logo${cls ? " " + cls : ""}" href="group.html" aria-label="Maxcare">
    <svg class="logo-wm" viewBox="0 0 156 42" role="img" aria-label="Maxcare"><title>Maxcare</title>
      <text x="0" y="30" font-family="'Hanken Grotesk',system-ui,sans-serif" font-weight="800" font-size="33" letter-spacing="-1.3" fill="currentColor">Maxcare</text>
      <path d="M27 35 Q61 43.5 95.5 34.5" fill="none" stroke="#E5202A" stroke-width="4" stroke-linecap="round"/>
      <path d="M95.5 34.5 l6.6 -0.7 -3.9 5.4 z" fill="#E5202A"/>
    </svg></a>`;

  /* ---- product card ---- */
  function productCard(p) {
    const tag = p.badge ? `<span class="tag ${p.badge === "Deal" ? "tag--lime" : "tag--ink"}">${p.badge}</span>` : "";
    const old = p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : "";
    const img = p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : "";
    return `<article class="prod">
      <a class="prod__img" href="product.html?id=${p.id}">${tag}<button class="prod__wish" data-wish="${p.id}" aria-label="Save">${icon("heart", 18)}</button>${img}</a>
      <div class="prod__b">
        <span class="prod__brand">${p.brand}</span>
        <a class="prod__name" href="product.html?id=${p.id}">${p.name}</a>
        <span class="stars">${stars(p.rating)} ${p.rating.toFixed(1)} · ${p.reviews}</span>
        <div class="prod__foot"><span class="prod__price">${money(p.price)} ${old}</span>
          <button class="prod__add" data-add="${p.id}" aria-label="Add ${p.name} to cart">${icon("plus", 20, 2.1)}</button></div>
      </div></article>`;
  }
  const renderProducts = (sel, list) => { const el = typeof sel === "string" ? document.querySelector(sel) : sel; if (el) el.innerHTML = list.map(productCard).join(""); };

  /* ---- cart ---- */
  const KEY = "maxcare_proto_cart";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const write = (c) => { localStorage.setItem(KEY, JSON.stringify(c)); count(); };
  const cart = {
    items() { const c = read(); return Object.keys(c).map((id) => ({ product: byId(id), qty: c[id] })).filter((x) => x.product); },
    add(id, q = 1) { const c = read(); c[id] = (c[id] || 0) + q; write(c); },
    setQty(id, q) { const c = read(); if (q <= 0) delete c[id]; else c[id] = q; write(c); },
    remove(id) { const c = read(); delete c[id]; write(c); },
    count() { return Object.values(read()).reduce((a, b) => a + b, 0); },
    subtotal() { return this.items().reduce((s, i) => s + i.qty * i.product.price, 0); },
    clear() { write({}); },
  };
  function count() { document.querySelectorAll("[data-cart-count]").forEach((e) => { const n = cart.count(); e.textContent = n; e.style.display = n ? "flex" : "none"; }); }

  /* ---- nav + footer (brand) ---- */
  const NAV = [["Shop", "index.html"], ["Deals", "category.html?deal=1"], ["Vitamins", "category.html?cat=vitamins-supplements"], ["Beauty", "category.html?cat=skincare"], ["Wholesale", "wholesale.html"], ["The Group", "group.html"]];
  function navHTML() {
    return `<div class="nav"><div class="wrap"><div class="nav__in">
      ${LOGO()}
      <nav class="nav__links">${NAV.map((n) => `<a href="${n[1]}">${n[0]}</a>`).join("")}</nav>
      <div class="nav__right">
        <button class="iconbtn" aria-label="Search">${icon("search", 19)}</button>
        <a class="iconbtn" href="login.html" aria-label="Account">${icon("user", 19)}</a>
        <a class="iconbtn" href="cart.html" aria-label="Cart">${icon("cart", 19)}<span class="cc" data-cart-count style="display:none">0</span></a>
        <a class="btn btn--sm nav__cta" href="index.html">Shop now <span class="a">${arrowUR(14)}</span></a>
      </div></div></div></div>`;
  }
  function footHTML() {
    const col = (h, ls) => `<div><h4>${h}</h4>${ls.map((l) => `<a href="${l[1]}">${l[0]}</a>`).join("")}</div>`;
    const pay = ["Visa", "Mastercard", "Verve", "Bank transfer", "Pay on delivery"].map((p) => `<span class="paypill">${p}</span>`).join("");
    return `<footer class="foot"><div class="wrap">
      <div class="foot__top">
        <div class="foot__brand">
          ${LOGO("logo--foot")}
          <p class="foot__tag">Authentic medicines, vitamins, beauty and baby care, delivered across Lagos and Abuja.</p>
          <div class="foot__contact">
            <span>${icon("chat", 16)} support@maxcarepharma.ng</span>
            <span>${icon("user", 16)} +234 913 936 9370</span>
            <span>${icon("shield", 16)} Maxcare Mall, Plot 501 Gaduwa District, Abuja</span>
            <span>${icon("check", 16)} Open daily, 8am–9pm</span>
          </div>
        </div>
        <div class="foot__cols">
          ${col("Shop", [["All products", "index.html"], ["Vitamins &amp; supplements", "category.html?cat=vitamins-supplements"], ["Skincare &amp; beauty", "category.html?cat=skincare"], ["Baby &amp; mother", "category.html?cat=baby-care"], ["This week's deals", "category.html?deal=1"]])}
          ${col("The Group", [["Our story", "group.html"], ["Pharmacies", "index.html"], ["Supermarket", "group.html"], ["Beauty stores", "group.html"], ["Medicines Direct", "wholesale.html"]])}
          ${col("Account", [["Sign in", "login.html"], ["Create account", "login.html"], ["My orders", "account.html"], ["Your cart", "cart.html"]])}
          ${col("Help", [["Contact us", "group.html"], ["Delivery &amp; returns", "group.html"], ["Find a store", "group.html"], ["Talk to a pharmacist", "group.html"]])}
        </div>
      </div>
      <div class="foot__news">
        <div><h4>Join Maxcare Rewards</h4><p class="foot__tag" style="margin:0">Member prices and 20% off your first order.</p></div>
        <form class="foot__form" onsubmit="return false"><input placeholder="Enter your email" aria-label="Email"/><button class="btn btn--sm nav__cta" type="submit">Join <span class="a">${arrowUR(13)}</span></button></form>
      </div>
      <div class="leg">
        <span>© 2026 Maxcare Group. Big Smiles Always.</span>
        <span class="paypills">${pay}</span>
      </div>
    </div></footer>`;
  }

  let tT;
  function toast(m) { let t = document.getElementById("mx-toast"); if (!t) { t = document.createElement("div"); t.id = "mx-toast"; t.className = "toast"; document.body.appendChild(t); } t.innerHTML = `${icon("check", 18, 2.4)} ${m}`; t.classList.add("show"); clearTimeout(tT); tT = setTimeout(() => t.classList.remove("show"), 1800); }

  /* ---- motion ---- */
  function motion() {
    // scroll-aware nav
    const nav = document.querySelector(".nav");
    if (nav) { const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 12); window.addEventListener("scroll", onScroll, { passive: true }); onScroll(); }
    // stagger: give children of .stagger incremental delay + reveal
    document.querySelectorAll(".stagger").forEach((c) => { [...c.children].forEach((ch, i) => { ch.classList.add("reveal"); ch.style.transitionDelay = (Math.min(i, 12) * 65) + "ms"; }); });
    // reveal
    const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12, rootMargin: "0px 0px -60px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    // count-up
    const cio = new IntersectionObserver((es) => es.forEach((x) => { if (!x.isIntersecting) return; cio.unobserve(x.target); const el = x.target, to = parseFloat(el.dataset.count), pre = el.dataset.prefix || "", suf = el.dataset.suffix || "", dur = 1200, t0 = performance.now(); const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = to * e; el.textContent = pre + (to % 1 ? v.toFixed(1) : Math.round(v).toLocaleString()) + suf; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }), { threshold: .6 });
    document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));
    // marquee seamless loop (duplicate row content once)
    document.querySelectorAll(".marquee__row").forEach((r) => { r.innerHTML += r.innerHTML; });
  }

  function init() {
    document.querySelectorAll("[data-nav]").forEach((e) => e.innerHTML = navHTML());
    document.querySelectorAll("[data-foot]").forEach((e) => e.innerHTML = footHTML());
    count();
    document.addEventListener("click", (ev) => {
      const a = ev.target.closest("[data-add]"); if (a) { ev.preventDefault(); cart.add(a.getAttribute("data-add")); const p = byId(a.getAttribute("data-add")); toast((p ? p.name.split(",")[0] : "Item") + " added to cart"); }
      const w = ev.target.closest("[data-wish]"); if (w) { ev.preventDefault(); w.classList.toggle("on"); }
    });
    motion();
    document.dispatchEvent(new Event("maxcare:ready"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  return { money, qs, icon, arrowUR, stars, chip, catIcon, CAT_ICON, productCard, renderProducts, cart, search, PRODUCTS, CATEGORIES, BRANDS, BANNERS, byId, inCat, cat, deals, featured };
})();

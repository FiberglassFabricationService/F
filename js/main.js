/* ==========================================================================
   Fiberglass Fabrications Services (F.F.S) - main.js
   ========================================================================== */

/* ---- 1. CHANGE THE WHATSAPP NUMBER HERE (digits only, with country code) ---- */
var WHATSAPP_NUMBER = '966544612978';
var GENERAL_MESSAGE = 'Hello, I would like to inquire about your fiberglass services.';

/* ---- 2. PRODUCTS DATA (single source for every WhatsApp button) ----
   HOW TO ADD A NEW PRODUCT:
   1) Add an entry below:  'my-product-id': { name: 'Product Name', brief: 'One or two sentences.', image: 'images/products/my-product-id.jpg', page: 'products/my-product-id.html' },
   2) Create products/my-product-id.html (copy any product page and edit it).
   3) On any button, set  class="wa-order" data-kind="product" data-id="my-product-id"  - the name and brief are read from this object.
   (data-product / data-brief on a button are only a fallback if data-id is missing.)
   Paths are relative to the site root; the script adjusts them for pages inside /products/. */
var PRODUCTS = {
  "fiberglass-waterproofing": {
    "name": "Fiberglass Water Proofing",
    "brief": "Seamless fiberglass waterproofing for roofs, terraces, tanks and wet areas, applied on site across Jeddah.",
    "image": "images/products/fiberglass-waterproofing.svg",
    "page": "products/fiberglass-waterproofing.html"
  },
  "skylight": {
    "name": "Skylight",
    "brief": "Custom fiberglass skylights that bring natural daylight into warehouses, villas and commercial buildings.",
    "image": "images/products/skylight.svg",
    "page": "products/skylight.html"
  },
  "fiberglass-furniture": {
    "name": "Table and Chair (Fiberglass Furniture)",
    "brief": "Weatherproof fiberglass tables and chairs, molded to your design for restaurants, resorts and outdoor spaces.",
    "image": "images/products/fiberglass-furniture.svg",
    "page": "products/fiberglass-furniture.html"
  },
  "portable-bathroom": {
    "name": "Portable Bathroom",
    "brief": "Ready-to-use fiberglass portable bathrooms for sites, events and public areas across Saudi Arabia.",
    "image": "images/products/portable-bathroom.svg",
    "page": "products/portable-bathroom.html"
  },
  "fiberglass-sheets": {
    "name": "Fiberglass Sheets",
    "brief": "Flat and corrugated fiberglass sheets cut to size for cladding, partitions, roofing and lining work.",
    "image": "images/products/fiberglass-sheets.svg",
    "page": "products/fiberglass-sheets.html"
  },
  "water-tank": {
    "name": "FRP/GRP Water Tank",
    "brief": "Durable, corrosion-resistant fiberglass water tanks in custom sizes for homes, buildings and industry.",
    "image": "images/products/water-tank.svg",
    "page": "products/water-tank.html"
  },
  "ac-duct": {
    "name": "AC Duct (Fiberglass)",
    "brief": "Fiberglass AC ducts that resist corrosion and moisture, made to measure for HVAC systems.",
    "image": "images/products/ac-duct.svg",
    "page": "products/ac-duct.html"
  },
  "fiberglass-boat": {
    "name": "Fiberglass Boat",
    "brief": "Custom fiberglass boats built, repaired and refinished in Jeddah for fishing, leisure and work use.",
    "image": "images/products/fiberglass-boat.svg",
    "page": "products/fiberglass-boat.html"
  },
  "coating": {
    "name": "Coating",
    "brief": "Protective fiberglass and resin coatings that shield surfaces from water, sun, chemicals and wear.",
    "image": "images/products/coating.svg",
    "page": "products/coating.html"
  },
  "repairing": {
    "name": "Repairing",
    "brief": "Fast, professional repair of fiberglass tanks, boats, sheets and molded parts, on site or in our workshop.",
    "image": "images/products/repairing.svg",
    "page": "products/repairing.html"
  },
  "roofing-sheets": {
    "name": "FRP Roofing Sheets",
    "brief": "Lightweight, weather-resistant FRP roofing sheets in corrugated and custom profiles.",
    "image": "images/products/roofing-sheets.svg",
    "page": "products/roofing-sheets.html"
  },
  "fiberglass-pipe": {
    "name": "Fiberglass Pipe",
    "brief": "Corrosion-proof fiberglass pipes and fittings for water, drainage and chemical service.",
    "image": "images/products/fiberglass-pipe.svg",
    "page": "products/fiberglass-pipe.html"
  },
  "frp-gratings": {
    "name": "FRP Gratings",
    "brief": "Slip-resistant FRP grating panels for walkways, platforms and drainage covers in harsh environments.",
    "image": "images/products/frp-gratings.svg",
    "page": "products/frp-gratings.html"
  },
  "staircase-platforms": {
    "name": "Industrial Staircase and Platforms",
    "brief": "Fiberglass industrial staircases, platforms and handrails for safe access in corrosive sites.",
    "image": "images/products/staircase-platforms.svg",
    "page": "products/staircase-platforms.html"
  },
  "manhole-covers": {
    "name": "Manhole Covers",
    "brief": "Strong, lightweight fiberglass manhole covers that will not rust, rot or get stolen for scrap.",
    "image": "images/products/manhole-covers.svg",
    "page": "products/manhole-covers.html"
  },
  "chemical-resistant-coatings": {
    "name": "Chemical Resistant Coatings",
    "brief": "Chemical resistant coatings and linings that protect tanks, floors and equipment from aggressive media.",
    "image": "images/products/chemical-resistant-coatings.svg",
    "page": "products/chemical-resistant-coatings.html"
  },
  "porta-cabin": {
    "name": "Porta Cabin",
    "brief": "Fiberglass porta cabins for site offices, guard rooms and accommodation, built to your layout.",
    "image": "images/products/porta-cabin.svg",
    "page": "products/porta-cabin.html"
  },
  "fiberglass-ladders": {
    "name": "Fiberglass Ladders",
    "brief": "Strong, non-conductive fiberglass ladders for electrical, maintenance and industrial work.",
    "image": "images/products/fiberglass-ladders.svg",
    "page": "products/fiberglass-ladders.html"
  }
};

/* Services use the same system (kind = "service"). */
var SERVICES = {
  "design": {
    "name": "Design Service",
    "brief": "Product and mold design for fiberglass tanks, boats, cabins, furniture and custom parts.",
    "page": "services.html#design"
  },
  "mold-manufacturing": {
    "name": "Mold Manufacturing Service",
    "brief": "Mold making for repeatable, high-quality fiberglass parts, from patterns to production molds.",
    "page": "services.html#mold-manufacturing"
  },
  "fabrication": {
    "name": "Fiberglass Fabrication Service",
    "brief": "Custom fiberglass fabrication of tanks, ducts, cabins, furniture, sheets and molded products.",
    "page": "services.html#fabrication"
  },
  "repairing": {
    "name": "Repairing Service",
    "brief": "Repair of fiberglass tanks, boats, roofing and molded products, on site or in our workshop.",
    "page": "services.html#repairing"
  },
  "waterproofing-coating": {
    "name": "Waterproofing and Coating Service",
    "brief": "Waterproofing and protective coating for roofs, tanks, terraces, floors and equipment.",
    "page": "services.html#waterproofing-coating"
  },
  "installation": {
    "name": "Installation Service",
    "brief": "Professional on-site installation of tanks, skylights, roofing, ducts, cabins and fiberglass structures.",
    "page": "services.html#installation"
  }
};

/* ==========================================================================
   WHATSAPP ORDER SYSTEM
   One function builds the message and opens WhatsApp: openWhatsApp(name, brief, pageUrl).
   Every "Order on WhatsApp" button, the product pages, the sticky mobile bar and
   the contact form all go through it.
   ========================================================================== */

/** Builds the pre-filled order message (exact format requested). */
function buildOrderMessage(productName, productBrief, pageUrl, extras) {
  var lines = [
    'Hello Fiberglass Fabrications Services,',
    'I would like to order the following product:',
    '',
    '*Product:* ' + productName,
    '*Details:* ' + productBrief
  ];
  (extras || []).forEach(function (pair) {
    if (pair[1]) lines.push('*' + pair[0] + ':* ' + pair[1]);
  });
  lines.push('*Page:* ' + pageUrl, '', 'Please share the price and availability. Thank you.');
  return lines.join('\n');
}

/** Returns the wa.me link for any text. */
function buildWhatsAppUrl(text) {
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
}

/** Opens WhatsApp (WhatsApp Web on desktop, the app on mobile) in a new tab. */
function openWhatsApp(productName, productBrief, pageUrl, extras) {
  var url = buildWhatsAppUrl(buildOrderMessage(productName, productBrief, pageUrl || window.location.href, extras));
  window.open(url, '_blank', 'noopener,noreferrer');
  return url;
}

/** Opens WhatsApp with the general inquiry message (floating button). */
function openWhatsAppGeneral() {
  var url = buildWhatsAppUrl(GENERAL_MESSAGE);
  window.open(url, '_blank', 'noopener,noreferrer');
  return url;
}

/* Resolve a button to an item: data-id looks up PRODUCTS / SERVICES, otherwise data-product + data-brief are used. */
function resolveItem(btn) {
  var id = btn.getAttribute('data-id');
  var kind = btn.getAttribute('data-kind') || 'product';
  var src = kind === 'service' ? SERVICES : PRODUCTS;
  if (id && src[id]) {
    var p = src[id];
    return { name: p.name, brief: p.brief, page: new URL(p.page, SITE_ROOT_URL()).href };
  }
  return {
    name: btn.getAttribute('data-product') || '',
    brief: btn.getAttribute('data-brief') || '',
    page: window.location.href
  };
}

/* Absolute URL of the site root, worked out from the <body data-root> value ("" or "../"). */
function SITE_ROOT_URL() {
  var root = document.body.getAttribute('data-root') || '';
  return new URL(root, window.location.href).href;
}

/* ---------- DOM wiring ---------- */
function initWhatsApp() {
  document.addEventListener('click', function (e) {
    var order = e.target.closest('.wa-order');
    if (order) {
      e.preventDefault();
      var item = resolveItem(order);
      openWhatsApp(item.name, item.brief, item.page);
      return;
    }
    if (e.target.closest('.wa-general')) {
      e.preventDefault();
      openWhatsAppGeneral();
    }
  });
}

function initOrderForm() {
  var form = document.getElementById('order-form');
  if (!form) return;
  var select = form.elements.product;
  var hint = document.getElementById('product-brief');

  Object.keys(PRODUCTS).forEach(function (id) {
    if (!select.querySelector('option[value="' + id + '"]')) {
      var o = document.createElement('option'); o.value = id; o.textContent = PRODUCTS[id].name; select.appendChild(o);
    }
  });
  function showBrief() {
    var p = PRODUCTS[select.value];
    hint.textContent = p ? p.brief : '';
  }
  var pre = new URLSearchParams(window.location.search).get('product');
  if (pre && PRODUCTS[pre]) select.value = pre;
  select.addEventListener('change', showBrief);
  showBrief();

  function setError(field, msg) {
    var wrap = field.closest('.field');
    wrap.classList.toggle('invalid', !!msg);
    wrap.querySelector('.err').textContent = msg || '';
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, firstBad = null;
    function check(field, ok, msg) {
      setError(field, ok ? '' : msg);
      if (!ok && !firstBad) firstBad = field;
    }
    var phoneDigits = f.phone.value.replace(/\D/g, '');
    check(f.name, f.name.value.trim().length >= 2, 'Please enter your name.');
    check(f.phone, phoneDigits.length >= 7 && phoneDigits.length <= 15, 'Please enter a valid phone number.');
    check(f.product, !!PRODUCTS[f.product.value], 'Please choose a product.');
    check(f.quantity, parseInt(f.quantity.value, 10) >= 1, 'Quantity must be 1 or more.');
    if (firstBad) { firstBad.focus(); return; }

    var p = PRODUCTS[f.product.value];
    var extras = [
      ['Quantity', String(parseInt(f.quantity.value, 10))],
      ['Name', f.name.value.trim()],
      ['Phone', f.phone.value.trim()],
      ['Message', f.message.value.trim()]
    ];
    openWhatsApp(p.name, p.brief, new URL(p.page, SITE_ROOT_URL()).href, extras);
  });
}

function initNav() {
  var toggle = document.querySelector('.nav-toggle');
  var list = document.getElementById('primary-nav');
  var header = document.querySelector('.site-header');
  if (toggle && list) {
    toggle.addEventListener('click', function () {
      var open = list.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    list.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        list.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
      }
    });
  }
  document.querySelectorAll('.dd-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.closest('.has-dropdown');
      var open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.has-dropdown.open').forEach(function (li) { li.classList.remove('open'); });
  });
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
}

function initReveal() {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-visible'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
}

function initCounters() {
  var nums = document.querySelectorAll('[data-count]');
  if (!nums.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render(el, v) { el.textContent = v + (el.getAttribute('data-suffix') || ''); }
  function run(el) {
    var target = parseInt(el.getAttribute('data-count'), 10), start = null, dur = 1600;
    if (reduce) { render(el, target); return; }
    function step(ts) {
      if (!start) start = ts;
      var t = Math.min((ts - start) / dur, 1), eased = 1 - Math.pow(1 - t, 3);
      render(el, Math.round(target * eased));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  nums.forEach(function (el) { render(el, 0); });
  if (!('IntersectionObserver' in window)) { nums.forEach(function (el) { render(el, el.getAttribute('data-count')); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
  }, { threshold: 0.4 });
  nums.forEach(function (el) { io.observe(el); });
}

function initSlider() {
  var el = document.querySelector('.hero-swiper');
  if (!el || typeof Swiper === 'undefined') return;
  new Swiper(el, {
    loop: true, autoplay: { delay: 4500, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    a11y: { enabled: true }
  });
}

function initFilters() {
  var bar = document.querySelector('.filters');
  if (!bar) return;
  var cards = document.querySelectorAll('[data-category]');
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('.filter-btn');
    if (!b) return;
    bar.querySelectorAll('.filter-btn').forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    var f = b.getAttribute('data-filter');
    cards.forEach(function (c) { c.hidden = !(f === 'all' || c.getAttribute('data-category') === f); });
  });
}

function initYear() {
  document.querySelectorAll('.js-year').forEach(function (el) { el.textContent = new Date().getFullYear() > 2026 ? new Date().getFullYear() : 2026; });
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    initWhatsApp(); initOrderForm(); initNav(); initReveal(); initCounters(); initSlider(); initFilters();
  });
}

/* Lets the build tests load this file in Node. Safe to ignore. */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { buildOrderMessage: buildOrderMessage, buildWhatsAppUrl: buildWhatsAppUrl, PRODUCTS: PRODUCTS, SERVICES: SERVICES, WHATSAPP_NUMBER: WHATSAPP_NUMBER, GENERAL_MESSAGE: GENERAL_MESSAGE };
}

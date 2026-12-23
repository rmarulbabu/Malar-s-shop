/* =============================================================
   மலர் கடை — MALAR KADAI | Real shop website logic
   Vanilla JS, no dependencies. Products, cart, WhatsApp order.
   ============================================================= */

/* =============================================================
   ⭐⭐⭐  SHOP SETTINGS — EDIT HERE ONLY  ⭐⭐⭐
   கடை தகவல் — இங்கே மட்டும் மாற்றவும்

   ⚠️ PHONE / WHATSAPP NUMBER:
   கீழே உள்ள 919876543210 என்பது placeholder (சோதனை எண்).
   கடையின் உண்மையான எண்ணை இங்கே மாற்றவும்.
   Change 919876543210 to the shop's real number
   (country code 91 + 10-digit mobile, no spaces, no +).
   இந்த ஒரு இடத்தில் மாற்றினால் Call, WhatsApp, order
   எல்லா buttons-உம் தானாக மாறும்.
   ============================================================= */
const SHOP = {
  phone: "919876543210",          // ← ⚠️ REAL NUMBER இங்கே போடவும் / put real number here
  whatsapp: "919876543210",       // ← ⚠️ WhatsApp எண் (பொதுவாக அதே எண்)
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Trichy+Tamil+Nadu",
  freeDeliveryAbove: 499,         // ₹499-க்கு மேல் இலவச டெலிவரி
  deliveryFee: 30,                // அதற்கு கீழ் டெலிவரி கட்டணம் ₹30
};

/* =============================================================
   🛒 PRODUCTS — பொருட்கள் பட்டியல்
   புது பொருள் சேர்க்க: கீழே ஒரு block copy செய்து மாற்றவும்.
   To add a product: copy one block and edit the values.
   price = விற்பனை விலை, mrp = அசல் விலை (offer காட்ட),
   units = அளவு options, bestseller: true என்றால் முதன்மை பிரிவில் வரும்.
   ============================================================= */
const IMG = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;
const FALLBACK = {
  "rice-grains": "images/cat-grocery.svg", oils: "images/cat-grocery.svg",
  spices: "images/cat-grocery.svg", snacks: "images/cat-snacks.svg",
  beverages: "images/cat-beverages.svg", household: "images/cat-household.svg",
  personal: "images/cat-personal.svg",
};

const CATEGORIES = [
  { id: "all",          ta: "அனைத்தும்",        en: "All",            icon: "🛍️" },
  { id: "rice-grains",  ta: "அரிசி & தானியம்",  en: "Rice & Grains",  icon: "🌾" },
  { id: "oils",         ta: "எண்ணெய் & நெய்",   en: "Oils & Ghee",    icon: "🫒" },
  { id: "spices",       ta: "மசாலா பொருட்கள்",  en: "Spices",         icon: "🌶️" },
  { id: "snacks",       ta: "சிற்றுண்டி",       en: "Snacks",         icon: "🍪" },
  { id: "beverages",    ta: "பானங்கள்",         en: "Beverages",      icon: "☕" },
  { id: "household",    ta: "வீட்டு பொருட்கள்", en: "Household",      icon: "🧼" },
  { id: "personal",     ta: "தனிநபர் பராமரிப்பு", en: "Personal Care", icon: "🧴" },
];

const PRODUCTS = [
  // ---- அரிசி & தானியம் / Rice & Grains ----
  { id: "ponni-rice", ta: "பொன்னி அரிசி", en: "Ponni Boiled Rice", cat: "rice-grains", img: IMG("photo-1586201375761-83865001e31c"), bestseller: true,
    units: [{ label: "5 kg", price: 340, mrp: 380 }, { label: "10 kg", price: 660, mrp: 750 }, { label: "25 kg", price: 1599, mrp: 1850 }] },
  { id: "idli-rice", ta: "இட்லி அரிசி", en: "Idli Rice", cat: "rice-grains", img: IMG("photo-1516684732162-798a0062be99"),
    units: [{ label: "5 kg", price: 285, mrp: 320 }, { label: "10 kg", price: 550, mrp: 630 }] },
  { id: "toor-dal", ta: "துவரம் பருப்பு", en: "Toor Dal", cat: "rice-grains", img: IMG("photo-1515543904379-3d757afe72e4"), bestseller: true,
    units: [{ label: "500 g", price: 82, mrp: 95 }, { label: "1 kg", price: 158, mrp: 185 }] },
  { id: "urad-dal", ta: "உளுந்து", en: "Urad Dal (Whole)", cat: "rice-grains", img: IMG("photo-1610725664285-7c57e6eeac3f"),
    units: [{ label: "500 g", price: 68, mrp: 78 }, { label: "1 kg", price: 132, mrp: 150 }] },
  { id: "atta", ta: "கோதுமை மாவு (ஆட்டா)", en: "Whole Wheat Atta", cat: "rice-grains", img: IMG("photo-1627485937980-221c88ac04f9"),
    units: [{ label: "5 kg", price: 235, mrp: 265 }, { label: "10 kg", price: 455, mrp: 520 }] },
  { id: "sugar", ta: "சர்க்கரை", en: "Sugar", cat: "rice-grains", img: IMG("photo-1581441363689-1790c1d9f4c0"),
    units: [{ label: "1 kg", price: 46, mrp: 52 }, { label: "5 kg", price: 220, mrp: 255 }] },

  // ---- எண்ணெய் & நெய் / Oils & Ghee ----
  { id: "groundnut-oil", ta: "கடலை எண்ணெய் (செக்கு)", en: "Cold-Pressed Groundnut Oil", cat: "oils", img: IMG("photo-1474979266404-7eaacbcd87c5"), bestseller: true,
    units: [{ label: "500 ml", price: 125, mrp: 145 }, { label: "1 L", price: 240, mrp: 280 }, { label: "5 L", price: 1150, mrp: 1350 }] },
  { id: "coconut-oil", ta: "தேங்காய் எண்ணெய்", en: "Coconut Oil", cat: "oils", img: IMG("photo-1526947425960-945c6e72858f"),
    units: [{ label: "500 ml", price: 118, mrp: 135 }, { label: "1 L", price: 228, mrp: 265 }] },
  { id: "gingelly-oil", ta: "நல்லெண்ணெய்", en: "Gingelly (Sesame) Oil", cat: "oils", img: IMG("photo-1509358271058-acd22cc93898"),
    units: [{ label: "500 ml", price: 165, mrp: 190 }, { label: "1 L", price: 320, mrp: 370 }] },
  { id: "ghee", ta: "பசு நெய்", en: "Pure Cow Ghee", cat: "oils", img: IMG("photo-1631452180519-c014fe946bc7"), bestseller: true,
    units: [{ label: "200 ml", price: 145, mrp: 165 }, { label: "500 ml", price: 340, mrp: 395 }] },

  // ---- மசாலா / Spices ----
  { id: "turmeric", ta: "மஞ்சள் தூள்", en: "Turmeric Powder", cat: "spices", img: IMG("photo-1615485500834-bc10199bc727"),
    units: [{ label: "100 g", price: 32, mrp: 40 }, { label: "250 g", price: 75, mrp: 90 }] },
  { id: "chilli", ta: "மிளகாய் தூள்", en: "Red Chilli Powder", cat: "spices", img: IMG("photo-1596040033229-a9821ebd058d"),
    units: [{ label: "100 g", price: 45, mrp: 55 }, { label: "250 g", price: 105, mrp: 125 }] },
  { id: "sambar-powder", ta: "சாம்பார் பொடி", en: "Sambar Powder (Homemade Style)", cat: "spices", img: IMG("photo-1532336414038-cf19250c5757"), bestseller: true,
    units: [{ label: "100 g", price: 55, mrp: 65 }, { label: "250 g", price: 128, mrp: 150 }] },
  { id: "mustard", ta: "கடுகு", en: "Mustard Seeds", cat: "spices", img: IMG("photo-1610725664285-7c57e6eeac3f"),
    units: [{ label: "100 g", price: 28, mrp: 35 }, { label: "250 g", price: 65, mrp: 80 }] },
  { id: "tamarind", ta: "புளி", en: "Tamarind", cat: "spices", img: IMG("photo-1596591606975-97ee5cef3a1e"),
    units: [{ label: "250 g", price: 48, mrp: 58 }, { label: "500 g", price: 92, mrp: 110 }] },

  // ---- சிற்றுண்டி / Snacks ----
  { id: "murukku", ta: "முறுக்கு", en: "Murukku (Traditional)", cat: "snacks", img: IMG("photo-1601050690597-df0568f70950"), bestseller: true,
    units: [{ label: "200 g", price: 60, mrp: 75 }, { label: "500 g", price: 140, mrp: 170 }] },
  { id: "biscuits", ta: "பிஸ்கட் பாக்கெட்", en: "Assorted Biscuits", cat: "snacks", img: IMG("photo-1499636136210-6f4ee915583e"),
    units: [{ label: "Pack of 6", price: 90, mrp: 120 }] },
  { id: "banana-chips", ta: "வாழைக்காய் சிப்ஸ்", en: "Banana Chips", cat: "snacks", img: IMG("photo-1566478989037-eec170784d0b"),
    units: [{ label: "200 g", price: 70, mrp: 85 }, { label: "500 g", price: 165, mrp: 200 }] },
  { id: "peanuts", ta: "வறுத்த கடலை", en: "Roasted Peanuts", cat: "snacks", img: IMG("photo-1567892737950-30c4db37cd89"),
    units: [{ label: "250 g", price: 55, mrp: 65 }, { label: "500 g", price: 105, mrp: 125 }] },

  // ---- பானங்கள் / Beverages ----
  { id: "tea", ta: "தேயிலை தூள்", en: "Tea Powder (Strong)", cat: "beverages", img: IMG("photo-1544787219-7f47ccb76574"), bestseller: true,
    units: [{ label: "250 g", price: 95, mrp: 115 }, { label: "500 g", price: 182, mrp: 220 }] },
  { id: "coffee", ta: "காபி பொடி (பில்டர்)", en: "Filter Coffee Powder", cat: "beverages", img: IMG("photo-1559056199-641a0ac8b55e"),
    units: [{ label: "200 g", price: 120, mrp: 140 }, { label: "500 g", price: 285, mrp: 330 }] },
  { id: "jaggery", ta: "வெல்லம்", en: "Jaggery", cat: "beverages", img: IMG("photo-1587049352846-4a222e784d38"),
    units: [{ label: "500 g", price: 52, mrp: 62 }, { label: "1 kg", price: 98, mrp: 118 }] },

  // ---- வீட்டு பொருட்கள் / Household ----
  { id: "detergent", ta: "சலவை பொடி", en: "Detergent Powder", cat: "household", img: IMG("photo-1610557892470-55d9e80c0bce"),
    units: [{ label: "1 kg", price: 105, mrp: 130 }, { label: "3 kg", price: 295, mrp: 360 }] },
  { id: "dishwash", ta: "பாத்திரம் கழுவும் திரவம்", en: "Dishwash Liquid", cat: "household", img: IMG("photo-1583947215259-38e31be8751f"),
    units: [{ label: "500 ml", price: 85, mrp: 105 }, { label: "1 L", price: 158, mrp: 190 }] },
  { id: "floor-cleaner", ta: "தரை சுத்தம் செய்யும் திரவம்", en: "Floor Cleaner", cat: "household", img: IMG("photo-1585421514738-01798e348b17"),
    units: [{ label: "975 ml", price: 175, mrp: 210 }] },

  // ---- தனிநபர் பராமரிப்பு / Personal Care ----
  { id: "soap", ta: "குளியல் சோப்பு", en: "Bathing Soap (Pack of 4)", cat: "personal", img: IMG("photo-1600857544200-b2f666a9a2ec"),
    units: [{ label: "4 × 100 g", price: 128, mrp: 160 }] },
  { id: "shampoo", ta: "ஷாம்பூ", en: "Shampoo", cat: "personal", img: IMG("photo-1556228720-195a672e8a03"),
    units: [{ label: "340 ml", price: 185, mrp: 230 }] },
  { id: "toothpaste", ta: "பற்பசை", en: "Toothpaste", cat: "personal", img: IMG("photo-1559591937-abc3a5d51e63"),
    units: [{ label: "150 g", price: 92, mrp: 110 }, { label: "300 g", price: 168, mrp: 200 }] },
];

/* =============================================================
   App logic — இதற்கு கீழே மாற்ற தேவையில்லை
   ============================================================= */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const inr = (n) => "₹" + n.toLocaleString("en-IN");
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  /* ---------- Contact links ---------- */
  $$(".js-call").forEach((a) => a.setAttribute("href", "tel:+" + SHOP.phone));
  $$(".js-whatsapp").forEach((a) => {
    a.setAttribute("href", "https://wa.me/" + SHOP.whatsapp + "?text=" +
      encodeURIComponent("வணக்கம் மலர் கடை! எனக்கு சில பொருட்கள் வேண்டும்."));
    a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener noreferrer");
  });
  $$(".js-maps").forEach((a) => {
    a.setAttribute("href", SHOP.mapsUrl);
    a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener noreferrer");
  });
  $$(".js-phone-text").forEach((el) => {
    el.textContent = "+91 " + SHOP.phone.slice(2, 7) + " " + SHOP.phone.slice(7);
  });

  /* ---------- State ---------- */
  let activeCat = "all", query = "", sort = "popular";
  const cart = new Map(); // key: productId|unitIndex -> qty
  try {
    JSON.parse(localStorage.getItem("malar-cart") || "[]").forEach(([k, v]) => {
      if (byId[k.split("|")[0]]) cart.set(k, v);
    });
  } catch (e) { /* fresh cart */ }
  const saveCart = () => { try { localStorage.setItem("malar-cart", JSON.stringify([...cart])); } catch (e) {} };

  /* ---------- Product card ---------- */
  function cardHTML(p) {
    const u0 = p.units[0];
    const off = u0.mrp > u0.price ? Math.round((1 - u0.price / u0.mrp) * 100) : 0;
    const opts = p.units.map((u, i) =>
      `<option value="${i}">${u.label} — ${inr(u.price)}</option>`).join("");
    return `
    <article class="pcard" data-id="${p.id}">
      <div class="pcard__img">
        <img src="${p.img}" alt="${p.ta} ${p.en}" loading="lazy"
             onerror="this.onerror=null;this.src='${FALLBACK[p.cat]}'">
        ${off ? `<span class="pcard__off">${off}% OFF</span>` : ""}
        ${p.bestseller ? `<span class="pcard__best">⭐ அதிகம் விற்பனை</span>` : ""}
      </div>
      <div class="pcard__body">
        <h3 class="pcard__ta">${p.ta}</h3>
        <p class="pcard__en">${p.en}</p>
        <div class="pcard__price">
          <strong class="js-price">${inr(u0.price)}</strong>
          ${u0.mrp > u0.price ? `<s class="js-mrp">${inr(u0.mrp)}</s>` : `<s class="js-mrp" hidden></s>`}
        </div>
        <div class="pcard__row">
          <select class="pcard__unit" aria-label="அளவு தேர்வு ${p.ta}">${opts}</select>
          <button class="btn btn--add" data-add="${p.id}">+ சேர் <span>Add</span></button>
        </div>
      </div>
    </article>`;
  }

  function renderProducts() {
    let list = PRODUCTS.filter((p) =>
      (activeCat === "all" || p.cat === activeCat) &&
      (p.ta.includes(query) || p.en.toLowerCase().includes(query.toLowerCase())));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.units[0].price - b.units[0].price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.units[0].price - a.units[0].price);
    if (sort === "popular") list = [...list].sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
    const grid = $("#productGrid");
    grid.innerHTML = list.length ? list.map(cardHTML).join("")
      : `<p class="empty">😔 "${query}" கிடைக்கவில்லை. வேறு பெயரில் தேடுங்கள்.<br><span>Product not found. Try another name.</span></p>`;
    $("#resultCount").textContent = list.length + " பொருட்கள்";
  }

  function renderBestsellers() {
    $("#bestGrid").innerHTML = PRODUCTS.filter((p) => p.bestseller).map(cardHTML).join("");
  }

  function renderChips() {
    $("#catChips").innerHTML = CATEGORIES.map((c) =>
      `<button class="chip${c.id === activeCat ? " is-active" : ""}" data-cat="${c.id}">
         <span>${c.icon}</span> ${c.ta} <small>${c.en}</small></button>`).join("");
    $("#catTiles").innerHTML = CATEGORIES.slice(1).map((c) =>
      `<button class="tile" data-cat="${c.id}"><span class="tile__icon">${c.icon}</span>
         <strong>${c.ta}</strong><small>${c.en}</small></button>`).join("");
  }

  /* ---------- Cart ---------- */
  const cartCount = () => [...cart.values()].reduce((a, b) => a + b, 0);
  function cartTotals() {
    let total = 0, mrpTotal = 0;
    cart.forEach((qty, key) => {
      const [id, ui] = key.split("|");
      const u = byId[id].units[+ui];
      total += u.price * qty; mrpTotal += (u.mrp || u.price) * qty;
    });
    const delivery = total === 0 || total >= SHOP.freeDeliveryAbove ? 0 : SHOP.deliveryFee;
    return { total, mrpTotal, savings: mrpTotal - total, delivery, grand: total + delivery };
  }

  function renderCart() {
    const box = $("#cartItems"), t = cartTotals();
    $$(".js-cart-count").forEach((el) => {
      el.textContent = cartCount();
      el.hidden = cartCount() === 0;
    });
    if (!cart.size) {
      box.innerHTML = `<div class="cart-empty">🧺<p>கூடை காலியாக உள்ளது</p><span>Your cart is empty. பொருட்களை சேர்க்கவும்.</span></div>`;
    } else {
      box.innerHTML = [...cart.entries()].map(([key, qty]) => {
        const [id, ui] = key.split("|"), p = byId[id], u = p.units[+ui];
        return `<div class="citem">
          <img src="${p.img}" alt="" onerror="this.onerror=null;this.src='${FALLBACK[p.cat]}'">
          <div class="citem__info"><strong>${p.ta}</strong><small>${p.en} • ${u.label}</small>
            <span class="citem__price">${inr(u.price * qty)} ${u.mrp > u.price ? `<s>${inr(u.mrp * qty)}</s>` : ""}</span></div>
          <div class="qty">
            <button data-dec="${key}" aria-label="குறை">−</button><span>${qty}</span>
            <button data-inc="${key}" aria-label="கூட்டு">+</button>
          </div>
          <button class="citem__rm" data-rm="${key}" aria-label="நீக்கு">🗑</button>
        </div>`;
      }).join("");
    }
    const pct = Math.min(100, Math.round((t.total / SHOP.freeDeliveryAbove) * 100));
    $("#freeBar").style.width = pct + "%";
    $("#freeMsg").innerHTML = t.total >= SHOP.freeDeliveryAbove
      ? "🎉 இலவச டெலிவரி கிடைத்தது! <span>Free delivery unlocked</span>"
      : `இன்னும் <strong>${inr(SHOP.freeDeliveryAbove - t.total)}</strong> வாங்கினால் இலவச டெலிவரி <span>(Free above ${inr(SHOP.freeDeliveryAbove)})</span>`;
    $("#cartSubtotal").textContent = inr(t.total);
    $("#cartSavings").textContent = t.savings ? "− " + inr(t.savings) : inr(0);
    $("#cartDelivery").textContent = t.delivery ? inr(t.delivery) : "இலவசம் FREE";
    $("#cartGrand").textContent = inr(t.grand);
    $("#checkoutBtn").disabled = !cart.size;
    saveCart();
  }

  function addToCart(id, unitIdx) {
    const key = id + "|" + unitIdx;
    cart.set(key, (cart.get(key) || 0) + 1);
    renderCart();
    toast(`✅ ${byId[id].ta} கூடையில் சேர்க்கப்பட்டது`);
    bumpCart();
  }

  /* ---------- Toast + cart bump ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
  }
  function bumpCart() {
    $$(".js-cart-btn").forEach((b) => { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); });
  }

  /* ---------- Drawer ---------- */
  const drawer = $("#cartDrawer"), scrim = $("#drawerScrim");
  function openCart() {
    drawer.classList.add("is-open"); scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add("is-open"));
    document.body.style.overflow = "hidden";
  }
  function closeCart() {
    drawer.classList.remove("is-open"); scrim.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => { scrim.hidden = true; }, 300);
  }
  $$(".js-cart-btn").forEach((b) => b.addEventListener("click", openCart));
  $("#cartClose").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });

  /* ---------- WhatsApp checkout ---------- */
  $("#checkoutBtn").addEventListener("click", () => {
    if (!cart.size) return;
    const name = $("#custName").value.trim(), addr = $("#custAddr").value.trim(),
          note = $("#custNote").value.trim(), t = cartTotals();
    if (!name || !addr) { toast("⚠️ பெயர் மற்றும் முகவரி போடவும் (Name & address required)"); return; }
    const lines = ["🛒 *மலர் கடை — புது ஆர்டர் / New Order*", "--------------------------"];
    cart.forEach((qty, key) => {
      const [id, ui] = key.split("|"), p = byId[id], u = p.units[+ui];
      lines.push(`• ${p.ta} (${p.en}) — ${u.label} × ${qty} = ${inr(u.price * qty)}`);
    });
    lines.push("--------------------------",
      `பொருட்கள் மொத்தம்: ${inr(t.total)}`,
      t.savings ? `சேமிப்பு (Savings): ${inr(t.savings)}` : null,
      `டெலிவரி: ${t.delivery ? inr(t.delivery) : "இலவசம் (FREE)"}`,
      `*மொத்தம் செலுத்த வேண்டியது: ${inr(t.grand)}*`, "",
      `👤 பெயர்: ${name}`, `📍 முகவரி: ${addr}`,
      note ? `📝 குறிப்பு: ${note}` : null, "", "நன்றி! 🙏");
    window.open("https://wa.me/" + SHOP.whatsapp + "?text=" +
      encodeURIComponent(lines.filter(Boolean).join("\n")), "_blank", "noopener");
  });

  /* ---------- Events: search / filter / sort / add ---------- */
  $("#searchInput").addEventListener("input", (e) => { query = e.target.value.trim(); renderProducts(); });
  $("#sortSelect").addEventListener("change", (e) => { sort = e.target.value; renderProducts(); });
  document.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (chip) {
      activeCat = chip.dataset.cat; renderChips(); renderProducts();
      if (chip.classList.contains("tile")) $("#products").scrollIntoView({ behavior: "smooth" });
      return;
    }
    const add = e.target.closest("[data-add]");
    if (add) {
      const card = add.closest(".pcard");
      addToCart(add.dataset.add, +card.querySelector(".pcard__unit").value);
      return;
    }
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rm = e.target.closest("[data-rm]");
    if (inc) { cart.set(inc.dataset.inc, cart.get(inc.dataset.inc) + 1); renderCart(); }
    if (dec) {
      const k = dec.dataset.dec, v = cart.get(k) - 1;
      v <= 0 ? cart.delete(k) : cart.set(k, v); renderCart();
    }
    if (rm) { cart.delete(rm.dataset.rm); renderCart(); }
  });
  document.addEventListener("change", (e) => {
    if (!e.target.classList.contains("pcard__unit")) return;
    const card = e.target.closest(".pcard"), p = byId[card.dataset.id], u = p.units[+e.target.value];
    card.querySelector(".js-price").textContent = inr(u.price);
    const mrp = card.querySelector(".js-mrp");
    mrp.hidden = !(u.mrp > u.price); mrp.textContent = inr(u.mrp || u.price);
  });

  /* ---------- FAQ accordion ---------- */
  $$(".faq__q").forEach((btn) => btn.addEventListener("click", () => {
    const item = btn.parentElement, open = item.classList.contains("is-open");
    $$(".faq__item").forEach((i) => { i.classList.remove("is-open"); i.querySelector(".faq__q").setAttribute("aria-expanded", "false"); });
    if (!open) { item.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
  }));

  /* ---------- Nav, reveal, misc ---------- */
  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 20), { passive: true });
  const toggle = $("#navToggle"), links = $("#navLinks"), navScrim = $("#navScrim");
  function closeMenu() {
    links.classList.remove("is-open"); navScrim.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false"); document.body.style.overflow = "";
    setTimeout(() => { navScrim.hidden = true; }, 300);
  }
  toggle.addEventListener("click", () => {
    if (links.classList.contains("is-open")) return closeMenu();
    links.classList.add("is-open"); navScrim.hidden = false;
    requestAnimationFrame(() => navScrim.classList.add("is-open"));
    toggle.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden";
  });
  navScrim.addEventListener("click", closeMenu);
  $$("#navLinks a").forEach((a) => a.addEventListener("click", closeMenu));

  if ("IntersectionObserver" in window) {
    const ro = new IntersectionObserver((es, obs) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); }
    }), { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach((el) => ro.observe(el));
  } else $$(".reveal").forEach((el) => el.classList.add("is-visible"));

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Init ---------- */
  renderChips(); renderBestsellers(); renderProducts(); renderCart();
})();

# மலர் கடை (Malar Kadai)

A real, usable Tamil grocery (kirana) shop website — product catalog, cart and WhatsApp ordering, in a warm cream / deep-green / marigold design. Static site: plain HTML/CSS/JS, no build step, deployable on Vercel or GitHub Pages.

**Live features**

- 🛍️ **28-product catalog** across 7 categories (rice & grains, oils & ghee, spices, snacks, beverages, household, personal care) with Tamil + English names, ₹ prices, MRP strikethrough + % OFF badges, and unit options (500g / 1kg / 5kg…)
- 🔍 **Search** (Tamil or English), **category filter** chips + tiles, **sort by price**, bestsellers section
- 🧺 **Cart drawer** — add/remove, quantity +/−, savings vs MRP, free-delivery progress bar (free above ₹499, else ₹30), cart saved in `localStorage`
- 💬 **WhatsApp checkout** — name/address form builds a formatted order message (items, quantities, totals, savings, delivery) and opens `wa.me`
- 📞 Call + Google Maps directions buttons, sticky mobile bottom bar (Call / WhatsApp / Cart with count)
- 🌼 Hero with owner photo, today's offers, why-us, owner story (since 2010), testimonials, FAQ accordion, timings & location with map embed
- Tamil-first UI (Catamaran + Mukta Malar fonts) with English labels, mobile-first responsive, SEO/OG meta + GroceryStore structured data

## ⚠️ Before going live — change the phone number

The phone/WhatsApp number is a **placeholder** (`919876543210`). Change it in **one place** — the `SHOP` settings block at the top of `script.js`:

```js
const SHOP = {
  phone: "919876543210",     // ← கடையின் உண்மையான எண் / real number (91 + 10 digits)
  whatsapp: "919876543210",  // ← WhatsApp எண்
  ...
};
```

Every Call, WhatsApp and order button updates automatically. Also update the real address/timings in `index.html` (Location section + map embed) if they differ.

## Editing products

All products live in the `PRODUCTS` array in `script.js` — copy one block and edit name, category, image and unit prices. Free-delivery threshold and delivery fee are in the same `SHOP` block.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

```
Malar-s-shop/
├── index.html   # Page sections (hero, offers, catalog, story, FAQ, location)
├── style.css    # Warm cream/green/marigold design system, mobile-first
├── script.js    # SHOP settings + PRODUCTS data + cart/WhatsApp logic
└── images/      # Owner/shop photos + category fallback art
```

## Author

**Arul Babu** — [GitHub](https://github.com/rmarulbabu) · [LinkedIn](https://linkedin.com/in/rmarulbabu)

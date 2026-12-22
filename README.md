# மலர் கடை (Malar Shop)

A Tamil local grocery shop website — a warm, mobile-friendly single-page site for a neighbourhood store in Tamil Nadu, with product categories, a photo gallery, WhatsApp ordering links and Google Maps directions.

## Features

- Tamil-first content with English accents (Noto Sans/Serif Tamil fonts)
- Product category cards: grocery, snacks, beverages, personal care, household, stationery
- Photo gallery with lightbox (prev/next navigation)
- Call and WhatsApp order buttons (phone number set via `data-phone` / `data-whatsapp` attributes on `<body>`)
- Embedded Google Map and directions link
- Scroll-reveal animations and sticky mobile navigation

## Tech Stack

- HTML5, CSS3, vanilla JavaScript
- Google Fonts, Google Maps embed

## Run Locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

Before going live, replace the placeholder phone/WhatsApp number in `index.html` (`data-phone` / `data-whatsapp`) with the shop's real number.

## Project Structure

```
Malar-s-shop/
├── index.html   # Single-page site
├── style.css    # Styles
├── script.js    # Nav, lightbox, reveal animations, contact links
└── images/      # Shop photos, owner illustration, category art
```

## Author

**Arul Babu** — [GitHub](https://github.com/rmarulbabu) · [LinkedIn](https://linkedin.com/in/rmarulbabu)

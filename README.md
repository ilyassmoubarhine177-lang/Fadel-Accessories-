# Luna Accessories Store

A responsive static accessories store template built with HTML, CSS and vanilla JavaScript.

## Features

- Product catalog
- Category filter
- Search
- Sort by price/name
- Cart drawer
- LocalStorage cart saving
- WhatsApp checkout message
- Email and Instagram contact links
- Privacy and terms starter pages
- Cloudflare Pages ready

## Edit your store

Open `js/products.js` and change:

```js
const STORE_CONFIG = {
  storeName: "Luna Accessories",
  currency: "MAD",
  whatsappNumber: "212600000000",
  email: "hello@example.com",
  instagramUrl: "https://www.instagram.com/yourstore"
};
```

Then replace the products in the `PRODUCTS` array with your real accessories.

## Deploy to Cloudflare Pages

This is a static website. In Cloudflare Pages, use:

- Framework preset: None / No framework
- Build command: leave empty
- Build output directory: `/` or root

## Important

This template does not process online card payments. Checkout opens WhatsApp with the cart summary so you can confirm the order manually.

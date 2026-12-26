# BEY GATE — updated front-end

## Included
- Responsive layout for mobile and desktop.
- English, French and Arabic interface with RTL support.
- Category filtering and product search.
- Save/favourite interaction.
- Affiliate disclosure and outbound retailer links.
- Impact site verification meta tag retained.
- Product catalogue separated into `products.js`.

## Important
The product catalogue is intentionally empty. Add only real offers for which BEY GATE has permission to promote and a verified tracked affiliate URL. Do not publish ordinary retailer URLs as affiliate links unless the affiliate program confirms they are tracked.

### Add a product
Edit `products.js` and add an object to `window.BEY_GATE_PRODUCTS` using the example at the top of that file. Use:
- `id`
- `category`
- `image` (HTTPS)
- `price`
- `merchant`
- `affiliateUrl` (the actual tracked affiliate URL)
- `name` and `description` with `en`, `fr`, and `ar` values

## Files
- `index.html` — page structure and Impact verification.
- `style.css` — responsive visual design.
- `app.js` — language, search, filters, saved products and retailer links.
- `products.js` — real product catalogue.

## Not included
This is a front-end update. It does not create an Impact partnership, approve an affiliate account, generate tracking links, connect a product feed, store user accounts, or provide an admin dashboard. Those require separate account/network configuration and backend services.

# The Family Bean Cafe

Website for **The Family Bean Cafe**.

**Tagline:** “Relax! We make your day.”

## Business information
- **Location:** Mbezi Beach, near Mbezi Beach Lutheran Church, Dar es Salaam
- **Phone / WhatsApp:** +255 768 957 143
- **Opening hours:** 7:00 AM – 9:00 PM, every day
- **Instagram:** @thefamilybean_cafe

## Included
- Responsive mobile-first café website
- Complete menu with prices in TZS
- Menu category filtering
- Working WhatsApp reservation flow
- Contact details and Instagram link
- SEO metadata and Restaurant structured data
- robots.txt and sitemap.xml
- Live “Open now / Closed” badge (Dar es Salaam time)
- Menu search across every category, with Veg and Kids tags
- Photo gallery and tap-to-zoom photo lightbox with “Add to Order”
- One menu to browse and order from; the pickup cart opens as a slide-out drawer
  (bottom sheet on phones), saved in the browser, with quantity badges, toasts and a Clear button
- Coffee-pour cart: every cart icon is a coffee cup that fills as the order grows;
  each add pours coffee in with a splash and steam (`coffee-pour.js` / `coffee-pour.css`)
- Phone/tablet bottom bar: Menu · Order · Call · WhatsApp
- Desktop header cart button, floating cart bar, WhatsApp chat button and back-to-top button
- Hero photos served as compressed WebP copies from `images/hero/` (the original PNGs are kept as fallback)
- Pickup and reservation times checked against opening hours
- Google Map with one-tap directions
- Carousel swipe, keyboard and pause-on-hover; scroll animations (respect reduced motion)

New features live in `enhancements.js` and `enhancements.css`; menu and cart logic is in `script.js`.

## Still to add
- Final production domain

## Deployment
This is a static website and can be deployed on Cloudflare Pages. After deployment, replace the placeholder domain in `robots.txt` and `sitemap.xml`.

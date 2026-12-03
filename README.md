# Win Bear (Pvt) Ltd. website

A static website made of separate pages. No build step: open `index.html` to view it locally, or upload the whole folder to a web host.

## Files

```
index.html  about.html  services.html  industries.html  projects.html
how-it-works.html  contact.html  privacy.html  terms.html  404.html     the pages
styles.css              all styling (colour variables at the top)
main.js                 menu, scroll reveal, smooth scrolling, hero globe, date picker, contact form
earth-map-data.js       fallback copy of the globe map (only used when a page is opened from disk)
robots.txt  sitemap.xml search engine files
favicon.png             browser tab icon (light rounded badge, 256 × 256)
apple-touch-icon.png    iPhone/iPad home-screen icon (180 × 180)
images/                 every photograph and logo
README.md
```

Each page is plain HTML. Edit the text directly in the page file. The header and footer are repeated in each page, so a change to them must be made in all pages.

## Replacing an image (no code changes)

1. Prepare the new image as **WebP** at the recommended size below.
2. Name it **exactly** like the file you want to replace (same spelling, lower case, `.webp`).
3. Put it in `images/`, overwriting the old file.
4. Refresh the page (hard refresh with Ctrl/Cmd + Shift + R if the old picture still shows).

Photos use `object-fit: cover`, so a different shape is cropped, never stretched. To move the crop, change the `object-position` value in that image’s tag. Alt text (the description for search engines and screen readers) is in each image tag, so update it when you replace a photo with a different subject.

## Image reference

| File name (in `images/`) | Where it appears | Recommended size | Notes |
|---|---|---|---|
| `hero-logistics.webp` | Home hero: still image shown only if the animated globe cannot run (reduced motion, no WebGL, slow load) | 2400 × 1350 (16:9) | Keep the left ~40% calm and dark for the text. Under 300 KB. |
| `earth-map.webp` | Home hero: world map wrapped around the spinning globe | 3072 × 1536 (2:1) | Equirectangular world map, WebP. See Hero animation below. |
| `home-intro-showroom.webp` | Home: International Procurement, Made Simpler | 1600 × 1200 (4:3) | WebP |
| `home-project-spotlight.webp` | Home: Project Spotlight | Maldives | 1600 × 1200 (4:3) | WebP |
| `about-team.webp` | About Us: More Than Just Sourcing Products | 1600 × 1200 (4:3) | WebP |
| `service-sourcing.webp` | Services: International Product Sourcing | 1600 × 1200 (4:3) | WebP |
| `service-procurement.webp` | Services: Procurement Management | 1600 × 1200 (4:3) | WebP |
| `service-supplier-coordination.webp` | Services: Supplier Identification & Coordination | 1600 × 1200 (4:3) | WebP |
| `service-import-trade.webp` | Services: Import & Trade Coordination | 1600 × 1200 (4:3) | WebP |
| `service-freight-logistics.webp` | Services: Freight & Logistics Coordination | 1600 × 1200 (4:3) | WebP |
| `service-project-procurement.webp` | Services: Project Procurement | 1600 × 1200 (4:3) | WebP |
| `industries-hospitality.webp` | Industries: Hospitality & Resorts | 1600 × 1000 (16:10) | WebP |
| `industries-construction.webp` | Industries: Construction & Property Development | 1600 × 1000 (16:10) | WebP |
| `industries-hardware.webp` | Industries: Hardware & Building Supplies | 1600 × 1000 (16:10) | WebP |
| `industries-commercial.webp` | Industries: Commercial & Corporate | 1600 × 1000 (16:10) | WebP |
| `industries-retail.webp` | Industries: Retail & Distribution | 1600 × 1000 (16:10) | WebP |
| `industries-interior.webp` | Industries: Interior Design & Furnishing | 1600 × 1000 (16:10) | WebP |
| `project-main.webp` | Projects: Resort Furniture Procurement (main image) | 1600 × 1200 (4:3) | WebP |
| `project-gallery-bedroom.webp` | Projects: gallery, first photo | 1600 × 1000 (16:10) | WebP |
| `project-gallery-bathroom.webp` | Projects: gallery, middle photo | 1600 × 1000 (16:10) | WebP |
| `project-gallery-deck.webp` | Projects: gallery, third photo | 1600 × 1000 (16:10) | WebP |
| `winbear-logo.webp` | Header and footer logo | about 1000 px wide, transparent | Keep the same proportions. |
| `express-global-logo.webp` | Home: Procurement Meets Logistics card | about 900 px wide, transparent | WebP |
| `og-card.jpg` | Link preview image for social sharing (Open Graph) | 1200 × 630 | JPG. Replace with a branded version if you like. |

`images/express-global-logomark.png` is the round EGL badge, kept for future use and not currently shown.

## Hero animation

On every visit or refresh the home page globe drops in from the top, then keeps spinning (one full turn about every 70 seconds) while the hero is on screen, so a visitor who stays sees every region. It pauses when scrolled out of view or when the tab is hidden. Visitors who prefer reduced motion, or whose browser cannot run WebGL, see the still `hero-logistics.webp` instead.

- The globe is drawn by `main.js` using the world map `images/earth-map.webp`. To change its look, replace that file with another 2:1 equirectangular world map (3072 × 1536 recommended, WebP).
- Speed, tilt and start position are the constants `SPEED`, `TILT` and `ROT0` in the `initGlobe` function of `main.js`. The drop-in length is `DROP` (milliseconds).
- Browsers block image textures when a page is opened directly from disk, so in that case `main.js` loads `earth-map-data.js` instead (a copy of the same map). On a web host this file is not used. If you replace `earth-map.webp` and test from disk, the old map will still show until the copy is regenerated. Hosted sites are not affected.

## Before going live (SEO checklist)

**Needs your final details**
1. **Domain:** every page, `robots.txt` and `sitemap.xml` use the placeholder `https://YOUR-DOMAIN.com`. Find and replace it with your live address (for example `https://www.winbear.lk`) across all files. It appears in canonical links, Open Graph tags, structured data, the sitemap and robots.txt.
2. **Contact details:** the phone number (+94 77 797 5062) and Colombo, Sri Lanka are in the footer, contact page and structured data. Still needed: a contact email and the full registered address. Add them to the footer, contact page and the JSON-LD in `index.html` (`email`, full `address`).
3. **LinkedIn / social profiles:** add the verified URLs as `"sameAs": [...]` in the `index.html` JSON-LD, and as footer links.
4. **Privacy Policy and Terms of Use:** `privacy.html` and `terms.html` are written for this business, with highlighted `[PLACEHOLDER]` markers (company legal name, registration number, registered address, contact email, effective date, governing law, retention period, form and analytics providers). Fill them in and have a lawyer review both pages before launch.
5. **Contact form:** set `FORM_ENDPOINT` at the top of `main.js`.
6. **Social preview image:** `images/og-card.jpg` is a crop of the hero image. Replace it with a branded 1200 × 630 image if you prefer.

**Already done**
- Unique title and meta description on every page, with a single `<h1>` and a clean `<h2>`/`<h3>` structure.
- Canonical link, Open Graph and Twitter card tags on every page. The 404 page is set to `noindex`.
- `Organization`, `ProfessionalService` and `WebSite` structured data on the home page, `FAQPage` data on How It Works, and breadcrumb data on inner pages.
- Semantic layout (`header`, `nav`, `main`, `section`, `footer`), a skip link, and descriptive alt text, width and height on every image.
- Real page links (`services.html` and so on) instead of `#` links, so each page can be indexed and shared.

**After launch:** submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Clean URLs

Links use `services.html` style names so the site also works when opened from your computer. Many hosts (Netlify, Vercel, Cloudflare Pages, GitHub Pages) also serve the page at `/services` automatically. If you configure your host to remove `.html` from addresses, replace `.html` in the canonical, Open Graph and sitemap URLs to match, and keep a 301 redirect from the old address.

`404.html` uses addresses starting with `/`, so it displays correctly only when placed at the root of the site, which is where hosts expect it.

## About the Claude preview link

The preview shared in chat is a single generated file with all these pages packed inside it, because Claude previews cannot load separate files. Changes to this folder do not appear in that preview. Ask Claude to regenerate it after a change.

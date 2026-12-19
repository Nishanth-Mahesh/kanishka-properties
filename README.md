# Kanishka Properties Pvt. Ltd. — Website

Plain HTML5 + CSS3 + vanilla JavaScript. No build step, no backend, no paid services.

## Run it
1. Unzip and open the `kanishka-properties` folder in VS Code.
2. Right-click `index.html` → **Open with Live Server** (or just double-click the file).

## Files
- `index.html` — all sections, SEO tags, LocalBusiness structured data
- `style.css` — colours/typography are variables at the top (`:root`)
- `script.js` — WhatsApp, Maps, form validation, menu, gallery. Contact settings are in the `CONFIG` block at the top.
- `assets/` — images and logo

## IMPORTANT: replace the placeholder images
The images in `assets/` are **generated illustrations used as placeholders**, not photographs. Before launch, replace them with real photos, keeping the same file names (or update the `src` in `index.html`):

| File | Suggested size |
|---|---|
| `assets/hero.jpg` | 1920×1080, landscape, ideally a real villa/residence photo |
| `assets/about.jpg` | 1000×1250, portrait |
| `assets/service-1.jpg` … `service-6.jpg` | 1000×750 |
| `assets/projects/p1.jpg` … `p8.jpg` | mixed portrait/landscape (gallery) |

Tips: compress JPGs to under ~300 KB each (squoosh.app is free). Free sources: Unsplash and Pexels (check each licence). Photos from Unsplash/Pexels are **design references only** — do not present them as Kanishka projects. When you have real project photos, change the section heading "Architectural Inspiration" and remove the reference note in `index.html`.

## Logo
Replace `assets/logo.png` with the official logo (PNG with transparent background, or an SVG — if SVG, change `logo.png` to `logo.svg` in the two `<img class="logo-img">` tags in `index.html`: header and footer). The placeholder mark is not an official logo. The "Kanishka Properties" wordmark beside it is HTML text; delete the `<span class="logo-text">` if your logo already includes the name.

## Things to confirm with the business
- **Services:** the six service titles are proposed categories. Confirm them (remove or rename any that are not offered) in the Services section and the form's dropdown.
- **Google Reviews button:** currently opens a Google Maps search. Replace the `href` of `#reviewsLink` in `index.html` with the direct Google Business URL.
- **Review themes:** summarised themes only, no invented quotes or names. To show real review excerpts, paste them (with the reviewer's permission/name as shown on Google) into the Reviews section.
- **Business hours** ("open until 8 PM") are not shown on the site or in structured data because only a partial listing was available.
- **Directions** use the Plus Code + address as a search query. No coordinates were invented.

## WhatsApp
Number: `917406351328` (`https://wa.me/917406351328`). Every WhatsApp button, the floating icon and the mobile bar are set from `script.js`. The contact form opens WhatsApp with the enquiry pre-filled.

## Deploying
Upload the folder to any static host (Netlify, GitHub Pages, Cloudflare Pages — all have free tiers). Before launch, add your final domain to the Open Graph tags if you want absolute image URLs for social previews.
"# kanishka-properties" 

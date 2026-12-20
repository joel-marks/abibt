# Plan

Planning has not started. Only the capture notes are here.

## Capture notes (2026-12-20)

### Site name
- `<title>` (home): "Abi Boughton-Thomas | Solution Focused coaching and supervision". Other pages: "About Me | Abi Boughton-Thomas", "Training | Abi Boughton-Thomas".
- Logo alt text and `og:site_name`: "Abi Boughton-Thomas".

### Pages
Three: `/`, `/about/`, `/training/` (docs/inventory.md). No blog or posts.

### Forms
None: no fields, labels or form plugin on any page. Contact is by LinkedIn only. Bloom (email opt-in) appears active (`et_bloom` body class) but renders nothing.

### Embeds
No video, map, booking or newsletter embed. Leaflet's CSS and JS are requested from a dead domain, with no map on any page.

Social: Monarch share sidebar (Facebook, LinkedIn, Twitter, Pinterest, Like) on About and Training; a Pinterest "Pin It" hover button on images.

### Fonts
| Family | Rendered | Requested from Google Fonts | Use |
| --- | --- | --- | --- |
| Trirong | 500 | all weights, with italics | headings |
| Raleway | 500, 600, 700, 700 italic | all weights, with italics | body, menu |
| Open Sans | none seen in the visible text probe | 400, 700 | Monarch share widgets |

Icon fonts: Divi's ETmodules (service and back-to-top icons) and Font Awesome 4.6.3 from a CDN (LinkedIn menu icon).

### Divi and plugins
- Divi 4.27.4 with a child theme ("Divi Child" 1.0.0).
- Monarch 1.4.14, Divi Breadcrumbs module 7.2, Bloom (body class only).
- The SEO Framework (sitemaps, meta), LiteSpeed Cache (response header), Jetpack and Jetpack Boost (REST namespaces).
- No analytics tag found.

### Anchors
- `#contact` (homepage "Let’s Talk" section): linked from the menu on every page and from Training.
- `#services` (homepage): present, nothing links to it.

### Header and menu
- **981px and up:** fixed. At rest it is transparent and 113px tall with a 74px logo; once scrolled it shrinks to 53px with a 35px logo on white at 97% opacity. No shadow. It never hides.
- **980px and below:** not fixed. 80px tall, scrolls away with the page. Hamburger at the right opens a dropdown panel (white at 95%, 3px grey top border) listing Home, About, Training, Contact and the LinkedIn icon; the icon changes to a close cross.
- Active item is shown by colour. Smooth scrolling is on.
- Back-to-top: Divi button at the right edge, shown after scrolling somewhere between 700px and 900px.

### Look
- Heroes on Home and Training only (background photos; Training's is lightened with a white overlay). About opens on white.
- Page background is `#721c32`, visible as the line under the dark footer bar.
- Testimonials sit on a pale gradient. Services are four columns with ringed icons.

### For planning to decide
- No footer text, so there is no copyright year to update.
- No favicon; the arrows-only logo in the media library is a candidate source.
- Whether to add a contact form (ss_homepage did).
- Whether the share widgets, Pinterest button and empty category archives are carried over.
- How the adopted decisions D7 and D14 apply: this site has no top bar, logo band or copyright line.

# Plan

Planned and built 2026-12-20. The questions in §9 are answered: all recommendations accepted, recorded as D26 to D34 in CLAUDE.md. The contact form (D26) was added afterwards (D35). Token values and contrast figures are in docs/design-tokens.md. "Reference" means ss_homepage. Decision numbers are this repo's unless marked ss_homepage.

## 1. Pages and sections

Every section is a `Section` with `Container` inside it, so those two are not repeated below.

### `/` (title "Abi Boughton-Thomas | Solution Focused coaching and supervision")

| # | Section | Ground | Built from |
|---|---|---|---|
| 1 | Photo hero: "Coaching and coach supervision for personal and professional growth" | birds photo | `Hero` |
| 2 | "Take a deep breath…", "Spacious, intentional living.", six paragraphs | white | `SectionHeading` ×2, `Prose` |
| 3 | Five testimonials: two side by side, then three at full width | warm gradient | `TestimonialGrid` ×2 (2 columns, 1 column), `TestimonialCard` |
| 4 | `#services`: four titled lists with ringed marks | white | `FeatureItem` ×4 in a 1/2/4-column grid, `ArrowCircle` |
| 5 | `#contact`: "Let’s Talk" and round portrait; text | light grey | `Row`, `Col`, `SectionHeading`, `Image`, `Prose` (and `ContactForm`, question 1; the button went, D37) |

### `/about/` (title "About Me | Abi Boughton-Thomas")

| # | Section | Ground | Built from |
|---|---|---|---|
| 1 | "About Me"; left: two paragraphs, two badges, "Qualifications" list; right: tall portrait | white | `TextImageSection` with `Prose`, `LogoRow`, `SectionHeading` in its slot |

Below 981px the portrait comes last, as on the live site. The gap in the middle of the live qualifications list is a stray line break and non-breaking space at the end of "Certificate & Cert HE Integrative Counselling"; it is dropped (D2).

### `/training/` (title "Training | Abi Boughton-Thomas")

| # | Section | Ground | Built from |
|---|---|---|---|
| 1 | Photo hero: "Training" | mountains photo, 51% white wash | `Hero` |
| 2 | "Bespoke training", list, link to `/#contact` | white | `SectionHeading`, `Prose`, narrow container |

## 2. Components

Compared with all 33 components and layouts in ss_homepage: **8 REUSE, 14 ADAPT, 11 not needed.** One is **NEW**. ss_refindyourway's `Hero` and `IconFeatureRow` were also checked; neither fits (a two-column text and picture block, and image icons above centred labels).

As in the reference, rewriting comments that cite decision numbers does not count as a change.

### REUSE

| Component | Note |
|---|---|
| `Container`, `Row`, `Col` | Widths and gutter come from tokens |
| `Prose` | Always at `size="body"`. Underlines links, which the live site does not (client-signoff) |
| `TestimonialGrid` | Called twice on the homepage |
| `BackToTop` | Moves focus to `header a`, so the new header must use a real `<header>` |
| `ContactForm`, `FormField` | Only if question 1 is a yes. `osf.css` comes with them |

### ADAPT

| Component | Changes |
|---|---|
| `StickyHeader` | `bar` slot and hide-on-scroll code removed (no top bar). Fixed instead of sticky, so it lies over the hero and can shrink without moving the page. Keeps `is-scrolled` and publishing `--nav-h` |
| `SiteHeader` | Logo left, nav right, in one row. Logo shrinks once scrolled |
| `PrimaryNav` | Body font, 15px/600, not uppercase. Idle and active colours. LinkedIn item (question 9) |
| `MobileNav` | Contact details list removed. Panel gets the live 3px top border and lists Home, About, Training and LinkedIn |
| `SiteFooter` | Becomes a 20px dark bar. Optional copyright line (question 2) |
| `BaseLayout` | This site's logo, fonts and metadata. No top bar or masthead. Maroon canvas below the footer |
| `Section` | Grounds become white, sunken and warm gradient |
| `SectionHeading` | One face. Sizes 3xl, 2xl, xl, base-lg. Left-aligned by default. `on-accent` colour kept for the hero |
| `Button` | Outlined maroon, 3px corners, 20px/500 text, pale fill on hover. Divi's sliding arrow on hover is dropped |
| `TextImageSection` | Heading in this site's style. Image shadow |
| `LogoRow` | Two badges, left-aligned, side by side from 768px |
| `TestimonialCard` | New variant `portrait`: round 90px photo left of the quote, above it on phones; name in bold, linked. Quotes can have line breaks. The four existing variants are removed |
| `FeatureItem` | 46px mark, 15px gap, title size |
| `ArrowCircle` | New outlined tone (maroon ring and arrow on white) and 46px size (question 10) |

### NEW

| Component | Purpose |
|---|---|
| `Hero` | Full-width photo behind the header, title at the bottom left. Props: image, title, height (`lg` for home), treatment (`scrim`, `wash`). The photo is an `<Image>` with empty alt, not a CSS background, so it is resized and loaded early. A 51% white layer gives the same result as Divi's "lighten" blend |

### Not needed

`Masthead`, `TopContactBar`, `ServiceCard`, `Panel`, `OffsetPanel`, `QuoteMark`, `PostTeaser`, `PostTeaserList`, `PostNav`, `RelatedPosts`, `PostLayout`.

### Supporting files

- Copied: `global.css`, `tsconfig.json` (already here). Copied with this site's values: `tokens.css`, `astro.config.mjs`, `data/site.ts`, `data/images.ts`, `scripts/make-favicon.mjs`, `scripts/verify-arrows.mjs`.
- Not copied: `content.config.ts`, `lib/posts.ts`, `lib/markdown-fixes.mjs`. There are no posts and no Markdown (D23), so `@astrojs/markdown-satteri` can leave `package.json` when the site is scaffolded.

## 3. Icons

The live icons come from two icon fonts. Without an icon library or drawn SVG:

| Live icon | Where | Replacement |
|---|---|---|
| Four-way arrows, key, heart, ticked box in maroon rings | Services | Same ring, with the CSS-drawn arrow pointing right inside. Arrows are already Abi's logo motif. One mark for all four (question 10) |
| LinkedIn square | Nav | The letters "in" in a small rounded square, made with CSS and hidden from assistive tech, with "LinkedIn" as the link's accessible name (question 9) |
| Chevron | Back to top | `ArrowCircle`, up (D13) |
| Hamburger and cross | Mobile nav | CSS bars, as in the reference |

## 4. Header

What the capture found: **no top bar, no logo band and no footer text.** The header is one row, logo left and nav right. On desktop it is fixed, transparent over the page at 113px, and shrinks to 53px on near-white once scrolled. Below 981px it scrolls away and opens a dropdown panel from a hamburger.

The plan:

- **981px and up:** as live.
- **980px and below:** stays on screen too, 80px at rest and 60px on near-white once scrolled. This is a change from the live site and follows D7.
- The header is `position: fixed` and out of the page flow, so shrinking it moves nothing. `Hero` sits under it; on About, the first section adds `--size-header` to its top padding.

| Decision | How it is met |
|---|---|
| D7 | The nav is always on screen. The contact-bar half does not apply: there is no bar to hide or reveal. The shrink is instant under `prefers-reduced-motion` |
| D8 | 2px underline, maroon, `aria-current="page"` on Home, About or Training. "Contact" is an anchor, not a page, so it is never marked (D17). The live homepage marks both Home and Contact |
| D9 | Changed: no shadow at rest, because the header is transparent over a photo and a shadow would draw a line across it. `--shadow-nav-scrolled` once scrolled |
| D10 | `--nav-h` is the height of the *scrolled* header, because that is the one an anchor lands under. The no-JS fallback is the same token. Applies to `#contact`, `#services` and `#main` |
| D13 | Replaces Divi's grey tab at the right edge. With an empty footer there is nothing to cover, so no height is reserved; if question 2 adds a copyright line, the footer reserves it below 981px |
| ss_homepage D36 | Adopted as D16: below 981px "Contact" stays visible left of the hamburger and is left out of the panel. At 320px the logo, "Contact" and the hamburger only just fit in the 256px row; check this first |

## 5. URL map

| Live URL | New site | File |
|---|---|---|
| `/` | same | `src/pages/index.astro` |
| `/#services` | same | `id` on the services section |
| `/#contact` | same | `id` on the "Let’s Talk" section |
| `/about/` | same | `src/pages/about.astro` |
| `/training/` | same | `src/pages/training.astro` |
| `/category/coaching/`, `/services/`, `/thriving/`, `/uncategorized/` | 404 | Not rebuilt: empty, noindex, linked from nowhere |
| `/feed/`, attachment pages, `/wp-content/…` | 404 | Not rebuilt |
| `https://www.…` | 301 to the apex | GitHub Pages does this itself from `public/CNAME` plus the `www` DNS record. Already seen working over http |

- `trailingSlash: 'always'` and `build.format: 'directory'`, as in the reference. No `base`.
- Internal links become root-relative. "Contact" goes to `/#contact` everywhere; the live menu uses `http://abiboughtonthomas.com#contact` (ISSUES.md #4), which is the same place.
- Titles, canonical, `og:` and `twitter:` tags carry over. There are no meta descriptions to copy, and none are invented.

### Headings

One `<h1>` per page (D18). "Let’s Talk" becomes an `<h2>`, as do the four service titles and "Bespoke training", which are `<h4>`s now. They keep their look.

### Text check

`npm run verify-text` needs these in `EXPECTED`, and nothing else: added "Skip to content"; removed "Select Page", the four service icon characters, and, if question 4 is a yes, the share widget's text ("Pin It on Pinterest", "Share This", "Facebook", "LinkedIn", "Twitter", "Pinterest", "Like"). Approved answers may add form labels or a copyright line.

## 6. Adopted decisions D1 to D14

| | Status | Why |
|---|---|---|
| D1 Type scale | Applies | The live site has one size for all widths, so the ramps are gentle. Headings also get a line height of 1.2 instead of 1 |
| D2 Clean Markdown | With a change | No Markdown on this site. The second half applies: empty paragraphs and stray trailing line breaks are dropped |
| D3 Alt text | Applies | docs/alt-text-review.md |
| D4 Small-text contrast | Applies | One colour fails at rest: the orange link. No grounds need darkening |
| D5 Site name | Applies | Already consistent on the live site |
| D6 Favicon | Applies | Source: question 3 |
| D7 Sticky nav with contact bar | With a change | Sticky nav: yes, at every width. Contact bar: dropped, there is none (§4) |
| D8 Active nav item | Applies | Pages only, not the Contact anchor |
| D9 Nav shadow | With a change | Only once scrolled |
| D10 Anchor offsets | Applies | Measured from the scrolled header |
| D11 Section spacing | With a change | No hero-only token for ordinary sections. The two photo heroes keep their own heights, because the photo is the design |
| D12 Card padding | Dormant | This site has no outlined cards |
| D13 Back to top | Applies | The footer reserve depends on question 2 |
| D14 Copyright year | Dormant | There is no copyright line. Applies as written if question 2 adds one |

## 7. Risks

- **The domain already points at GitHub Pages** (found 2026-12-20). Visitors get a 404 until pages are deployed, and every merge to `main` is public at once. The WordPress site still answers on its old server, 96.127.186.146. See question 0.
- **HTTPS is not ready.** GitHub is serving its own `*.github.io` certificate for the domain, so https visitors get a warning.
- **Old server.** Anything else wanted from WordPress should be fetched before that hosting is closed.
- **Contrast with little to spare:** idle nav on the home hero (4.52) and body text at the pink end of the gradient (4.65). Re-measure on the built site.

## 8. Build order

1. Scaffold: config, tokens, fonts, `BaseLayout`.
2. Header, mobile nav, footer, back to top. Check 320px and `#contact` from another page.
3. Training (smallest page, proves `Hero`), then About, then Home.
4. Favicon, metadata, alt text.
5. `npm run build`, `verify-text`, `verify-arrows`, screenshots at 390, 768 and 1440 against `reference/`, contrast check.
6. Finish docs/client-signoff.md.

Keep steps 1 to 4 on one branch and merge once, so a half-built site is never public.

## 9. Questions for Joel

**0. The domain is live on GitHub Pages with no site behind it. Is that intended?**
Recommended: point DNS back at the old server until the build is merged. The WordPress site still works there, so this restores Abi's site (allow for the 4-hour DNS cache). If you would rather leave it, the build becomes urgent.

**1. Add a contact form?**
Recommended: yes, in "Let’s Talk", under the "LinkedIn contact" button (since removed, D37). LinkedIn is the only way to reach Abi now, which shuts out anyone without an account. Reuse the OpenSendForm form with the reference's labels ("Name", "Email Address", "Message", "Submit") and no new heading. It needs a form key from you, Abi's approval of the new wording, and ideally a privacy notice.

**2. What goes in the empty footer?**
Recommended: keep the dark bar and add one line, "© [year] Abi Boughton-Thomas", with the year automatic (D14). It is new visible text, so it needs approval. Your "web services Joel Marks" credit could follow it, as on ss_homepage. Without approval, the bar stays empty as it is now.

**3. Which part of the logo becomes the favicon?**
Recommended: the two feathers, cropped square from `Abi-logo-arrows_only-512px.gif`. The whole arrows are four times as wide as they are tall, so they would be a thin line at 16px. The feathers are colourful and recognisable.

**4. Drop the share sidebar, the "Pin It" button and the Leaflet request?**
Recommended: yes, all three. The bar covers body text on phones, some of its links only work with JavaScript, and Leaflet loads from a dead address for a map that does not exist. Recorded in docs/client-signoff.md #1 and #2.

**5. Testimonial links that go to the wrong site (ISSUES.md #1 to #3)?**
Recommended: keep them exactly as they are and ask Abi for the right addresses (client-signoff #14). Only Abi can say what they should be, or whether those people want a link.

**6. Alt text for images that have none?**
Recommended: accept the proposals in docs/alt-text-review.md for the build and let Abi correct them at sign-off. The two generic avatars and the two background photos stay empty on purpose.

**7. Do ss_homepage's D33 (heading face) and D34 (reading measure) apply?**
D33, recommended: no. It fixed two competing heading fonts; here every heading is already Trirong.
D34, recommended: yes, adapted. There is no blog, but the homepage introduction and the three full-width testimonials run up to 1080px wide, far longer than is comfortable. Limit their text to 68ch, kept left-aligned so it still lines up with the headings. This is a visible difference on desktop only.

**8. Do the hero titles need help with contrast?**
Recommended: yes; both fail even the large-text minimum of 3:1. Home (as low as 1.97): a soft dark gradient, 25% black, behind the title only, fading out above it so the birds and the menu are untouched. Training (as low as 1.37): an overlay would need 35% black and would spoil the pale photo, so make the title dark (`#333333`) without the shadow instead. If you want both titles white, accept the darker Training photo.

**9. How should the LinkedIn menu icon look without an icon font?**
Recommended: the letters "in" in a small rounded square, as in §3. It looks like the live icon and adds no new visible wording. The alternative is the word "LinkedIn", which is clearer but is new text.

**10. One mark for all four service lists?**
Recommended: yes, the arrow in a maroon ring. Text symbols for the key, heart and ticked box are possible, but they look different on each device and some turn into emoji.

## Appendix: capture notes (2026-12-20)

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

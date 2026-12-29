# Design tokens

Written 2026-12-20 from `reference/css/`, `reference/html/` and computed styles measured at 320, 390, 768, 980, 981 and 1440px (method at the end). Where CSS and computed style disagree, the computed value wins.

Names follow ss_homepage's `src/styles/tokens.css` wherever the role is the same, so copied components keep working. Literal values live here and later in `src/styles/tokens.css`, nowhere else.

## 1. Colour

| Live value | Role on the live site | Token |
|---|---|---|
| `#ffffff` | Page sections | `--color-bg`, `--color-surface` |
| `#666666` | All body text, lists, testimonials | `--color-fg` |
| `#333333` | Headings | `--color-heading` |
| `#721c32` | Brand maroon: active nav, service icon rings, page ground below the footer | `--color-accent`, `--color-canvas` |
| `#721c32` at 78% | Outlined button text and border (the form's "Submit") | `--color-accent-soft`, flattened to `#8e4b5c` (its colour on the grey section) |
| `#edb059` | Text link on Training | `--color-link`, darkened: see §2 |
| black at 60% | Idle nav text | `--color-nav` |
| `#f2f2f2` | "Let’s Talk" section | `--color-surface-sunken` |
| `linear-gradient(324deg, #ffe0e0 0%, #fff8dd 100%)` | Testimonials | `--gradient-warm` |
| `#222222` under black at 32% | Footer bar, 20px tall | `--color-footer`, flattened to `#171717` |
| white at 97% | Header once scrolled | `--color-header-scrolled` |
| white at 95%, 3px `#666666` top border | Mobile menu panel | `--color-header-mobile`, `--color-fg` |
| white at 51% | Training hero wash | `--color-hero-wash` |

Not carried over: the share bar's network colours and Divi's grey back-to-top button.

## 2. Contrast (D4)

Small text needs 4.5:1. Large text (24px and up, or bold from 18.66px) needs 3:1.

| Pair | Ratio | Result |
|---|---|---|
| Body `#666666` on white / on `#f2f2f2` | 5.74 / 5.13 | Pass |
| Body on the gradient, cream end / pink end | 5.39 / 4.65 | Pass, with little to spare at the pink end |
| Heading `#333333` on white | 12.63 | Pass |
| Maroon on white | 10.89 | Pass |
| Button text on `#f2f2f2` | 5.67 | Pass |
| Idle nav on white | 5.74 | Pass |
| Idle nav on the home hero, worst pixel | 4.52 at 1440, 4.76 at 390 | Pass, only just: do not lighten |
| Idle nav on the Training hero, worst pixel | 4.83 at 1440, 5.35 at 390 | Pass |
| Active nav on either hero, worst pixel | 5.57 or better | Pass |
| **Link `#edb059` on white** | **1.92** | **Fail.** Propose `#a36712`, same hue and saturation: 4.66 |
| **Nav hover (70% opacity)** | below idle | **Fail on the heroes.** Use maroon on hover instead |

The link is the only failing small-text colour at rest. The darker link passes on white only (4.16 on `#f2f2f2`); the one link there (D36) uses `--color-link-on-sunken`, `#995f0f`, same hue: 4.69.

### Measured on the built site, 2026-12-20

Worst pixel behind the text, at 320, 390, 768, 981 and 1440px where it varies. Everything passes.

| Pair | Ratio | Needs |
|---|---|---|
| Home title on photo and scrim | 3.35 (320) to 3.69 | 3 |
| Training title on photo and wash | 3.31 (390) to 7.46 | 3 |
| Idle nav on the home / Training hero | 4.73 / 4.88 | 4.5 |
| Active nav on the home / Training hero | 6.13 / 8.28 | 4.5 |
| Nav hover on the home hero | 6.18 | 4.5 |
| Testimonial text / names on the gradient | 4.79 / 4.67 | 4.5 |
| Link on white | 4.66 | 4.5 |
| Contact text / button / button hover on grey | 5.13 / 5.67 / 5.14 | 4.5 |
| Copyright line | 11.74 | 4.5 |

### Hero headings (large text, 3:1), before any treatment

White text, ignoring the live text shadow, which WCAG does not count:

| Hero | Worst pixel behind the text | Result |
|---|---|---|
| Home | 1.97 at 320, 2.24 at 390, 2.28 at 981, 2.31 at 1440 | **Fail** |
| Training | 1.47 at 390, 1.37 at 1440 | **Fail** |

| Treatment, worst pixel | Home | Training |
|---|---|---|
| 20% black behind the white text | 3.06 (320) to 3.63 | 2.16 to 2.33, fails |
| 30% black | 3.89 (320) to 4.61 | 2.82 to 3.00, fails |
| 35% black | not needed | 3.22 to 3.44 |
| `#333333` text, no overlay | fails where it crosses a bird | 3.36 (390), 7.26 (1440) |

Recommendation in docs/plan.md, question 8.

## 3. Typography

| Live family | Token | Used for | Files to fetch |
|---|---|---|---|
| Trirong | `--font-heading` | All headings, including the service titles | 500 |
| Raleway | `--font-body` | Everything else | 500, 600, 700, and 700 italic ("choice", home) |

Body text is weight 500. The nav is 600. Testimonial names are 700. Subsets latin and latin-ext. Open Sans (share widget only), ETmodules and Font Awesome are dropped.

The live sizes are the same at every width, and headings have a line height of 1, so wrapped headings are tight. The fluid scale (390px to 1350px) ends at the live desktop size:

| Token | Live, all widths | Proposed | Line height, live → proposed | Role |
|---|---|---|---|---|
| `--text-3xl` | 31px | 28 to 31px | 1 → 1.2 | Hero titles, "About Me", "Let’s Talk" |
| `--text-2xl` | 26px | 24 to 26px | 1 → 1.2 | "Take a deep breath…", "Qualifications" |
| `--text-xl` | 22px | 20 to 22px | 1 → 1.2 | "Spacious, intentional living." |
| `--text-base-lg` | 18px | 18px | 1 → 1.2 | Service titles, "Bespoke training" |
| `--text-body` | 16px | 16px | 1.7 | Body; lists (1.63 live) use it too |
| `--leading-quote` | 16px / 24px | n/a | 1.5 | Testimonials |
| `--text-nav` | 15px desktop, 14px mobile panel | 15px | 1 | Nav |
| `--text-button` | 20px / 34px | 20px | 1.7 | Button ("Submit") |

28px is the floor for hero titles so they stay "large text" for contrast.

Hero titles have the shadow `0.08em 0.08em 0.08em` black at 64%: `--shadow-hero-text`.

## 4. Spacing, widths, breakpoints

| Live | Token | Notes |
|---|---|---|
| Section plus row padding: 81 to 90px on desktop, about 80px below 981px (Services: 59px) | `--space-section: 81px`, `--space-section-sm: 80px` | One rhythm (D11) |
| 5.5% column gap | `--space-col-x` | Same as reference |
| About 30px between modules | `--space-module` | Same |
| 16px after paragraphs | `Prose` (1em) | Same |
| 90px portrait, then 30px | `--size-portrait`, `--space-module` | |
| 46px icon ring, 15px gap, 2px border | Dropped | Replaced by the service cards (D40): `--size-card-icon: 36px`, `--size-card-border: 1px`, `--space-card` |
| 22px after each nav item | `--space-nav-x: 26px` | The visible gap: 22px plus the space between items |
| Content is 80% of the window, at most 1080px | `--space-page-x: min(10vw, 135px)`, `--width-wide: 1350px` | Width includes the gutter: 1350 − 2 × 135 = 1080. Matches the live margins at every width measured |
| Training copy: 849px column | `--width-prose: 1119px` | 849 + 2 × 135. The extra inset on phones is dropped |
| Hero top padding: 252px home, 170px Training; 25px below the title | `--space-hero-lg`, `--space-hero`, `--space-hero-b` | Same at every width. Includes the header, which overlays the photo |

Breakpoints are the Divi set used by the reference: 480, 768, **981** (nav swap and column stacking) and 1350px. The services go 1 → 2 (981) columns (D40).

## 5. Header geometry

| | 981px and up | 980px and below |
|---|---|---|
| Height at rest / scrolled | 113 / 53px | 80px, does not change |
| Logo at rest / scrolled | 248 × 74 / 35px tall | 144 × 43 |
| Ground at rest / scrolled | transparent / white 97% | transparent |
| Position | fixed | scrolls away |

Tokens: `--size-header: 113px` (80px below 981px), `--size-header-compact: 53px` (60px below 981px, so the 44px tap targets fit), `--size-logo-h`, `--size-logo-h-compact`.

## 6. Radii and shadows

| Live | Token |
|---|---|
| 3px button | `--radius-sm` |
| Rounded portrait photo (About) | `--radius` (10px) |
| Round portraits and icon rings | `--radius-pill` |
| Soft drop shadow under the About portrait | `--shadow-soft`: `0 12px 18px -6px rgb(0 0 0 / 0.3)`, as the reference |
| No header shadow | `--shadow-nav: none`; `--shadow-nav-scrolled` as the reference (D9, plan §4) |
| n/a | `--shadow-float` as the reference (back to top) |

## 7. Proposed `src/styles/tokens.css`

As planned. `src/styles/tokens.css` is now the source of truth; it adds a few tokens (footer text, button hover, hero fade, testimonial gap, menu mark).

Resets, breakpoints, reduced-motion block, arrow and burger tokens are copied from the reference. Values that depend on an open question are marked.

```css
@theme {
  --font-heading: var(--font-heading-face), ui-serif, Georgia, serif;
  --font-body: var(--font-body-face), ui-sans-serif, system-ui, sans-serif;
  --default-font-family: var(--font-body);

  --text-3xl: clamp(28px, 1.6738rem + 0.3125vw, 31px);
  --text-3xl--line-height: 1.2;
  --text-2xl: clamp(24px, 1.4492rem + 0.2083vw, 26px);
  --text-2xl--line-height: 1.2;
  --text-xl: clamp(20px, 1.1992rem + 0.2083vw, 22px);
  --text-xl--line-height: 1.2;
  --text-base-lg: 18px;
  --text-base-lg--line-height: 1.2;
  --text-body: 16px;
  --text-body--line-height: 1.7;
  --leading-quote: 1.5;
  --text-nav: 15px;
  --text-nav--line-height: 1;
  --text-button: 20px;
  --text-button--line-height: 1.7;

  --color-canvas: #721c32;
  --color-bg: #ffffff;
  --color-fg: #666666;
  --color-heading: #333333;
  --color-accent: #721c32;
  --color-accent-strong: #591627;      /* hover on the back-to-top button */
  --color-accent-soft: #8e4b5c;
  --color-on-accent: #ffffff;
  --color-link: #a36712;
  --color-link-on-sunken: #995f0f;
  --color-nav: rgb(0 0 0 / 0.6);
  --color-fg-mobile-nav: #666666;
  --color-surface: #ffffff;
  --color-surface-sunken: #f2f2f2;
  --color-header-scrolled: rgb(255 255 255 / 0.97);
  --color-header-mobile: rgb(255 255 255 / 0.95);
  --color-hero-wash: rgb(255 255 255 / 0.51);
  --color-hero-scrim: rgb(0 0 0 / 0.25); /* question 8 */
  --color-footer: #171717;
  --gradient-warm: linear-gradient(324deg, #ffe0e0 0%, #fff8dd 100%);

  --spacing: 4px;
  --space-section: 81px;
  --space-section-sm: 80px;
  --space-module: 30px;
  --space-title-gap: 30px;
  --space-col-x: 5.5%;
  --space-page-x: min(10vw, 135px);
  --space-nav-x: 26px;
  --space-nav-underline-offset: 8px;
  --space-marker-gap: 15px;
  --space-float: 20px;
  --space-hero-lg: 252px;
  --space-hero: 170px;
  --space-hero-b: 25px;

  --width-wide: 1350px;
  --width-default: 1350px;
  --width-prose: 1119px;
  --measure-reading: 68ch;             /* question 7 */
  --size-header: 80px;                 /* 113px from 981px */
  --size-header-compact: 60px;         /* 53px from 981px */
  --size-logo-h: 43px;                 /* 74px from 981px */
  --size-logo-h-compact: 35px;
  --size-portrait: 90px;
  --size-marker: 46px;
  --size-marker-border: 2px;
  --size-nav-underline: 2px;
  --size-float: 48px;
  --size-tap: 44px;

  --radius-sm: 3px;
  --radius: 10px;
  --radius-pill: 100px;
  --shadow-soft: 0 12px 18px -6px rgb(0 0 0 / 0.3);
  --shadow-nav: none;
  --shadow-nav-scrolled: 0 1px 2px rgb(0 0 0 / 0.06), 0 12px 28px -12px rgb(0 0 0 / 0.20);
  --shadow-float: 0 4px 10px -2px rgb(0 0 0 / 0.14), 0 14px 30px -12px rgb(0 0 0 / 0.28);
  --shadow-hero-text: 0.08em 0.08em 0.08em rgb(0 0 0 / 0.64);
}

:root {
  --nav-h: var(--size-header-compact); /* no-JS fallback; measured at runtime */
  --anchor-offset: calc(var(--nav-h) + 10vh);
}
```

The contact form's tokens (CLAUDE.md D35): `--color-field` `#ffffff`, `--color-field-fg` `#333333` and `--color-placeholder` `#757575` (D46), `--color-border` `#8e4b5c`, `--color-error` `#b3261e`, `--size-field-border` 1px, `--space-field` 16px.

## How these were measured

A read-only Playwright pass over the three pages on the original WordPress server (the domain had already moved to GitHub Pages; docs/plan.md §7). Hero and nav contrast was computed pixel by pixel from screenshots of the area behind the text, with the text hidden. The scripts ran from a temporary folder and are not committed.

The capture screenshots show the service icons very pale because they were taken mid-animation. The real rings and icons are maroon.

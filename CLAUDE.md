# abibt: project rules

## Context
- Rebuild of https://abiboughtonthomas.com/ (WordPress, Divi; Abi Boughton-Thomas's coaching and supervision site) as an Astro static site.
- https://github.com/joel-marks/ss_homepage (public, finished) is the **reference implementation** for stack, rules, tooling and decisions. The earlier one is https://github.com/joel-marks/ss_refindyourway. Reuse their components, chrome, token structure and tooling wherever this site's design fits, rather than reinventing them. Which pieces are reused is decided in planning, not before.
- All content is the client's copyright. Reproduce it exactly.

## Locked stack (do not deviate without asking Joel)
- Astro, latest stable, static output only.
- Tailwind CSS, latest stable, CSS-first config. Default colour palette removed; only semantic tokens (bg, surface, fg, muted, accent, border, etc.) and font tokens defined as CSS variables. No raw hex values in components.
- Google Fonts fetched at build time and served locally (Astro's built-in fonts feature if stable, else Fontsource). No runtime calls to Google.
- Icons: only Phosphor SVG files copied into `src/assets/icons/` (D39, docs/icons.md). Ask before adding any other icon library. Never hand-draw SVG icons.
- Blog posts in an Astro content collection (Markdown). Pages as .astro files built from reusable section components.
- Markdown: GFM stays on. Problems in the content are fixed with narrowly scoped plugins (as `src/lib/markdown-fixes.mjs` does in the reference), never by turning GFM off.
- No JS framework. Any interactivity is a small vanilla custom element.
- npm. No new runtime dependencies without asking. Dev-only tooling for capture and verification (Playwright, an HTML parser) is allowed.
- Hosting: GitHub Pages via GitHub Actions (the official Astro deploy workflow, `withastro/action`, as in `.github/workflows/deploy.yml`), custom domain abiboughtonthomas.com (`public/CNAME`), no base path. Do not change repo Pages settings or DNS; Joel does that.
- Forms: decided in planning.

## Rules
1. Text must be identical to the live site: wording, punctuation, capitalisation, curly quotes, dashes, line breaks. Extract it verbatim from the rendered HTML. Never correct or paraphrase. The only permitted change is updating the footer copyright year to the current year.
2. Typos, grammar issues, broken links and odd behaviour are logged in ISSUES.md, not fixed.
3. Keep every existing URL slug and in-page anchor.
4. Match the look and feel as closely as possible with Tailwind. Mobile first and fully responsive.
5. Images use the original full-size files from wp-content/uploads, stored in src/assets/images/ with their original filenames.
6. read https://opensendform.com/osf-integration.md before touching the form

## Decisions

The matching ss_homepage decision number is in square brackets. Where a decision is a scoped exception to a rule above, it says so.

### Adopted from ss_homepage

- **D1. Type scale** [D1]. One consistent fluid scale using `clamp()`, derived from the live desktop sizes. Nothing overflows at 390px. No heading smaller than body text. Replaces Divi's inconsistent mobile overrides.
- **D2. Clean Markdown** [D2] *(scoped exception to rule 1)*. Content is clean Markdown, not raw HTML. Every word, punctuation mark and quote stays identical. Blank paragraphs and Gutenberg/Divi migration debris are dropped.
- **D3. Alt text** [D3] *(scoped exception to rule 1)*. Write alt text for every meaningful image; decorative images get empty alt. All proposed alt text goes in `docs/alt-text-review.md` (file, page, proposed alt) for client sign-off.
- **D4. Small-text contrast** [D4]. Small text must pass WCAG AA (4.5:1). Where a brand colour fails, keep the original for surfaces, borders and large headings, and use a darker same-hue token for small text. Called out in the build report and ISSUES.md because the client may want it reverted.
- **D5. Site name in metadata** [D5]. Visible text stays verbatim, including inconsistent names. Metadata (title suffix, `og:site_name`, schema) uses "Abi Boughton-Thomas".
- **D6. Favicon** [D6]. The live site has none. Derive one from the logo, with apple-touch-icon and manifest sizes, and log it in ISSUES.md for client review.
- **D7. Sticky nav with revealing contact bar** [D7]. Primary nav sticky; a top bar hides by transform on scroll down and returns on scroll up, near the top, or on focus. No layout shift; stays in the tab order; instant under `prefers-reduced-motion`. This site has no top bar, so planning settles what applies.
- **D8. Active nav item** [D8]. Current page's nav item underlined from tokens (`--size-nav-underline` at 2px, `--space-nav-underline-offset`, the active nav colour) with `aria-current="page"`.
- **D9. Nav shadow** [D9]. `--shadow-nav` at rest, `--shadow-nav-scrolled` once scrolled.
- **D10. Anchor offsets** [D10]. Every anchor target gets `scroll-margin-top: var(--anchor-offset)` = `calc(var(--nav-h) + 10vh)`, with `--nav-h` measured at runtime. The live anchors are `#contact` and `#services` on the homepage; keep both.
- **D11. Section spacing** [D11]. The opening section of a page uses the standard section padding; no hero-only spacing token.
- **D12. Card padding** [D12]. Outlined cards have real padding inside the border rather than text touching it.
- **D13. Back to top** [D13]. Pill button, fixed bottom-right, appears after about one viewport of scroll. Vanilla custom element; the arrow is the reference's shared CSS-drawn `ArrowCircle` (its D35), `aria-hidden`, with the name on `aria-label`; smooth scroll, instant under reduced motion; focus moves to the logo link; hidden from the tab order while away; the footer reserves its height on small screens.
- **D14. Copyright year** [D14]. Derived at build time, so it is always the current year. The live site shows no copyright line.

### Specific to this site

Decided in planning, 2026-12-20. D26 to D34 are Joel's answers to the questions in docs/plan.md §9, recorded during the build the same day.

- **D15. Fixed header** (applies D7, D9, D10). One row, logo left and nav right, `position: fixed` at every width, transparent at rest and near-white once scrolled. It shrinks on scroll without moving the page. There is no top bar, so the revealing-bar half of D7 is dropped. No shadow at rest, `--shadow-nav-scrolled` once scrolled. `--nav-h` is the height of the scrolled header.
- **D16. Mobile header** [D36]. Below 981px the hamburger sits at the right-hand edge, and "Contact" is always visible just left of it and left out of the panel. Tap targets are at least 44px. The header stays on screen, unlike the live site.
- **D17. Active item is pages only** (applies D8) [D23]. "Contact" links to an anchor and is never marked as current. No scroll-spy.
- **D18. One `<h1>` per page** [D18]. "Let’s Talk", the four service titles and "Bespoke training" become `<h2>`, styled to look as they do now. Structural only; no text changes.
- **D19. Link colour** (applies D4). The orange link `#edb059` (1.92:1) becomes the same-hue `--color-link` in docs/design-tokens.md §2. Links in text are underlined.
- **D20. URLs not rebuilt.** The four empty category archives, `/feed/` and the WordPress attachment pages are left to 404. www redirects to the apex through GitHub Pages.
- **D21. Internal links** are root-relative; every "Contact" link goes to `/#contact`.
- **D22. Page width.** The gutter is `min(10vw, 135px)` and the content at most 1080px, which is the live site's 80% rule at every width.
- **D23. No Markdown.** The site has no posts, so there is no content collection. D2 applies only to dropping empty paragraphs and stray trailing line breaks.
- **D24. Verification** [D24]. `npm run build` then `npm run verify-text` after every build; the script's EXPECTED list names every deliberate text difference and nothing else.
- **D25. Dormant decisions.** None. D12 is in use since the service cards (D40); D14 since the footer line (D27).
- **D26. Contact form** [D19] *(new visible text, approved)*. An OpenSendForm form goes in "Let’s Talk", under the contact sentence (D36, D37): labels "Name", "Email Address", "Message", "Submit", no new heading, `osf.js` loaded only on the homepage. Built from Abi's snippet (D35). Never use another site's form key.
- **D27. Footer line** *(new visible text, approved)*. "© [year] Abi Boughton-Thomas" in the dark bar, year from D14. Nothing else and no credit line. Below 981px the footer reserves the back-to-top button's height (D13).
- **D28. Favicon source** (applies D6). The two feathers from `Abi-logo-arrows_only-512px.gif`, centred on a square. Made by `npm run make-favicon`.
- **D29. Share widgets dropped** *(visible text removed, approved)*. No share sidebar, "Pin It" button or Leaflet request.
- **D30. Testimonial links** *(changed by Joel, 2026-12-21)*. Ruth Hallam, Mark Collins and Sarah Wolfe are plain text: their links wrongly went to Richard Agnew's site (ISSUES.md #1). John Turner's link is removed too, because that site shows a security warning (ISSUES.md #2). Only Richard Agnew's link stays (ISSUES.md #3).
- **D31. Reading measure** [D34, adapted] *(scoped exception to rule 4)*. The homepage introduction is capped at `--measure-reading` (68ch), left-aligned. ss_homepage's D33 (heading face) does not apply.
- **D32. Hero titles** (applies D4) *(scoped exception to rule 4)*. Home: white title over a gradient of 25% black that fades out above it. Training: `--color-heading` title, no shadow, on the washed photo.
- **D33. LinkedIn menu icon** *(changed by Joel, 2026-12-21)*. Phosphor's `linkedin-logo-fill` (D39), `aria-hidden`; the link's accessible name is "LinkedIn" and its tap target at least 44px.
- **D34. Service marks.** Replaced by D40. `ArrowCircle` is now only the back-to-top button's (D13).
- **D35. Contact form build** (applies D26; changed by D45 and D46) [D19, D25, D26, D32]. The key is the one in `docs/form-snippet.html` (ending e43b). The form sends `name`, `email` and `message`, plus the `_osf_hp` honeypot; the snippet has no `name` field, so it is added as ss_homepage sends it. The button reads "Submit", not the snippet's "Send". The snippet's script is inlined unchanged in `ContactForm` and must stay identical to `docs/form-snippet.html`; it loads `osf.js` itself (D45), so there is no script tag, `action` or loader of our own. Its note "This form needs JavaScript." shows only without JavaScript. All three fields are required. Each field has a `<label>` (D46). Fields are stacked and left-aligned in the right-hand column. `ContactForm` also imports `src/styles/osf.css`, so only the homepage loads the form code. No reCAPTCHA; status messages and Turnstile come from the service.
- **D36. Contact sentence** (applies D4, D26) *(changed visible text, approved)*. Joel, 2026-12-20: sentence updated now the form works. In "Let’s Talk", "Contact me directly on LinkedIn." reads "Contact me using the form below or directly on LinkedIn." "LinkedIn" links to the same URL as the former "LinkedIn contact" button (D37). The link is underlined, in `--color-link-on-sunken`.
- **D37. "LinkedIn contact" button removed** (applies D36) *(visible text removed, approved)*. Joel, 2026-12-20: button removed, the sentence links to LinkedIn. The form follows the sentence. `Button` is now only the form's "Submit".
- **D38. Footer credit** (changes D27) *(new visible text, approved)*. Joel, 2026-12-20: footer credit, linked to Joel's LinkedIn. The footer line ends " | web services Joel Marks"; "Joel Marks" links to `https://www.linkedin.com/in/joelbmarks/` in a new tab, white, underlined on hover.
- **D39. Icon library.** Joel, 2026-12-21: Phosphor (MIT). Files are copied from `@phosphor-icons/core`, which is then uninstalled, and inlined as Astro SVG components. No icon font, no client JavaScript. Every icon is listed in docs/icons.md.
- **D40. Service cards** (applies D12) *(scoped exception to rule 4)*. Joel, 2026-12-21: the four service lists are equal outlined cards, 2x2 from 981px and one column below. One icon beside each heading, a plain bullet list under it. `ServiceCard`, sized by `--size-card-icon`, `--size-card-border` and `--space-card`, with the testimonial cards' soft shadow (`--shadow-card`).
- **D41. Search and sharing metadata** (applies D5). Joel, 2026-12-21; head only, nothing visible. Each page has a `description` made only of sentences on that page, word for word, under 160 characters. Link previews use the headshot (Home, About) or the mountains photo (Training), as JPEG. The homepage carries JSON-LD (`WebSite`, `Person`) with only the name, URL, LinkedIn URL and the "Services" list. `public/robots.txt` points to `/sitemap.xml`, which `src/pages/sitemap.xml.ts` builds from the page files. The exact texts are in docs/client-signoff.md #15.
- **D42. Page weight.** Joel, 2026-12-21. Photos are WebP at `PHOTO_QUALITY` (75), the logo and badges at `GRAPHIC_QUALITY` (80), set on each image because Astro's image cache ignores a change in `astro.config.mjs`. Every `srcset` image has `sizes`, and the fallback `src` is never the full-size original. Only the hero is high priority; everything below the header and hero is lazy. Fonts load the `latin` subset only: add `latin-ext` if a published character needs it. Tailwind scans only `src/`.
- **D43. Testimonial layout** *(scoped exception to rule 4)*. Joel, 2026-12-21: a compact, modern layout. White cards, portrait and name under the quote. From 1200px the three short ones share a row above the two long ones; two columns from 768px; a swipe row on phones; in HTML order throughout (`TestimonialGrid`). No quote is cut short. The heading "Testimonials" is in the page code only, visually hidden.
- **D44. Contact columns** *(scoped exception to rule 4)*. Joel, 2026-12-21: from 981px "Let’s Talk" is one third (heading and photo) and two thirds (text and form), not half and half.
- **D45. Embed code, format 3** (changes D35) *(new visible text, approved)*. Joel, 2026-12-29: the form uses openSendForm's embed code with `data-osf-embed="3"` and `data-osf-turnstile`. `data-osf-load="focus"` replaces connecting when the form comes near: nothing is requested from OSF or Cloudflare until someone uses the form. `data-osf-theme="light"` is fixed, because the site has no dark mode; the form lies on `--color-surface-sunken`. The code's notice about personal details stands under the fields, without a privacy link, because the site has no privacy page. OSF puts the button at the right edge of the form, beside the Turnstile box.
- **D46. Visible labels and one placeholder** (changes D35) *(new visible text, approved)*. Joel, 2026-12-29: the labels "Name", "Email Address" and "Message" show above the fields, and their placeholders are gone. Only the message field has a placeholder: "Please use this form to request contact, don’t disclose personal details." It goes away on focus and comes back if the field is left empty, with CSS only. It is `--color-placeholder`, 4.6:1 on the field; typed text is `--color-field-fg`, darker than before so that the two differ.
- **D47. Privacy page** (changes D27, D38) *(new visible text, approved; scoped exception to rule 1)*. Joel, 2026-12-29: `/privacy/` (`src/pages/privacy.astro`), a short policy in Abi's name; Abi is responsible for it, not Joel. The footer line ends " | Privacy", in the credit's style. It is never in the menu. Update the policy whenever the site gains an embed, analytics or browser storage, or the form asks for sensitive details or uses details for something else.

## Git workflow
- All changes are made on a descriptively named branch, never directly on main.
- When the work is done: push the branch, open a pull request with `gh` (a clear title, and a body summarising the changes and how to check them on local), and give Joel the PR link.
- Claude Code manages git end to end: branch, commit, push, PR, squash merge with --delete-branch, pull main, and watch the deploy. Joel's approval to merge is standing, provided the build and verify-text pass. Stop and report on a merge conflict or a failing check. Never force-push main. Never rewrite history that has been pushed.

## Key files
- docs/inventory.md: every page URL and how it was found
- docs/media-manifest.md: every image and where it is used
- MISSING-MEDIA.md: images that could not be retrieved
- docs/design-tokens.md and docs/plan.md: token values, component plan, URL map and open questions
- docs/alt-text-review.md and docs/client-signoff.md: for the client; drafted in planning, finished during the build
- reference/: captured HTML, CSS and screenshots of the live site
- docs/icons.md: icon library, licence, and which icon is used where
- ISSUES.md: problems found in the source content

# Icons

Library: [Phosphor](https://phosphoricons.com/), from `@phosphor-icons/core` 2.1.1. Licence: MIT, free to use; the notice is in `src/assets/icons/LICENSE`.

The SVG files below were copied, unedited, into `src/assets/icons/`, and the package was then uninstalled. Astro inlines them at build time. There is no icon font and no client JavaScript.

| File | Weight | Where | Why |
|---|---|---|---|
| `compass.svg` | regular | Home, "Increase your self knowledge" | Finding your bearings: strengths, values and needs |
| `heart.svg` | regular | Home, "Feel better, now" | Wellbeing and emotions; the live site also had a heart among its service icons |
| `rocket-launch.svg` | regular | Home, "Kickstart something exciting" | A launch: new career, book or life change |
| `handshake.svg` | regular | Home, "Services" | Working together: coaching, supervision and training |
| `quotes-fill.svg` | fill | Home, on each testimonial card | Marks the card as a quotation; solid, so it reads at a small size |
| `linkedin-logo-fill.svg` | fill | Menu, LinkedIn link | The solid square stays legible at 20px, and is closest to the live site's icon |

All are decorative (`aria-hidden`). The LinkedIn link's name comes from its `aria-label`. Sizes are `--size-card-icon`, `--size-quote-mark` and `--size-nav-icon`; colours are the existing `--color-accent` and the menu's own link colours.

To add an icon: install the package as a dev dependency, copy the file, uninstall the package, and add a row here.

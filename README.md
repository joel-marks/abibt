# abibt

Astro rebuild of [abiboughtonthomas.com](https://abiboughtonthomas.com/). Project rules and decisions are in `CLAUDE.md`.

```sh
npm install
npm run dev            # http://localhost:4321
npm run build          # writes dist/
npm run verify-text    # after a build: text matches the old site
npm run verify-arrows  # after a build: the back-to-top arrow is centred in its circle
```

Every merge to `main` deploys to GitHub Pages.

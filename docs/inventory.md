# Page inventory

Captured 2026-12-20 from https://abiboughtonthomas.com/ by `npm run discover` (raw data: `inventory.raw.json`).

## Pages

| URL | Slug | Found by | Linked from (crawl) |
| --- | --- | --- | --- |
| https://abiboughtonthomas.com/ | `home` | crawl, sitemap | header nav on all three pages; Training body |
| https://abiboughtonthomas.com/about/ | `about` | crawl, sitemap | header nav on all three pages; About body |
| https://abiboughtonthomas.com/training/ | `training` | crawl, sitemap | header nav on all three pages; Training body |

**Found by only one source: none.**

## Sources

- **Crawl:** recursive, every rendered link within the domain. There is no top bar, the footer holds no links, and there is no blog, pagination or archive link anywhere.
- **Sitemaps:** `/sitemap.xml` and `/sitemap_index.xml` are identical (The SEO Framework) and list the same three URLs. `/wp-sitemap.xml` is 404.
- **Cross-check, WordPress REST API:** 3 published pages, 0 posts, 0 tags, 0 projects.

## Reachable, but not captured

Found only through the REST API. Nothing links to them and no sitemap lists them.

| URL | What it is |
| --- | --- |
| /category/coaching/ | 200, noindex, "No Results Found" |
| /category/services/ | 200, noindex, "No Results Found" |
| /category/thriving/ | 200, noindex, "No Results Found" |
| /category/uncategorized/ | 200, noindex |
| /about/profile/, /abi-full-logo-600px/ and similar | WordPress attachment pages, one per media library item (48 items) |

`/feed/` answers 200. `/contact/` and `/blog/` are 404: "Contact" in the menu is an anchor on the homepage.

## Hosts and redirects

The apex is canonical.

| Request | Response |
| --- | --- |
| http://abiboughtonthomas.com/ | 301 → https://abiboughtonthomas.com/ |
| https://www.abiboughtonthomas.com/ | 301 → https://abiboughtonthomas.com/ |
| http://www.abiboughtonthomas.com/ | 301 → https://www.abiboughtonthomas.com/ (then → apex) |

`robots.txt` allows everything and asks for `crawl-delay: 60`. The scripts do not honour the delay; they request pages one at a time.

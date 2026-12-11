# gtsolutions-website

Company website for GT Solutions. Plain HTML, CSS and JavaScript with no build step, published with GitHub Pages.

To change the company name, contact details or product text, edit `site-data.js`.

## Designs

Every design is kept in its own folder under `designs/`. All designs share the same content from `site-data.js`.

- The live design is `designs/design-1/`. `designs/design-1-11-12-2026/` is a saved snapshot. Both carry `noindex`, so search engines only list the homepage and product pages.
- After any change, run `node use-design.js design-1`, then commit and push. It writes the homepage (`index.html`), one page per product (`products/<id>/index.html`) and `sitemap.xml`. Don't edit those files by hand.
- Older draft designs (design-2 to design-7 and the `/designs/` gallery) were removed from the site. They are kept in git under the tag `designs-archive-2026-12-11`: `git checkout designs-archive-2026-12-11 -- designs/design-2` brings one back.
- New design: create `designs/design-N/` (copy design-1 to start).

## Product preview

Product pages can show an animated app preview (`product-preview.js` and `product-preview.css`). It is an illustration with sample figures, not a real screenshot. Turn it on for a product with `preview: true` in `site-data.js`. Change the menu names and figures in `MOCK` inside `product-preview.js`.

## Browser cache

After changing CSS or JS, raise the `?v=` number on the `styles.css`, `app.js` and `site-data.js` links in `designs/*/index.html`, then run `node use-design.js design-1`. Visitors then get the new files instead of an old cached copy.

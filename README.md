# gtsolutions-website

Company website for GT Solutions. Plain HTML, CSS and JavaScript with no build step, published with GitHub Pages.

To change the company name, contact details or product text, edit `site-data.js`.

## Designs

Every design is kept in its own folder under `designs/`. All designs share the same content from `site-data.js`.

- Preview every design: open `/designs/` on the site.
- Make a design the live homepage: run `node use-design.js design-2`, then commit and push.
- New design: create `designs/design-N/` (copy an existing one to start), and add it to the list in `designs/index.html`.

## Product screenshots

Put images in `assets/products/<product-id>/` and list them under `screenshots` for that product in `site-data.js`. They show on the product's page (Explore).

## Browser cache

After changing CSS or JS, raise the `?v=` number on the `styles.css`, `app.js` and `site-data.js` links in `designs/*/index.html`, then run `node use-design.js design-1`. Visitors then get the new files instead of an old cached copy.

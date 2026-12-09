# gtsolutions-website

Company website for GT Solutions. Plain HTML, CSS and JavaScript with no build step, published with GitHub Pages.

To change the company name, contact details or product text, edit `site-data.js`.

## Designs

Every design is kept in its own folder under `designs/`. All designs share the same content from `site-data.js`.

- Preview every design: open `/designs/` on the site.
- Make a design the live homepage: run `node use-design.js design-2`, then commit and push.
- New design: create `designs/design-N/` (copy an existing one to start), and add it to the list in `designs/index.html`.

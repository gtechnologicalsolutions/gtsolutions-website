// Make one of the saved designs the live homepage.
//   node use-design.js design-2
//
// It copies designs/<name>/index.html to the root index.html and fixes the
// file paths so they still point into designs/<name>/. The design folder
// itself is never changed, so every design stays saved.

const fs = require('fs');
const path = require('path');

const name = process.argv[2];
const dir = path.join(__dirname, 'designs', name || '');
if (!name || !fs.existsSync(path.join(dir, 'index.html'))) {
  const all = fs.readdirSync(path.join(__dirname, 'designs'), { withFileTypes: true })
    .filter((d) => d.isDirectory()).map((d) => d.name);
  console.error(`Usage: node use-design.js <design>\nSaved designs: ${all.join(', ')}`);
  process.exit(1);
}

const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8').replace(
  /\b(href|src)="(?!https?:|data:|mailto:|tel:|#|\/)([^"]+)"/g,
  (_, attr, url) => `${attr}="${path.posix.normalize(`designs/${name}/${url}`)}"`
);

const BASE = 'https://gtechnologicalsolutions.github.io/gtsolutions-website/';

// Structured data (JSON-LD) from site-data.js, so search engines can read the
// company and products without running the page's JavaScript.
const sandbox = { window: {} };
require('vm').runInNewContext(fs.readFileSync(path.join(__dirname, 'site-data.js'), 'utf8'), sandbox);
const { company, products } = sandbox.window.SITE;
const org = {
  '@type': 'Organization',
  '@id': `${BASE}#org`,
  name: company.name,
  url: BASE,
  description: company.tagline,
  areaServed: company.city,
  ...((sandbox.window.SITE.founders || []).length && {
    founder: sandbox.window.SITE.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.role })),
  }),
  ...(company.email && { email: company.email }),
  ...(company.phone && { telephone: company.phone }),
  ...((company.offices || []).some((o) => o.street) && {
    address: company.offices.filter((o) => o.street).map((o) => ({
      '@type': 'PostalAddress',
      streetAddress: o.street,
      addressLocality: o.locality || o.district,
      addressRegion: 'Tamil Nadu',
      postalCode: o.pin,
      addressCountry: 'IN',
    })),
  }),
};
const apps = products.map((p) => ({
  '@type': 'SoftwareApplication',
  name: p.name,
  description: p.summary,
  applicationCategory: 'BusinessApplication',
  operatingSystem: p.platforms.join(', '),
  inLanguage: p.languages,
  url: `${BASE}products/${p.id}/`,
  publisher: { '@id': `${BASE}#org` },
}));
const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': [org, ...apps] }).replace(/</g, '\\u003c');

const page = html
  .replace(/\s*<meta name="robots" content="noindex" \/>/, '')
  .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${BASE}"`)
  .replace(/(<meta property="og:image" content=")[^"]*"/, `$1${BASE}designs/${name}/preview.jpg?v=4"`)
  .replace('</head>', `  <link rel="canonical" href="${BASE}" />\n  <script type="application/ld+json">${ld}</script>\n</head>`);
const note = `<!-- Live design: ${name}. Edit designs/${name}/, then run: node use-design.js ${name} -->`;
const flag = (extra) => `<head>\n  <script>window.GT_STATIC = true;${extra || ''}</script>`;
fs.writeFileSync(path.join(__dirname, 'index.html'), page.replace('<head>', flag()).replace(/^(<!DOCTYPE html>\s*)/i, `$1${note}\n`));
console.log(`Homepage now uses ${name}.`);

// One page per product at products/<id>/, so each product has its own address,
// title and description for search engines. The page is the homepage with a
// <base> pointing back to the site root; GT_PAGE tells the app which product to show.
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const outDir = path.join(__dirname, 'products');
fs.rmSync(outDir, { recursive: true, force: true }); // only ever holds pages made here
products.forEach((p, i) => {
  const url = `${BASE}products/${p.id}/`;
  const title = `${p.name} | ${p.category} App | ${company.name}`;
  const langs = (p.languages || ['English', 'Tamil']).join(' & ');
  const desc = `${p.summary} ${p.platforms.join(' & ')} app in ${langs}, from ${company.name}, ${company.city}.`;
  const pld = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      org,
      { ...apps[i], url },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: company.name, item: BASE },
        { '@type': 'ListItem', position: 2, name: p.name, item: url },
      ] },
    ],
  }).replace(/</g, '\\u003c');
  const out = page
    .replace('<head>', `${flag(` window.GT_PAGE = '${p.id}';`)}\n  <base href="../../" />`)
    .replace(/<title>[^<]*<\/title>/, `<title>${attr(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${attr(desc)}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${attr(title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${attr(desc)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(`<link rel="canonical" href="${BASE}" />`, `<link rel="canonical" href="${url}" />`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${pld}</script>`)
    .replace('<main id="app"></main>', `<main id="app"></main>\n  <noscript><div class="wrap" style="padding:120px 0 60px"><h1>${attr(p.name)}</h1><p>${attr(p.summary)}</p><ul>${p.highlights.map((h) => `<li>${attr(h.title)}: ${attr(h.text)}</li>`).join('')}</ul></div></noscript>`);
  fs.mkdirSync(path.join(outDir, p.id), { recursive: true });
  fs.writeFileSync(path.join(outDir, p.id, 'index.html'), out.replace(/^(<!DOCTYPE html>\s*)/i, `$1${note}\n`));
});
console.log(`Product pages: ${products.map((p) => `products/${p.id}/`).join(', ')}`);

// Sitemap: homepage + every product page
const urls = [BASE, ...products.map((p) => `${BASE}products/${p.id}/`)];
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u}</loc>\n    <changefreq>monthly</changefreq>\n  </url>`).join('\n')}
</urlset>
`);

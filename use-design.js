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
  url: `${BASE}#/products/${p.id}`,
  publisher: { '@id': `${BASE}#org` },
}));
const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': [org, ...apps] }).replace(/</g, '\\u003c');

const page = html
  .replace(/\s*<meta name="robots" content="noindex" \/>/, '')
  .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${BASE}"`)
  .replace(/(<meta property="og:image" content=")[^"]*"/, `$1${BASE}designs/${name}/preview.jpg?v=4"`)
  .replace('</head>', `  <link rel="canonical" href="${BASE}" />\n  <script type="application/ld+json">${ld}</script>\n</head>`);
const note = `<!-- Live design: ${name}. Edit designs/${name}/, then run: node use-design.js ${name} -->`;
fs.writeFileSync(path.join(__dirname, 'index.html'), page.replace(/^(<!DOCTYPE html>\s*)/i, `$1${note}\n`));
console.log(`Homepage now uses ${name}.`);

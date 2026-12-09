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
const page = html
  .replace(/(<meta property="og:title" content=")[^"]*"/, '$1GT Solutions | Software Products & App Development"')
  .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${BASE}"`);
const note = `<!-- Live design: ${name}. Edit designs/${name}/, then run: node use-design.js ${name} -->`;
fs.writeFileSync(path.join(__dirname, 'index.html'), page.replace(/^(<!DOCTYPE html>\s*)/i, `$1${note}\n`));
console.log(`Homepage now uses ${name}.`);

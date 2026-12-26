/**
 * Post-processes the generated JSDoc output for publication:
 * removes the bundled webfonts and syntax-highlighting assets
 * (non-essential; the pages fall back to system fonts/plain <pre>),
 * strips their references from the HTML/CSS, and keeps only the
 * default stylesheet.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const docsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs');

for (const dir of ['fonts', 'scripts']) {
    fs.rmSync(path.join(docsDir, dir), { recursive: true, force: true });
}
for (const file of ['prettify-jsdoc.css', 'prettify-tomorrow.css']) {
    fs.rmSync(path.join(docsDir, 'styles', file), { force: true });
}

const cssPath = path.join(docsDir, 'styles', 'jsdoc-default.css');
const css = fs.readFileSync(cssPath, 'utf8');
fs.writeFileSync(cssPath, css.replace(/@font-face \{[^}]*\}\s*/g, ''));

for (const entry of fs.readdirSync(docsDir)) {
    if (!entry.endsWith('.html')) continue;
    const file = path.join(docsDir, entry);
    const html = fs.readFileSync(file, 'utf8')
        .replace(/<script src="scripts\/[^"]*">\s*<\/script>\s*/g, '')
        .replace(/<script src="\/\/html5shiv[^>]*><\/script>\s*/g, '')
        .replace(/<link[^>]*href="styles\/prettify-[^"]*"[^>]*>\s*/g, '');
    fs.writeFileSync(file, html);
}

console.log('cleaned generated docs: removed fonts/prettify assets and their references');

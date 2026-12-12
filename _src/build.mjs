// Builds the whole site into the repository root: node _src/build.mjs
// No packages to install. GitHub Pages serves the result; Jekyll skips every folder that starts with "_".
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company as c } from './data/company.mjs';
import { icon, url } from './lib/html.mjs';
import { layout } from './lib/layout.mjs';
import home from './pages/home.mjs';
import { productsPage, productPages } from './pages/products.mjs';
import finder from './pages/finder.mjs';
import quality from './pages/quality.mjs';
import business from './pages/business.mjs';
import about from './pages/about.mjs';
import contact from './pages/contact.mjs';
import { privacy, terms, notFound } from './pages/legal.mjs';

const src = dirname(fileURLToPath(import.meta.url)), root = join(src, '..');
const read = (p) => readFileSync(join(src, p), 'utf8');
const write = (p, text) => { const f = join(root, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, text); };
export const pages = [home, productsPage, ...productPages, finder, quality, business, about, contact, privacy, terms];

// CSS and JS get the content hash in their name, so a new version is never mixed with an old cached one.
const css = readdirSync(join(src, 'styles')).sort().map((f) => read(`styles/${f}`)).join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/\n+/g, '\n').trim();
const icons = Object.fromEntries(['check', 'no', 'ask', 'plus', 'minus', 'bin', 'pause', 'play'].map((n) => [n, icon(n)]));
const js = read('lib/match.mjs').replace(/^export /gm, '') + read('scripts/site.js').replace('__ICONS__', () => JSON.stringify(icons));
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);
const files = { css: `assets/site.${hash(css)}.css`, js: `assets/site.${hash(js)}.js` };
for (const f of readdirSync(join(root, 'assets'))) if (/^site\.[0-9a-f]{10}\.(css|js)$/.test(f)) unlinkSync(join(root, 'assets', f));
write(files.css, css);
write(files.js, js);

const finish = (html) => html.replace('{{css}}', '/' + files.css).replace('{{js}}', '/' + files.js).replace(/\n\s*\n+/g, '\n');
for (const page of pages) for (const lang of ['ar', 'en']) write(url(lang, page.path).slice(1) + 'index.html', finish(layout(lang, page)));
write('404.html', finish(layout('ar', notFound)));

// The old address of the home page.
write('volin.html', `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>VOLIN</title><meta http-equiv="refresh" content="0; url=/"><link rel="canonical" href="${c.origin}/"></head>
<body><p><a href="/">انتقل إلى موقع VOLIN</a></p></body></html>
`);

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.flatMap((p) => ['ar', 'en'].map((l) => `<url><loc>${c.origin}${url(l, p.path)}</loc><lastmod>${c.updated}</lastmod>${['ar', 'en'].map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${c.origin}${url(x, p.path)}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${c.origin}/sitemap.xml\n`);
write('site.webmanifest', JSON.stringify({
  name: 'VOLIN فولين', short_name: 'VOLIN', lang: 'ar', dir: 'rtl', start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: '#06241a',
  icons: [192, 512].map((s) => ({ src: `/assets/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })),
}, null, 2) + '\n');
write('assets/volin.vcf', ['BEGIN:VCARD', 'VERSION:3.0', `FN:VOLIN - ${c.legal.ar}`, 'N:VOLIN;;;;', `ORG:${c.legal.ar}`, `TEL;TYPE=WORK,VOICE:${c.phone}`, `EMAIL;TYPE=WORK:${c.email}`,
  `ADR;TYPE=WORK:;;${c.address.street.ar}، ${c.address.district.ar};${c.address.city.ar};;${c.address.postal};المملكة العربية السعودية`, `URL:${c.origin}/`, 'END:VCARD', ''].join('\r\n'));
write('_config.yml', '# GitHub Pages: copy the built files as they are. Folders that start with "_" are never published.\nexclude: [README.md]\n');

console.log(`${pages.length * 2 + 1} pages, css ${(css.length / 1024).toFixed(1)} KB, js ${(js.length / 1024).toFixed(1)} KB`);

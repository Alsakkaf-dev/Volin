// node --test _src/test/
// The first half checks the facts and the matching rules, the second half checks every page that was built.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company } from '../data/company.mjs';
import { products } from '../data/products.mjs';
import { LEVELS, GRADES, covers, match, packsNeeded } from '../lib/match.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

test('registration numbers have the right shape', () => {
  assert.match(company.cr, /^\d{10}$/);
  assert.match(company.unified, /^7\d{9}$/);
  assert.match(company.vat, /^3\d{13}3$/, 'a Saudi VAT number has 15 digits, starts and ends with 3');
  assert.match(company.phone, /^\+9665\d{8}$/);
  assert.equal(company.phone, '+' + company.whatsapp);
  assert.equal(company.phoneText.replaceAll(' ', ''), company.phone);
});

test('barcodes pass the GS1 check digit and are not repeated', () => {
  for (const p of products) {
    const d = [...p.gtin].map(Number);
    assert.equal(d.length, 13, p.id);
    const sum = d.slice(0, 12).reduce((s, n, i) => s + n * (i % 2 ? 3 : 1), 0);
    assert.equal((10 - (sum % 10)) % 10, d[12], p.id);
  }
  assert.equal(new Set(products.map((p) => p.gtin)).size, products.length);
});

test('every product uses a grade and category the finder knows', () => {
  for (const p of products) {
    assert.ok(GRADES[p.fuel].includes(p.grade), p.id);
    assert.ok(LEVELS[p.fuel].includes(p.api), p.id);
  }
});

test('an oil covers its own category and older ones, never newer ones', () => {
  assert.ok(covers('petrol', 'SN', 'SN') && covers('petrol', 'SN', 'SM') && covers('petrol', 'SN', 'SJ'));
  assert.ok(!covers('petrol', 'SL', 'SN') && !covers('petrol', 'SN', 'SP') && !covers('petrol', 'SN', 'SN PLUS'));
  assert.ok(covers('diesel', 'CH-4', 'CF-4') && !covers('diesel', 'CH-4', 'CI-4'));
  assert.ok(!covers('diesel', 'CK-4', 'FA-4') && !covers('petrol', 'SN', 'nonsense'));
});

test('the finder never offers a different viscosity', () => {
  for (const fuel of ['petrol', 'diesel']) for (const grade of GRADES[fuel]) for (const api of ['', ...LEVELS[fuel]]) {
    const r = match(products, { fuel, grade, api });
    if (r.product) { assert.equal(r.product.grade, grade); assert.equal(r.product.fuel, fuel); }
    if (r.status === 'match') assert.ok(covers(fuel, r.product.api, api));
  }
  assert.equal(match(products, { fuel: 'petrol', grade: '5W-30', api: 'SM' }).status, 'match');
  assert.equal(match(products, { fuel: 'petrol', grade: '10W-30', api: 'SN' }).status, 'api-newer');
  assert.equal(match(products, { fuel: 'petrol', grade: '0W-20', api: 'SP' }).status, 'no-grade');
  assert.equal(match(products, { fuel: 'petrol', grade: '', api: 'SP' }).status, 'need-grade');
  assert.equal(match(products, { fuel: 'kerosene', grade: '5W-30', api: '' }).status, 'incomplete');
});

test('pack calculator rounds up and never loses oil to decimal errors', () => {
  assert.deepEqual(packsNeeded(4.2, 1, 1), { total: 4.2, packs: 5, left: 0.8 });
  assert.deepEqual(packsNeeded(0.1, 3, 0.1), { total: 0.3, packs: 3, left: 0 });
  assert.deepEqual(packsNeeded(10, 1, 5), { total: 10, packs: 2, left: 0 });
  assert.deepEqual(packsNeeded(7.5, 4, 5), { total: 30, packs: 6, left: 0 });
});

const html = [];
(function walk(dir) {
  for (const f of readdirSync(join(root, dir))) {
    if (/^[._]/.test(f) || f === 'assets') continue;
    const p = dir ? `${dir}/${f}` : f;
    if (statSync(join(root, p)).isDirectory()) walk(p); else if (f.endsWith('.html')) html.push(p);
  }
})('');
const pages = html.filter((p) => p !== 'volin.html');

test('both languages have the same pages', () => {
  const ar = pages.filter((p) => !p.startsWith('en/') && p !== '404.html'), en = pages.filter((p) => p.startsWith('en/')).map((p) => p.slice(3));
  assert.deepEqual(ar.sort(), en.sort());
  assert.ok(ar.length >= 13);
});

test('every page has one h1, its own title and description, and the right language', () => {
  const titles = new Set(), descs = new Set();
  for (const p of pages) {
    const s = read(p), en = p.startsWith('en/');
    assert.equal(s.match(/<h1[ >]/g).length, 1, p);
    const title = /<title>(.*?)<\/title>/.exec(s)[1], desc = /name="description" content="(.*?)"/.exec(s)[1];
    assert.ok(!titles.has(title), `${p}: title used twice`); titles.add(title);
    assert.ok(!descs.has(desc), `${p}: description used twice`); descs.add(desc);
    assert.ok(title.length <= 75, `${p}: title is ${title.length} characters`);
    assert.ok(desc.length <= 190, `${p}: description is ${desc.length} characters`);
    assert.ok(s.includes(en ? '<html lang="en" dir="ltr">' : '<html lang="ar" dir="rtl">'), p);
    assert.doesNotMatch(s, /undefined|\[object|NaN|\{\{|\$\{/, p);
    for (const img of s.match(/<img [^>]*>/g) ?? []) assert.match(img, / alt="/, p);
    if (en) assert.doesNotMatch(s.replace(/<[^>]*lang="ar"[^>]*>[^<]*<\/a>/g, '').replace(/data-products="[^"]*"/, '').replace(/<script type="application[\s\S]*?<\/script>/g, '').replace('(فولين)', ''), /[؀-ۿ]/, `${p}: Arabic text on an English page`);
  }
});

test('every internal link, picture, script and style exists', () => {
  for (const p of html) {
    const s = read(p), refs = [...s.matchAll(/(?:href|src|data-src|action)="(\/[^"]*)"/g)].map((m) => m[1]);
    for (const set of s.matchAll(/srcset="([^"]*)"/g)) refs.push(...set[1].split(', ').map((x) => x.split(' ')[0]));
    for (const ref of refs) {
      const [path, hash] = ref.replaceAll('&amp;', '&').split('#'), file = path.split('?')[0];
      const target = file.endsWith('/') ? file.slice(1) + 'index.html' : file.slice(1);
      assert.ok(existsSync(join(root, target)), `${p} points to ${ref}`);
      if (hash) assert.ok(read(target).includes(`id="${hash}"`), `${p} points to ${ref}`);
    }
  }
});

test('nothing is loaded from another site and structured data is valid JSON', () => {
  for (const p of pages) {
    const s = read(p);
    assert.doesNotMatch(s, /<(?:script|img|source|video|link rel="(?:stylesheet|preload|icon)")[^>]*(?:src|href|srcset)="https?:/, p);
    assert.doesNotMatch(s, / style="| on[a-z]+="/, `${p}: inline style or handler, the security policy would block it`);
    for (const m of s.matchAll(/<script type="(?:application\/ld\+json|speculationrules)">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  }
});

test('the sitemap lists exactly the published pages', () => {
  const listed = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(company.origin + '/', '') + 'index.html').sort();
  assert.deepEqual(listed, pages.filter((p) => p !== '404.html').sort());
});

test('claims the company has not confirmed stay off the site', () => {
  for (const p of pages) assert.doesNotMatch(read(p), /aramco|أرامكو|american technology|تقنية أمريكية|ISO ?9001|٩٠٠١|الأفضل في|best oil|guarantee/i, p);
});

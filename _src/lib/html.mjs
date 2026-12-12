import { readFileSync } from 'node:fs';
import { company } from '../data/company.mjs';
const logo = JSON.parse(readFileSync(new URL('../data/logo.json', import.meta.url)));

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const url = (lang, path) => (lang === 'en' ? '/en' : '') + path;
export const other = (lang) => (lang === 'en' ? 'ar' : 'en');
// Latin codes and numbers inside Arabic text keep their own direction.
export const ltr = (s) => `<bdi dir="ltr">${esc(s)}</bdi>`;
const CODE = /(VOLIN|SAE J300|SAE \d+W-\d+|API [A-Z]{1,2}-?\d?(?: PLUS)?|\d+W-\d+|[A-Z]{2}-4|SN PLUS|\+966[\d ]+)/g;
export const txt = (lang, s) => (lang === 'ar' ? esc(s).replace(CODE, '<bdi dir="ltr">$1</bdi>') : esc(s).replace(CODE, '<span class="code">$1</span>'));

export const wa = (text) => `https://wa.me/${company.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}`;

export const logoSvg = (cls = '') => `<svg class="logo ${cls}" viewBox="0 0 ${logo.w} ${logo.h}" role="img" aria-label="VOLIN"><path class="logo-mark" d="${logo.check}"/><path class="logo-mark" d="${logo.wings}"/><path class="logo-word" fill-rule="evenodd" d="${logo.word}"/></svg>`;
export const markPaths = logo.check + logo.wings;

const I = {
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M5 5l14 14M19 5L5 19"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  phone: '<path d="M6.5 3h3l1.6 4.4-2 1.5a12 12 0 0 0 6 6l1.5-2L21 14.5v3A3.5 3.5 0 0 1 17.5 21 14.5 14.5 0 0 1 3 6.5 3.5 3.5 0 0 1 6.5 3z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
  pin: '<path d="M12 21.5s7-6.6 7-12a7 7 0 0 0-14 0c0 5.4 7 12 7 12z"/><circle cx="12" cy="9.5" r="2.5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
  check: '<path d="M4.5 12.5l5 5 10-11"/>',
  no: '<path d="M6 6l12 12M18 6L6 18"/>',
  list: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9.5 8h5M9.5 12h5"/>',
  print: '<path d="M7 8V3h10v5M7 17H4V9h16v8h-3"/><rect x="7" y="14" width="10" height="7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  ask: '<path d="M8.5 9a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.2-1.5 2.3M12 18.5v.1"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  minus: '<path d="M5 12h14"/>',
  bin: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.6 1.7-2.3 3-2.3s2.4.7 3 2.3M14.5 10H18M14.5 13.5H18"/>',
};
export const icon = (n, cls = '') => n === 'whatsapp'
  ? `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.670.15-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.150-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .160 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>`
  : `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

const WIDTHS = { stage: [960, 1920, 2880], lineup: [720, 1200, 1800], pour: [720, 1400], road: [960, 1920, 2688], dipstick: [720, 1400], truck: [960, 1920, 2688] };
const RATIO = { stage: [1920, 1080], lineup: [1800, 1599], pour: [1400, 930], road: [1920, 823], dipstick: [1400, 1045], truck: [1920, 1086] };
export function pic(name, { sizes, alt = '', cls = '', eager = false, ratio, style = '' } = {}) {
  const w = WIDTHS[name] || [260, 520, 820], [W, H] = ratio || RATIO[name];
  const set = (ext) => w.map((x) => `/assets/img/${name}-${x}.${ext} ${x}w`).join(', ');
  return `<picture class="${cls}"><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img src="/assets/img/${name}-${w[1]}.webp" srcset="${set('webp')}" sizes="${sizes}" width="${W}" height="${H}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}
export const plate = (code, tag = 'span', cls = '') => `<${tag} class="plate ${cls}" dir="ltr">${esc(code)}</${tag}>`;

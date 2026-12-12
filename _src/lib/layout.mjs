import { company as c } from '../data/company.mjs';
import { products } from '../data/products.mjs';
import { ui, nav } from '../data/ui.mjs';
import { esc, url, other, ltr, txt, wa, logoSvg, icon } from './html.mjs';

const CSP = "default-src 'none'; img-src 'self' data:; media-src 'self'; style-src 'self'; font-src 'self'; script-src 'self' 'inline-speculation-rules'; connect-src 'self'; manifest-src 'self'; form-action 'self'; base-uri 'none'";
const SPECULATION = '{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/assets/*"}}]},"eagerness":"moderate"}]}';

export const packText = (lang, p) => (lang === 'ar' ? `${p.size}\u00a0لتر` : `${p.size}\u00a0L`);
export const fuelText = (lang, p) => ui[p.fuel][lang];

// The little product table the browser code needs, once per page, as plain data.
const clientData = (lang) => esc(JSON.stringify(products.map((p) => ({
  id: p.id, grade: p.grade, fuel: p.fuel, api: p.api, size: p.size, img: p.img,
  name: p.name[lang], base: p.base[lang], href: url(lang, `/products/${p.id}/`),
}))));

function header(lang, page) {
  const link = (n, cls = '') => `<a class="${cls}" href="${url(lang, n.path)}"${page.path.startsWith(n.path) ? ' aria-current="page"' : ''}>${n[lang]}</a>`;
  const alt = other(lang);
  return `<header class="site-head${page.overlay ? ' is-over' : ''}" id="top">
  <div class="wrap head-row">
    <a class="head-logo" href="${url(lang, '/')}" aria-label="${lang === 'ar' ? 'VOLIN، الصفحة الرئيسية' : 'VOLIN, home'}">${logoSvg()}</a>
    <nav class="head-nav" aria-label="${ui.mainNav[lang]}">${nav.map((n) => link(n)).join('')}</nav>
    <div class="head-tools">
      <a class="head-lang" href="${url(alt, page.path === '/404.html' ? '/' : page.path)}" lang="${alt}" hreflang="${alt}">${ui.switch[lang]}</a>
      <button class="head-quote" type="button" data-open-quote>${icon('list')}<span>${ui.quoteShort[lang]}</span><b class="count" data-count hidden>0</b></button>
      <button class="head-menu" type="button" popovertarget="menu" aria-label="${ui.menu[lang]}">${icon('menu')}</button>
    </div>
  </div>
</header>
<nav class="menu" id="menu" popover aria-label="${ui.menu[lang]}">
  <div class="menu-top">${logoSvg()}<button type="button" popovertarget="menu" popovertargetaction="hide" aria-label="${ui.close[lang]}">${icon('close')}</button></div>
  ${nav.map((n) => link(n, 'menu-link')).join('')}
  <a class="menu-link" href="${url(alt, page.path === '/404.html' ? '/' : page.path)}" lang="${alt}" hreflang="${alt}">${ui.switch[lang]}</a>
  <a class="btn btn-red" href="${wa()}" target="_blank" rel="noopener">${icon('whatsapp')}${ltr(c.phoneText)}</a>
</nav>`;
}

function footer(lang) {
  const a = (p, ar, en) => `<li><a href="${url(lang, p)}">${lang === 'ar' ? ar : en}</a></li>`;
  const L = (ar, en) => (lang === 'ar' ? ar : en);
  return `<footer class="foot">
  <div class="wrap foot-grid">
    <div class="foot-id">
      ${logoSvg('logo-light')}
      <p>${esc(c.legal[lang])}</p>
      <address>${txt(lang, c.address[lang])}</address>
    </div>
    <nav aria-label="${L('المنتجات', 'Products')}"><h2>${L('المنتجات', 'Products')}</h2><ul>
      ${products.map((p) => `<li><a href="${url(lang, `/products/${p.id}/`)}">${ltr(p.grade)} ${fuelText(lang, p)}</a></li>`).join('')}
      ${a('/finder/', 'اختر زيتك', 'Find your oil')}
    </ul></nav>
    <nav aria-label="${L('الشركة', 'Company')}"><h2>${L('الشركة', 'Company')}</h2><ul>
      ${a('/about/', 'عن الشركة', 'About')}${a('/business/', 'مبيعات الأعمال', 'Business sales')}${a('/quality/', 'اقرأ العبوة', 'Read the pack')}${a('/privacy/', 'سياسة الخصوصية', 'Privacy policy')}${a('/terms/', 'شروط الاستخدام', 'Terms of use')}
    </ul></nav>
    <div><h2>${L('تواصل معنا', 'Contact')}</h2><ul>
      <li><a href="${wa()}" target="_blank" rel="noopener">${ui.whatsapp[lang]}</a></li>
      <li><a href="tel:${c.phone}">${ltr(c.phoneText)}</a></li>
      <li><a href="mailto:${c.email}">${ltr(c.email)}</a></li>
    </ul></div>
  </div>
  <div class="wrap foot-legal">
    <dl>
      <div><dt>${L('السجل التجاري', 'Commercial registration')}</dt><dd>${ltr(c.cr)}</dd></div>
      <div><dt>${L('الرقم الموحد', 'Unified number')}</dt><dd>${ltr(c.unified)}</dd></div>
      <div><dt>${L('الرقم الضريبي', 'VAT number')}</dt><dd>${ltr(c.vat)}</dd></div>
    </dl>
    <p>${L('تصف رموز API وSAE المواصفة المطبوعة على الملصق، وذكرها هنا لا يعني وجود ترخيص أو شراكة مع الجهتين.', 'API and SAE codes describe the specification printed on the label. Their use here does not imply a licence from, or partnership with, either body.')}</p>
    <p>© ${c.updated.slice(0, 4)} ${esc(c.legal[lang])}</p>
  </div>
</footer>`;
}

function quoteDialog(lang) {
  const L = (ar, en) => (lang === 'ar' ? ar : en);
  const f = (id, ar, en, extra = '') => `<label for="${id}">${L(ar, en)}<input id="${id}" name="${id}" maxlength="80" ${extra}></label>`;
  return `<dialog class="quote" id="quote" aria-labelledby="quote-title">
  <div class="quote-head"><h2 id="quote-title">${L('طلب عرض سعر', 'Request a quote')}</h2><button type="button" class="icon-btn" data-close-quote aria-label="${ui.close[lang]}">${icon('close')}</button></div>
  <div class="quote-body">
    <div class="quote-empty" data-quote-empty>
      <p>${L('القائمة فارغة. أضف الزيوت التي تحتاجها، ثم أرسلها إلينا برسالة واحدة.', 'Your list is empty. Add the oils you need, then send them to us in one message.')}</p>
      <div class="quote-quick">${products.map((p) => `<button type="button" data-add="${p.id}">${ltr(p.grade)} <span>${fuelText(lang, p)}، ${packText(lang, p)}</span>${icon('plus')}</button>`).join('').replaceAll('،', lang === 'ar' ? '،' : ',')}</div>
    </div>
    <ul class="quote-list" data-quote-list></ul>
    <form id="quote-form" data-quote-form hidden>
      ${f('q-name', 'الاسم', 'Name', 'required autocomplete="name"')}
      ${f('q-city', 'المدينة', 'City', 'required autocomplete="address-level2"')}
      ${f('q-org', 'اسم الجهة (اختياري)', 'Organisation (optional)', 'autocomplete="organization"')}
      <label for="q-note">${L('ملاحظات (اختياري)', 'Notes (optional)')}<textarea id="q-note" name="q-note" rows="2" maxlength="400"></textarea></label>
      <button class="btn btn-wa" type="submit" value="whatsapp">${icon('whatsapp')}${L('أكمل في واتساب', 'Continue in WhatsApp')}</button>
      <button class="btn btn-line" type="submit" value="email">${icon('mail')}${L('أكمل بالبريد', 'Continue by email')}</button>
      <p class="fine">${L('تفتح لك رسالة جاهزة، ولا يصلنا شيء حتى تضغط إرسال. القائمة محفوظة على جهازك فقط.', 'A ready message opens for you, and nothing reaches us until you press send. The list is stored on your device only.')}</p>
    </form>
  </div>
</dialog>`;
}

export function layout(lang, page) {
  const self = c.origin + url(lang, page.path), alt = (l) => c.origin + url(l, page.path);
  const is404 = page.path === '/404.html';
  const title = page.title[lang], desc = page.desc[lang];
  const og = `${c.origin}/assets/og-${lang}.jpg`;
  const ld = (page.schema ? page.schema(lang) : []).map((o) => `<script type="application/ld+json">${JSON.stringify(o).replaceAll('<', '\\u003c')}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="${page.overlay ? '#06241a' : '#ffffff'}">
<meta name="referrer" content="strict-origin-when-cross-origin">
${is404 ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${self}">
<link rel="alternate" hreflang="ar" href="${alt('ar')}">
<link rel="alternate" hreflang="en" href="${alt('en')}">
<link rel="alternate" hreflang="x-default" href="${alt('ar')}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="VOLIN">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${self}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${lang === 'ar' ? 'ar_SA' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="manifest" href="/site.webmanifest">
${(lang === 'ar' ? ['kufi-bold', 'vazirmatn-ar'] : ['montserrat-800', 'vazirmatn-latin']).map((f) => `<link rel="preload" href="/assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="{{css}}">
<script type="module" src="{{js}}"></script>
<script type="speculationrules">${SPECULATION}</script>
${ld}
</head>
<body class="p-${page.key}" data-lang="${lang}" data-products="${clientData(lang)}" data-wa="${c.whatsapp}" data-mail="${c.email}">
<a class="skip" href="#main">${ui.skip[lang]}</a>
${header(lang, page)}
<main id="main" tabindex="-1">
${page.body(lang)}
</main>
${footer(lang)}
${quoteDialog(lang)}
<div class="toast" role="status" aria-live="polite" data-toast></div>
</body>
</html>
`;
}

export const crumbs = (lang, items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: c.origin + url(lang, path) })),
});
export const organization = (lang) => ({
  '@context': 'https://schema.org', '@type': 'Organization', '@id': c.origin + '/#organization',
  name: 'VOLIN', alternateName: 'فولين', legalName: c.legal[lang], url: c.origin + '/', logo: c.origin + '/assets/icon-512.png',
  telephone: c.phone, email: c.email, vatID: c.vat,
  identifier: [
    { '@type': 'PropertyValue', name: 'Commercial registration (KSA)', value: c.cr },
    { '@type': 'PropertyValue', name: 'Unified number (KSA)', value: c.unified },
  ],
  address: { '@type': 'PostalAddress', streetAddress: `${c.address.street[lang]}, ${c.address.district[lang]}`, addressLocality: c.address.city[lang], postalCode: c.address.postal, addressCountry: 'SA' },
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: c.phone, email: c.email, areaServed: 'SA', availableLanguage: ['ar', 'en'] },
});

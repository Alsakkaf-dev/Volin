import { company as c } from '../data/company.mjs';
import { products, apiNotes } from '../data/products.mjs';
import { ui } from '../data/ui.mjs';
import { LEVELS } from '../lib/match.mjs';
import { esc, url, ltr, txt, pic, plate, icon, wa } from '../lib/html.mjs';
import { crumbs, packText, fuelText } from '../lib/layout.mjs';
import { shelf, compareTable, bottleAlt } from '../lib/parts.mjs';
const L = (lang, ar, en) => (lang === 'ar' ? ar : en);
const A = (path, label) => [label, path];

export const productsPage = {
  path: '/products/', key: 'products',
  title: { ar: 'زيوت محركات VOLIN: المواصفات والمقارنة', en: 'VOLIN engine oils: specifications and comparison' },
  desc: { ar: 'قارن زيوت VOLIN الأربعة: اللزوجة، مستوى API، زيت الأساس وحجم العبوة، واطلب عرض سعر.', en: 'Compare the four VOLIN oils by viscosity, API category, base oil and pack size, and request a quote.' },
  schema: (lang) => [crumbs(lang, [A('/', 'VOLIN'), A('/products/', ui.add && L(lang, 'المنتجات', 'Products'))])],
  body: (lang) => `<div class="wrap page-head"><h1>${L(lang, 'تشكيلة زيوت VOLIN', 'The VOLIN oil range')}</h1><p>${txt(lang, L(lang, 'ابدأ من دليل مركبتك: طابق اللزوجة أولًا، ثم مستوى API. إن لم تكن متأكدًا، استخدم صفحة اختر زيتك.', 'Start with your owner\'s manual: match the viscosity first, then the API category. If you are not sure, use the oil finder.'))}</p></div>
${shelf(lang, 'h2')}
<section class="wrap block" id="compare"><h2>${L(lang, 'مقارنة المواصفات', 'Specifications side by side')}</h2>${compareTable(lang)}
<p class="fine">${L(lang, `عمود «يغطي أيضًا» يذكر مستويات API الأقدم التي يحل هذا المستوى محلها، حسب <a href="https://www.api.org/products-and-services/engine-oil/eolcs-categories-and-classifications/oil-categories" target="_blank" rel="noopener">تصنيف API لزيوت المحركات</a>.`, `"Also covers" lists the earlier API categories this one can replace, according to the <a href="https://www.api.org/products-and-services/engine-oil/eolcs-categories-and-classifications/oil-categories" target="_blank" rel="noopener">API engine oil categories</a>.`)}</p></section>`,
};

export const productPages = products.map((p) => ({
  path: `/products/${p.id}/`, key: 'product',
  title: { ar: `VOLIN ${p.grade} ${p.name.ar} | API ${p.api}، ${p.size} لتر`, en: `VOLIN ${p.grade} ${p.name.en} | API ${p.api}, ${p.size} L` },
  desc: { ar: `${p.lead.ar} عبوة ${p.size} لتر، ${p.base.ar}. شاهد المواصفات واطلب عرض سعر.`, en: `${p.lead.en} ${p.size} L pack, ${p.base.en.toLowerCase()}. See the specification and request a quote.` },
  schema: (lang) => [crumbs(lang, [A('/', 'VOLIN'), A('/products/', L(lang, 'المنتجات', 'Products')), A(`/products/${p.id}/`, `${p.grade} ${fuelText(lang, p)}`)]), {
    '@context': 'https://schema.org', '@type': 'ItemPage', name: `VOLIN ${p.grade}`, url: c.origin + url(lang, `/products/${p.id}/`), inLanguage: lang,
    mainEntity: { '@type': 'ProductModel', name: `VOLIN ${p.grade} ${p.name[lang]}`, brand: { '@type': 'Brand', name: 'VOLIN' }, gtin13: p.gtin, image: `${c.origin}/assets/img/${p.img}-520.webp`, description: p.lead[lang], additionalProperty: [['SAE', p.grade], ['API', p.api]].map(([name, value]) => ({ '@type': 'PropertyValue', name, value })) },
  }],
  body(lang) {
    const other = products.filter((x) => x.id !== p.id);
    const below = LEVELS[p.fuel].slice(0, LEVELS[p.fuel].indexOf(p.api)).reverse().join(', ');
    const spec = [
      [L(lang, 'درجة اللزوجة', 'Viscosity grade'), ltr(`SAE ${p.grade}`)],
      [L(lang, 'مستوى الأداء على الملصق', 'Performance category on the label'), ltr(`API ${p.api}`)],
      [L(lang, 'يغطي أيضًا', 'Also covers'), ltr(below)],
      [L(lang, 'زيت الأساس', 'Base oil'), txt(lang, p.base[lang])],
      [L(lang, 'الاستخدام', 'Use'), L(lang, p.fuel === 'petrol' ? 'محركات البنزين' : 'محركات الديزل رباعية الأشواط', p.fuel === 'petrol' ? 'Petrol engines' : 'Four-stroke diesel engines')],
      [L(lang, 'حجم العبوة', 'Pack size'), packText(lang, p)],
      [L(lang, 'الرقم الشريطي', 'Barcode (GTIN)'), ltr(p.gtin)],
      [L(lang, 'بلد الإنتاج', 'Produced in'), L(lang, 'المملكة العربية السعودية', 'Saudi Arabia')],
    ];
    const ask = L(lang, `السلام عليكم، أطلب الوثائق المتاحة (النشرة الفنية وصحيفة السلامة) لزيت VOLIN ${p.grade} ${fuelText('ar', p)} ${p.size} لتر.`, `Hello, please send the documents available (technical and safety data sheets) for VOLIN ${p.grade} ${fuelText('en', p).toLowerCase()}, ${p.size} L.`);
    return `<section class="prod tone-${p.tone}"><div class="wrap prod-row">
  <div class="prod-copy">
    <nav class="crumbs" aria-label="${L(lang, 'مسار الصفحة', 'Breadcrumb')}"><a href="${url(lang, '/products/')}">${L(lang, 'المنتجات', 'Products')}</a></nav>
    <h1>${plate(p.grade)}<span>${esc(p.name[lang])}</span></h1>
    <p>${txt(lang, p.lead[lang])}</p>
    <ul class="prod-facts"><li><b>${ltr(p.api)}</b>${L(lang, 'مستوى API', 'API category')}</li><li><b>${packText(lang, p)}</b>${L(lang, 'العبوة', 'Pack')}</li><li><b>${fuelText(lang, p)}</b>${L(lang, 'الوقود', 'Fuel')}</li></ul>
    <div class="row"><button class="btn btn-white" type="button" data-add="${p.id}">${icon('plus')}${ui.add[lang]}</button><button class="btn btn-ghost" type="button" data-print>${icon('print')}${L(lang, 'اطبع بطاقة المنتج', 'Print the product card')}</button></div>
  </div>
  ${pic(p.img, { ratio: p.ratio, sizes: '(max-width: 900px) 60vw, 30vw', alt: bottleAlt(lang, p), cls: 'prod-pic', eager: true })}
</div></section>

<section class="wrap block two">
  <div><h2>${L(lang, 'المواصفات', 'Specifications')}</h2><dl class="spec">${spec.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    <p class="fine">${txt(lang, apiNotes[p.api][lang])} ${L(lang, 'المواصفات منقولة من ملصق العبوة.', 'Specifications are taken from the pack label.')}</p></div>
  <div class="fit">
    <h2>${L(lang, 'هل يناسب محركك؟', 'Is it right for your engine?')}</h2>
    <h3 class="yes">${icon('check')}${L(lang, 'يناسبه إذا اجتمع الشرطان', 'Yes, when both are true')}</h3><ul>${p.fits[lang].map((x) => `<li>${txt(lang, x)}</li>`).join('')}</ul>
    <h3 class="not">${icon('no')}${L(lang, 'لا تستخدمه في هذه الحالات', 'Do not use it when')}</h3><ul>${p.avoid[lang].map((x) => `<li>${txt(lang, x)}</li>`).join('')}</ul>
  </div>
</section>

<section class="calc-band"><div class="wrap calc" data-calc data-id="${p.id}" data-size="${p.size}">
  <div><h2>${L(lang, 'كم عبوة تحتاج؟', 'How many packs do you need?')}</h2><p>${L(lang, 'خذ سعة زيت المحرك مع الفلتر من دليل المركبة.', 'Take the engine oil capacity, with filter, from the owner\'s manual.')}</p></div>
  <form data-calc-form>
    <label class="field" for="cap"><span>${L(lang, 'السعة باللتر', 'Capacity in litres')}</span><input id="cap" name="cap" type="number" inputmode="decimal" min="0.5" max="60" step="0.1" value="${p.size === 5 ? 10 : 4.2}" required></label>
    <label class="field" for="cars"><span>${L(lang, 'عدد المركبات', 'Vehicles')}</span><input id="cars" name="cars" type="number" inputmode="numeric" min="1" max="500" step="1" value="1" required></label>
    <output class="calc-out" for="cap cars" data-calc-out></output>
    <button class="btn btn-red" type="submit">${L(lang, 'أضف هذه الكمية', 'Add this quantity')}</button>
  </form>
</div></section>

<section class="wrap block two">
  <div><h2>${L(lang, 'السلامة والتخزين', 'Safety and storage')}</h2><ul class="plain">${(lang === 'ar'
    ? ['انقل العبوة وخزّنها واقفة ومغلقة بإحكام.', 'تجنب ملامسة الزيت المستعمل للجلد لمدة طويلة أو بشكل متكرر.', 'لا تملأ العبوة الفارغة بوقود أو مذيبات، فقد تشتعل بسبب الكهرباء الساكنة.', 'سلّم الزيت المستعمل لجهة تجمعه، ولا تسكبه في الأرض أو الصرف.']
    : ['Carry and store the pack upright and tightly closed.', 'Avoid long or repeated skin contact with used oil.', 'Never fill the empty pack with fuel or solvents: static electricity can ignite them.', 'Hand used oil to a collection point. Never pour it on the ground or down a drain.']).map((x) => `<li>${x}</li>`).join('')}</ul></div>
  <div class="docs"><h2>${L(lang, 'وثائق المنتج', 'Product documents')}</h2><p>${L(lang, 'تحتاج النشرة الفنية أو صحيفة بيانات السلامة للمشتريات أو للورشة؟ اطلبها وسنرسل المتاح منها.', 'Need the technical or safety data sheet for purchasing or for your workshop? Ask and we will send what is available.')}</p><a class="btn btn-line" href="${wa(ask)}" target="_blank" rel="noopener">${icon('whatsapp')}${L(lang, 'اطلب الوثائق', 'Request documents')}</a></div>
</section>

<section class="wrap block others"><h2>${L(lang, 'بقية التشكيلة', 'The rest of the range')}</h2><ul class="mini">${other.map((o) => `<li class="tone-${o.tone}"><a href="${url(lang, `/products/${o.id}/`)}">${pic(o.img, { ratio: o.ratio, sizes: '90px', cls: 'mini-pic' })}<span>${plate(o.grade)}<small>${fuelText(lang, o)}${L(lang, '، ', ', ')}${ltr('API ' + o.api)}</small></span></a></li>`).join('')}</ul></section>`;
  },
}));

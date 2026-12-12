import { products, sae } from '../data/products.mjs';
import { ui } from '../data/ui.mjs';
import { LEVELS, GRADES } from './match.mjs';
import { esc, url, ltr, txt, pic, plate, icon } from './html.mjs';
import { packText, fuelText } from './layout.mjs';

const L = (lang, ar, en) => (lang === 'ar' ? ar : en);
export const addBtn = (lang, p, cls = 'btn btn-line') => `<button class="${cls}" type="button" data-add="${p.id}">${icon('plus')}${ui.add[lang]}</button>`;
export const bottleAlt = (lang, p) => L(lang, `عبوة VOLIN ${p.grade} ${fuelText('ar', p)}، ${packText('ar', p)}`, `VOLIN ${p.grade} ${fuelText('en', p).toLowerCase()} engine oil, ${packText('en', p)} pack`);

export const shelf = (lang, h = 'h3') => `<div class="shelf">
${products.map((p) => `<article class="shelf-item tone-${p.tone}">
  <a class="shelf-link" href="${url(lang, `/products/${p.id}/`)}">
    <${h} class="shelf-name">${plate(p.grade)}<span>${fuelText(lang, p)}<small>${txt(lang, p.base[lang])}</small></span></${h}>
    ${pic(p.img, { ratio: p.ratio, sizes: '(max-width: 700px) 42vw, 22vw', alt: bottleAlt(lang, p), cls: 'shelf-pic' })}
  </a>
  <dl class="shelf-spec"><div><dt>API</dt><dd>${ltr(p.api)}</dd></div><div><dt>${L(lang, 'العبوة', 'Pack')}</dt><dd>${packText(lang, p)}</dd></div></dl>
  ${addBtn(lang, p, 'shelf-add')}
</article>`).join('\n')}
</div>`;

// The same form sits in the home hero (sends you to the finder page) and on the finder page (answers in place).
export function finderForm(lang, { id = 'f', live = false } = {}) {
  const opt = (v, t, on = '') => `<option value="${esc(v)}"${on}>${t}</option>`;
  const unknown = L(lang, 'لا أعرف', "I don't know");
  return `<form class="finder-form" action="${url(lang, '/finder/')}" method="get" ${live ? 'data-finder' : 'data-finder-jump'}>
  <fieldset class="seg"><legend>${L(lang, 'نوع الوقود', 'Fuel')}</legend>
    <label><input type="radio" name="fuel" value="petrol" checked><span>${ui.petrol[lang]}</span></label><label><input type="radio" name="fuel" value="diesel"><span>${ui.diesel[lang]}</span></label></fieldset>
  <label class="field" for="${id}-grade"><span>${L(lang, 'اللزوجة في الدليل', 'Viscosity in the manual')}</span><select id="${id}-grade" name="grade" required>${opt('', L(lang, 'اختر الدرجة', 'Choose a grade'))}${GRADES.petrol.map((g) => opt(g, g)).join('')}</select></label>
  <label class="field" for="${id}-api"><span>${L(lang, 'مستوى API في الدليل', 'API category in the manual')}</span><select id="${id}-api" name="api">${opt('', unknown)}${[...LEVELS.petrol].reverse().map((g) => opt(g, g)).join('')}</select></label>
  <button class="btn btn-red" type="submit">${L(lang, 'اعرض الزيت المناسب', 'Show the matching oil')}</button>
</form>`;
}

export const gradeExplainer = (lang) => {
  const g = Object.entries(sae);
  const cold = (v) => ltr(`${String(v.cold).replace('-', '−')}°C`);
  return `<div class="grade" data-explainer>
  <div class="seg seg-dark" role="group" aria-label="${L(lang, 'اختر درجة اللزوجة', 'Choose a viscosity grade')}">${g.map(([k, v], i) => `<button type="button" dir="ltr" aria-pressed="${!i}" data-g="${k}" data-cold="${String(v.cold).replace('-', '−')}°C" data-min="${v.min}" data-max="${v.max}">${k}</button>`).join('')}</div>
  <p class="grade-big" dir="ltr" aria-live="polite"><span data-w>5W</span><i>-</i><span data-h>30</span></p>
  <div class="grade-notes">
    <div class="grade-cold"><h3>${L(lang, 'الرقم قبل W: التشغيل البارد', 'Before the W: cold starting')}</h3><p>${L(lang, `يُختبر جريان الزيت في البرد عند <b data-t-cold>${cold(g[0][1])}</b>. كلما صغر الرقم، وصل الزيت إلى أجزاء المحرك أسرع في البرد.`, `Cold flow is tested at <b data-t-cold>${cold(g[0][1])}</b>. The smaller the number, the sooner the oil reaches the engine parts in the cold.`)}</p></div>
    <div class="grade-hot"><h3>${L(lang, 'الرقم الأخير: عند حرارة العمل', 'The last number: at working temperature')}</h3><p>${L(lang, `لزوجة الزيت عند ${ltr('100°C')} بين <b data-t-min>${ltr(g[0][1].min)}</b> وأقل من <b data-t-max>${ltr(g[0][1].max)}</b> ${ltr('mm²/s')}. كلما كبر الرقم، كان غشاء الزيت أثخن.`, `At 100°C the viscosity is from <b data-t-min>${g[0][1].min}</b> to below <b data-t-max>${g[0][1].max}</b> mm²/s. The larger the number, the thicker the oil film.`)}</p></div>
  </div>
  <p class="fine">${L(lang, `هذه حدود مواصفة ${ltr('SAE J300')} لدرجات اللزوجة، وليست نتائج فحص لزيوت VOLIN. الدرجة المناسبة لمحركك هي المكتوبة في دليله، في الصيف والشتاء.`, 'These are the SAE J300 limits for the grades, not test results for VOLIN oils. The right grade for your engine is the one in its manual, summer and winter.')}</p>
</div>`;
};

export const faqItems = (lang) => [
  [L(lang, 'كيف أعرف الزيت المناسب لسيارتي؟', 'How do I know which oil my car needs?'),
    L(lang, 'افتح دليل المركبة على صفحة زيت المحرك. ستجد درجة لزوجة مثل 5W-30 ومستوى مثل API SN. أدخلهما في صفحة «اختر زيتك» وستعرف إن كان في تشكيلتنا زيت يطابقهما.', 'Open the engine oil page of your owner\'s manual. It lists a viscosity grade such as 5W-30 and a category such as API SN. Enter both on the "Find your oil" page to see whether one of our oils matches.')],
  [L(lang, 'هل أستخدم زيتًا أثقل لأن الصيف حار؟', 'Should I use a thicker oil because summers are hot?'),
    L(lang, 'لا تغيّر الدرجة من نفسك. بعض الأدلة تذكر أكثر من درجة حسب حرارة الجو، فاختر منها فقط. الزيت الأثقل مما صُمم له المحرك قد يبطئ وصوله إلى الأجزاء عند التشغيل.', 'Do not change the grade on your own. Some manuals list more than one grade by outside temperature, so choose only from those. Oil thicker than the engine was designed for can reach its parts more slowly at start-up.')],
  [L(lang, 'ما الفرق بين الزيت التخليقي والمعدني؟', 'What is the difference between synthetic and mineral oil?'),
    L(lang, 'الفرق في زيت الأساس. المعدني يُكرَّر من النفط الخام، والتخليقي يُصنَّع بمعالجة أعمق ليكون أكثر تجانسًا. إن اشترط دليل المركبة زيتًا تخليقيًا فالتزم به.', 'The base oil. Mineral base oil is refined from crude; synthetic base oil is processed further so that it is more uniform. If the manual requires a synthetic oil, follow it.')],
  [L(lang, 'متى أغيّر الزيت؟', 'When should I change the oil?'),
    L(lang, 'حسب المدة أو المسافة المذكورة في دليل المركبة، أيهما أسبق. القيادة الشاقة، مثل الغبار وسحب المقطورات والمشاوير القصيرة المتكررة، لها عادة فترة أقصر في الدليل نفسه.', 'At the time or distance given in the owner\'s manual, whichever comes first. Severe use, such as dust, towing and frequent short trips, usually has a shorter interval in the same manual.')],
  [L(lang, 'كم السعر؟ وهل يوجد بيع بالجملة؟', 'What does it cost, and do you sell wholesale?'),
    L(lang, 'الأسعار تُرسل في عرض سعر حسب الصنف والكمية والمدينة. أضف الزيوت إلى «طلب عرض سعر» وأرسلها عبر واتساب، سواء كانت عبوة واحدة أو طلبية جملة.', 'Prices are sent as a quote based on the product, quantity and city. Add the oils to "Request a quote" and send the list on WhatsApp, whether it is a single bottle or a wholesale order.')],
];
export const faq = (lang) => `<div class="faq">${faqItems(lang).map(([q, a]) => `<details name="faq"><summary>${txt(lang, q)}</summary><p>${txt(lang, a)}</p></details>`).join('')}</div>`;
export const faqSchema = (lang) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItems(lang).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

// On phones each row becomes a card. The roles keep it a table for screen readers when its display changes.
export const compareTable = (lang, current) => {
  const t = [L(lang, 'الزيت', 'Oil'), L(lang, 'الوقود', 'Fuel'), L(lang, 'مستوى API', 'API category'), L(lang, 'يغطي أيضًا', 'Also covers'), L(lang, 'زيت الأساس', 'Base oil'), L(lang, 'العبوة', 'Pack')];
  const td = (i, v) => `<td role="cell" data-th="${t[i]}">${v}</td>`;
  return `<div class="scroll" tabindex="0" role="region" aria-label="${L(lang, 'جدول مقارنة الزيوت', 'Oil comparison table')}"><table class="compare" role="table">
<thead role="rowgroup"><tr role="row">${t.map((x) => `<th scope="col" role="columnheader">${x}</th>`).join('')}</tr></thead>
<tbody role="rowgroup">${products.map((p) => `<tr role="row" class="tone-${p.tone}"${p.id === current ? ' aria-current="true"' : ''}><th scope="row" role="rowheader"><a href="${url(lang, `/products/${p.id}/`)}">${plate(p.grade)}</a></th>${td(1, fuelText(lang, p))}${td(2, ltr(p.api))}${td(3, ltr(LEVELS[p.fuel].slice(0, LEVELS[p.fuel].indexOf(p.api)).reverse().join(', ')))}${td(4, txt(lang, p.base[lang]))}${td(5, packText(lang, p))}</tr>`).join('')}</tbody></table></div>`;
};

export const registry = (lang, c, full = false) => {
  const copy = (v, label) => `<button class="icon-btn" type="button" data-copy="${v}" aria-label="${L(lang, 'نسخ', 'Copy')} ${label}">${icon('copy')}</button>`;
  const row = (t, v, cp) => `<div><dt>${t}</dt><dd>${cp ? `<span class="num">${ltr(v)}</span>${copy(v, t)}` : `<span>${txt(lang, v)}</span>`}</dd></div>`;
  return `<dl class="registry">
  ${row(L(lang, 'الاسم التجاري', 'Trade name'), c.legal[lang])}
  ${row(L(lang, 'السجل التجاري', 'Commercial registration'), c.cr, true)}
  ${row(L(lang, 'الرقم الموحد للمنشأة', 'Unified establishment number'), c.unified, true)}
  ${row(L(lang, 'الرقم الضريبي', 'VAT number'), c.vat, true)}
  ${full ? row(L(lang, 'العلامة التجارية', 'Brand'), L(lang, 'VOLIN (فولين)', 'VOLIN (فولين)')) : ''}
  ${row(L(lang, 'المقر', 'Head office'), c.address[lang])}
</dl>`;
};

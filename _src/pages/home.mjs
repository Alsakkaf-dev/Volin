import { company as c } from '../data/company.mjs';
import { url, txt, pic, icon, wa, ltr } from '../lib/html.mjs';
import { organization } from '../lib/layout.mjs';
import { shelf, finderForm, gradeExplainer, faq, faqSchema, registry } from '../lib/parts.mjs';

const copy = {
  ar: {
    h1: 'الزيت الصحيح يبدأ من رقم',
    lead: 'زيوت محركات VOLIN للبنزين والديزل، تُنتج في المملكة العربية السعودية من زيوت أساس بكر، ولزوجتها ومستوى أدائها مكتوبان على ملصق كل عبوة.',
    cta: 'شاهد الزيوت الأربعة', ask: 'ماذا كُتب في دليل مركبتك؟', lineup: 'عبوات VOLIN الأربع: ‎10W-30 و5W-30 و20W-50 للبنزين، و20W-50 للديزل',
    shelfH: 'أربعة زيوت، ولكل زيت محركه', shelfP: 'ثلاثة لمحركات البنزين في عبوة لتر، وواحد لمحركات الديزل في عبوة 5 لتر.', shelfA: 'قارن المواصفات',
    gradeH: 'ماذا يعني الرقم على العبوة؟',
    packH: 'قبل أن تصبّ، اقرأ العبوة', packP: 'أربعة أشياء على الملصق تخبرك إن كان هذا هو الزيت الذي طلبه صانع محركك.',
    pack: [['اللزوجة', 'تطابق الدرجة المكتوبة في الدليل تمامًا.'], ['مستوى API', 'يساوي المستوى المطلوب أو أحدث منه في الفئة نفسها.'], ['رقم التشغيلة والتواريخ', 'مطبوعة على العبوة وواضحة، والصلاحية سارية.'], ['الغطاء', 'محكم الإغلاق ولا تظهر عليه آثار فتح.']],
    packA: 'شاهد مكان كل معلومة على العبوة',
    bizH: 'توريد للورش والموزعين والأساطيل', bizP: 'اجمع الأصناف والكميات في طلب واحد، واختر العبوة أو الكرتون، وأرسله إلى فريق المبيعات عبر واتساب أو البريد.', bizA: 'كيف نعمل مع الأعمال', bizB: 'تحدث مع المبيعات',
    coH: 'شركة سعودية بسجل واضح', coP: 'VOLIN هي العلامة التجارية لشركة قمم البعد الجديد التجارية، ومقرها جدة. هذه بياناتنا النظامية كما تحتاجها للفاتورة أو لفتح حساب مورد.', coA: 'اعرف أكثر عن الشركة',
    faqH: 'أسئلة تصلنا كثيرًا',
  },
  en: {
    h1: 'The right oil starts with a number',
    lead: 'VOLIN petrol and diesel engine oils are produced in Saudi Arabia from virgin base oils, with the viscosity grade and performance category stated on every label.',
    cta: 'See the four oils', ask: 'What does your owner\'s manual say?', lineup: 'The four VOLIN packs: 10W-30, 5W-30 and 20W-50 for petrol, and 20W-50 for diesel',
    shelfH: 'Four oils, each for its own engine', shelfP: 'Three for petrol engines in 1 litre bottles, and one for diesel engines in a 5 litre pack.', shelfA: 'Compare specifications',
    gradeH: 'What does the number on the pack mean?',
    packH: 'Read the pack before you pour', packP: 'Four things on the label tell you whether this is the oil your engine maker asked for.',
    pack: [['Viscosity grade', 'Exactly the grade written in the manual.'], ['API category', 'The same as the one requested, or newer in the same family.'], ['Batch number and dates', 'Printed clearly on the pack, and still in date.'], ['The cap', 'Tightly closed, with no sign of having been opened.']],
    packA: 'See where each one is on the pack',
    bizH: 'Supply for workshops, distributors and fleets', bizP: 'Put the products and quantities in one request, by bottle or carton, and send it to our sales team by WhatsApp or email.', bizA: 'How we work with businesses', bizB: 'Talk to sales',
    coH: 'A Saudi company with its records in the open', coP: "VOLIN is the brand of Qimam Al-Bu'd Al-Jadeed Trading Company, based in Jeddah. These are our registration details, ready for your invoice or supplier account.", coA: 'More about the company',
    faqH: 'Questions we hear often',
  },
};
export default {
  path: '/', key: 'home', overlay: true,
  title: { ar: 'VOLIN فولين | زيوت محركات البنزين والديزل في السعودية', en: 'VOLIN | Petrol and diesel engine oils in Saudi Arabia' },
  desc: {
    ar: 'زيوت محركات VOLIN من شركة قمم البعد الجديد التجارية في جدة: 5W-30 و10W-30 و20W-50 للبنزين و20W-50 للديزل. اختر الزيت من رقم دليل مركبتك واطلب عرض سعر.',
    en: "VOLIN engine oils from Qimam Al-Bu'd Al-Jadeed Trading Company, Jeddah: 5W-30, 10W-30 and 20W-50 for petrol and 20W-50 for diesel. Match your manual and request a quote.",
  },
  schema: (lang) => [organization(lang), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'VOLIN', alternateName: 'فولين', url: c.origin + '/', inLanguage: ['ar', 'en'] }, faqSchema(lang)],
  body(lang) {
    const t = copy[lang];
    return `<section class="hero">
  <div class="stage" aria-hidden="true">${pic('stage', { sizes: '100vw', eager: true })}<video muted loop playsinline preload="none" width="2560" height="1440" data-src="/assets/media/stage.mp4"></video></div>
  <div class="wrap hero-row">
    <div class="hero-copy"><h1>${t.h1}</h1><p>${txt(lang, t.lead)}</p><div class="row"><a class="btn btn-ghost" href="${url(lang, '/products/')}">${t.cta}${icon('arrow', 'flip')}</a><button class="film-btn" type="button" data-film hidden aria-label="${lang === 'ar' ? 'أوقف حركة الخلفية' : 'Pause the background film'}">${icon('pause')}</button></div></div>
    ${pic('lineup', { sizes: '(max-width: 900px) 96vw, 54vw', alt: t.lineup, cls: 'hero-lineup', eager: true })}
  </div>
  <div class="wrap hero-finder"><h2>${t.ask}</h2>${finderForm(lang, { id: 'h' })}</div>
</section>

<section class="range">
  <div class="wrap head-split"><div><h2>${t.shelfH}</h2><p>${t.shelfP}</p></div><a class="more" href="${url(lang, '/products/')}#compare">${t.shelfA}${icon('arrow', 'flip')}</a></div>
  ${shelf(lang)}
</section>

<section class="road">
  ${pic('road', { sizes: '100vw', cls: 'road-pic' })}
  <div class="wrap"><h2>${t.gradeH}</h2>${gradeExplainer(lang)}</div>
</section>

<section class="pack wrap">
  ${pic('pour', { sizes: '(max-width: 900px) 100vw, 46vw', cls: 'pack-pic' })}
  <div class="pack-copy"><h2>${t.packH}</h2><p>${t.packP}</p>
    <ul class="checks">${t.pack.map(([a, b]) => `<li>${icon('check')}<div><h3>${txt(lang, a)}</h3><p>${txt(lang, b)}</p></div></li>`).join('')}</ul>
    <a class="more" href="${url(lang, '/quality/')}">${t.packA}${icon('arrow', 'flip')}</a></div>
</section>

<section class="biz">
  ${pic('truck', { sizes: '100vw', cls: 'biz-pic' })}
  <div class="wrap"><div class="biz-copy"><h2>${t.bizH}</h2><p>${t.bizP}</p><div class="row"><a class="btn btn-red" href="${url(lang, '/business/')}">${t.bizA}</a><a class="btn btn-ghost" href="${wa()}" target="_blank" rel="noopener">${icon('whatsapp')}${t.bizB}</a></div></div></div>
</section>

<section class="company"><div class="wrap company-grid">
  <div><h2>${t.coH}</h2><p>${txt(lang, t.coP)}</p><a class="more" href="${url(lang, '/about/')}">${t.coA}${icon('arrow', 'flip')}</a></div>
  ${registry(lang, c)}
</div></section>

<section class="questions wrap"><h2>${t.faqH}</h2>${faq(lang)}</section>`;
  },
};

import { company as c } from '../data/company.mjs';
import { products } from '../data/products.mjs';
import { url, txt, pic, icon, wa, ltr, esc, plate } from '../lib/html.mjs';
import { organization } from '../lib/layout.mjs';
import { shelf, finderForm, gradeExplainer, faq, faqSchema, registry } from '../lib/parts.mjs';

const copy = {
  ar: {
    h1: 'الزيت الصحيح يبدأ من رقم',
    lead: 'زيوت محركات VOLIN للبنزين والديزل، تُنتج في المملكة العربية السعودية من زيوت أساس بكر، ولزوجتها ومستوى أدائها مكتوبان على ملصق كل عبوة.',
    cta: 'شاهد الزيوت الأربعة', ask: 'ماذا كُتب في دليل مركبتك؟', lineup: 'عبوات VOLIN الأربع: ‎10W-30 و5W-30 و20W-50 للبنزين، و20W-50 للديزل',
    watch: 'شاهد الإعلان بالصوت', rail: 'فصول الفيلم', pause: 'أوقف الفيلم', parts: ['القطرة', '5W', '30', 'الزيوت', 'رقمك'],
    caps: ['لكل محرّك رقم', 'الرقم الأول، للتشغيل على البارد', 'الرقم الثاني، لحرارة التشغيل', 'اعرف رقم محرّكك'], go: 'إلى', film: 'إعلان VOLIN: الزيت الصحيح يبدأ من رقم', close: 'أغلق الإعلان',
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
    watch: 'Watch with sound', rail: 'Chapters of the film', pause: 'Pause the film', parts: ['The drop', '5W', '30', 'The oils', 'Your oil'],
    caps: ['Every engine has a number', 'The first number, for cold starts', 'The second number, for operating heat', 'Know your engine\'s number'], go: 'Go to', film: 'VOLIN film: the right oil starts with a number', close: 'Close the film',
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

// The hero film is the ad without its burned-in words: render frames 22 to 539, 21.6 seconds, looping.
// The page writes the words itself, in its own language and in time with the picture. Times are seconds into that film.
const FPS = 24, START = 22;
const at = (frame) => +((frame - START) / FPS).toFixed(3);
const PARTS = [[22, 120], [120, 180], [180, 240], [240, 480], [480, 540]];
const MEDIA = '/assets/media/';
// [file, codecs, media query]. The browser code takes the first one this device can play.
export const FILM = {
  hero: [
    ['film-sq.av1.mp4', 'av01.0.04M.10', '(max-width: 900px)'], ['film-sq.hevc.mp4', 'hvc1.2.4.L90.B0', '(max-width: 900px)'], ['film-sq.h264.mp4', 'avc1.64001f', '(max-width: 900px)'],
    ['film.av1.mp4', 'av01.0.08M.10'], ['film.hevc.mp4', 'hvc1.2.4.L120.B0'], ['film.h264.mp4', 'avc1.640029'],
  ],
  ad: [['ad.av1.mp4', 'av01.0.08M.10, mp4a.40.2'], ['ad.hevc.mp4', 'hvc1.2.4.L120.B0, mp4a.40.2'], ['ad.h264.mp4', 'avc1.640029, mp4a.40.2']],
};
const sources = (list) => list.map(([f, codecs, media]) => `<source data-src="${MEDIA}${f}" type='video/mp4; codecs="${codecs}"'${media ? ` media="${media}"` : ''}>`).join('');
const poster = () => {
  const set = (name, w, ext) => w.map((x) => `/assets/img/${name}-${x}.${ext} ${x}w`).join(', ');
  return `<picture>
    <source media="(max-width: 900px)" type="image/avif" srcset="${set('film-sq', [720, 1080], 'avif')}" sizes="100vw">
    <source media="(max-width: 900px)" type="image/webp" srcset="${set('film-sq', [720, 1080], 'webp')}" sizes="100vw">
    <source type="image/avif" srcset="${set('film', [960, 1920], 'avif')}" sizes="92vw">
    <img src="/assets/img/film-1920.webp" srcset="${set('film', [960, 1920], 'webp')}" sizes="92vw" width="1920" height="1080" alt="" fetchpriority="high" decoding="async"></picture>`;
};
function chapters(lang, t) {
  const cap = (from, to, inner, cls = '') => `<p class="cap${cls}" data-cap data-from="${at(from)}" data-to="${at(to)}">${inner}</p>`;
  const words = (eyebrow, text) => `${eyebrow ? `<b dir="ltr">${eyebrow}</b>` : ''}<span>${text}</span>`;
  const caps = [
    cap(60, 116, words('', t.caps[0])),
    cap(124, 176, words('5W', t.caps[1])),
    cap(184, 236, words('30', t.caps[2])),
    ...products.map((p, i) => cap(246 + 60 * i, 294 + 60 * i, `<a href="${url(lang, `/products/${p.id}/`)}">${plate(p.grade)}<span>${esc(p.name[lang])}</span>${icon('arrow', 'flip')}</a>`, ` tone-${p.tone}`)),
    cap(486, 526, `<a href="#hero-finder"><span>${t.caps[3]}</span>${icon('arrow', 'down')}</a>`),
  ];
  const parts = PARTS.map(([a, b], i) => `<li><button type="button" data-seek="${at(a)}" data-to="${at(b)}" aria-label="${t.go} ${t.parts[i]}"><span><small>0${i + 1}</small> ${t.parts[i]}</span><i></i></button></li>`);
  return `<div class="chapters">
      <div class="now">${caps.join('')}</div>
      <div class="rail-row"><ol class="rail" aria-label="${t.rail}">${parts.join('')}</ol><button class="film-btn" type="button" data-film aria-label="${t.pause}">${icon('pause')}</button></div>
    </div>`;
}
const videoSchema = (lang) => ({
  '@context': 'https://schema.org', '@type': 'VideoObject',
  name: lang === 'ar' ? 'إعلان VOLIN: الزيت الصحيح يبدأ من رقم' : 'VOLIN film: the right oil starts with a number',
  description: lang === 'ar'
    ? 'فيلم إعلاني مدته 25 ثانية يشرح رقمي اللزوجة على عبوة زيت المحرك، الرقم الأول للتشغيل على البارد والثاني لحرارة التشغيل، ثم يعرض زيوت VOLIN الأربعة.'
    : 'A 25 second film that explains the two numbers of an engine oil grade, the first for cold starts and the second for operating heat, then shows the four VOLIN oils.',
  thumbnailUrl: [`${c.origin}/assets/img/ad-1920.jpg`],
  uploadDate: '2026-12-16T00:00:00+03:00',
  duration: 'PT25S',
  contentUrl: `${c.origin}${MEDIA}ad.h264.mp4`,
  inLanguage: lang,
  publisher: { '@id': c.origin + '/#organization' },
});

export default {
  path: '/', key: 'home', overlay: true,
  title: { ar: 'VOLIN فولين | زيوت محركات البنزين والديزل في السعودية', en: 'VOLIN | Petrol and diesel engine oils in Saudi Arabia' },
  desc: {
    ar: 'زيوت محركات VOLIN من شركة قمم البعد الجديد التجارية في جدة: 5W-30 و10W-30 و20W-50 للبنزين و20W-50 للديزل. اختر الزيت من رقم دليل مركبتك واطلب عرض سعر.',
    en: "VOLIN engine oils from Qimam Al-Bu'd Al-Jadeed Trading Company, Jeddah: 5W-30, 10W-30 and 20W-50 for petrol and 20W-50 for diesel. Match your manual and request a quote.",
  },
  schema: (lang) => [organization(lang), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'VOLIN', alternateName: 'فولين', url: c.origin + '/', inLanguage: ['ar', 'en'] }, videoSchema(lang), faqSchema(lang)],
  body(lang) {
    const t = copy[lang];
    return `<section class="hero" data-hero>
  <div class="wrap hero-row">
    <div class="film" aria-hidden="true">${poster()}<video muted loop playsinline preload="none" width="1920" height="1080" disablepictureinpicture disableremoteplayback tabindex="-1">${sources(FILM.hero)}</video></div>
    <div class="hero-copy">
      <h1>${t.h1}</h1><p>${txt(lang, t.lead)}</p>
      <div class="row"><a class="btn btn-ghost" href="${url(lang, '/products/')}">${t.cta}${icon('arrow', 'flip')}</a><button class="btn btn-gold" type="button" data-theater>${icon('play')}${t.watch}</button></div>
      ${chapters(lang, t)}
    </div>
  </div>
  <div class="wrap hero-finder" id="hero-finder"><h2>${t.ask}</h2>${finderForm(lang, { id: 'h' })}</div>
</section>
<dialog class="theater" id="theater" aria-label="${t.film}">
  <button class="theater-close" type="button" data-close-theater aria-label="${t.close}">${icon('close')}</button>
  <video controls playsinline preload="none" width="1920" height="1080" poster="/assets/img/ad-1920.webp">${sources(FILM.ad)}</video>
</dialog>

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

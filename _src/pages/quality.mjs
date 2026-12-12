import { products } from '../data/products.mjs';
import { txt, wa, icon, pic, ltr, url } from '../lib/html.mjs';
import { crumbs } from '../lib/layout.mjs';
import { bottleAlt } from '../lib/parts.mjs';
const L = (lang, ar, en) => (lang === 'ar' ? ar : en);
const points = {
  ar: [
    ['درجة اللزوجة', 'الشريط العريض المكتوب عليه 10W-30. هذه أول معلومة تطابقها مع دليل المركبة.'],
    ['رقم التشغيلة والتواريخ', 'رقم التشغيلة BATCH، وتاريخ الإنتاج PRO، وتاريخ الانتهاء EXP. اذكرها لنا إن كان لديك سؤال عن عبوة بعينها.'],
    ['نوع الزيت', 'كلمة VIRGIN تعني أن الزيت معدني من زيت أساس بكر غير معاد تكريره. على عبوة 5W-30 تجد كلمة SYNTHETIC للزيت التخليقي.'],
    ['حجم العبوة', 'لتر واحد لزيوت البنزين، و5 لتر لزيت الديزل.'],
    ['الغطاء', 'محكم الإغلاق ولا تظهر عليه آثار فتح. لا تشترِ عبوة مفتوحة أو فيها تسرب.'],
  ],
  en: [
    ['Viscosity grade', 'The wide band that reads 10W-30. This is the first thing to match with your manual.'],
    ['Batch number and dates', 'BATCH is the batch number, PRO the production date and EXP the expiry date. Quote them if you have a question about a specific pack.'],
    ['Type of oil', 'VIRGIN means a mineral oil made from virgin, not re-refined, base oil. The 5W-30 bottle says SYNTHETIC instead.'],
    ['Pack size', '1 litre for the petrol oils and 5 litres for the diesel oil.'],
    ['The cap', 'Tightly closed, with no sign of having been opened. Do not buy a pack that is open or leaking.'],
  ],
};
export default {
  path: '/quality/', key: 'quality',
  title: { ar: 'كيف تقرأ عبوة زيت VOLIN وتتأكد منها', en: 'How to read and check a VOLIN oil pack' },
  desc: { ar: 'دليل مصور لملصق عبوة VOLIN: اللزوجة، مستوى API، رقم التشغيلة وتواريخ الإنتاج والانتهاء، وطريقة التخزين.', en: 'An illustrated guide to the VOLIN label: viscosity, API category, batch number, production and expiry dates, and storage.' },
  schema: (lang) => [crumbs(lang, [['VOLIN', '/'], [L(lang, 'اقرأ العبوة', 'Read the pack'), '/quality/']])],
  body(lang) {
    const p = products[1];
    const report = L(lang, 'السلام عليكم، لدي ملاحظة على عبوة VOLIN.\nالزيت واللزوجة: \nرقم التشغيلة BATCH: \nمكان الشراء: \nالملاحظة: ', 'Hello, I have a concern about a VOLIN pack.\nOil and grade: \nBATCH number: \nWhere I bought it: \nWhat I noticed: ');
    return `<section class="label"><div class="wrap label-row">
  <div class="label-copy"><h1>${L(lang, 'اقرأ العبوة قبل أن تصبّها', 'Read the pack before you pour it')}</h1><p>${L(lang, 'كل ما تحتاجه لتتأكد من الزيت مطبوع على العبوة. كل رقم في القائمة يقابله الرقم نفسه على الصورة.', 'Everything you need to check the oil is printed on the pack. Each number in the list has the same number on the picture.')}</p></div>
  <ol class="points">${points[lang].map(([a, b], i) => `<li data-point="${i + 1}" tabindex="0"><h2>${a}</h2><p>${txt(lang, b)}</p></li>`).join('')}</ol>
  <figure class="label-fig">${pic(p.img, { ratio: p.ratio, sizes: '(max-width: 900px) 70vw, 34vw', alt: bottleAlt(lang, p), cls: 'label-pic', eager: true })}${points[lang].map((_, i) => `<span class="dot dot-${i + 1}" data-dot="${i + 1}" aria-hidden="true">${i + 1}</span>`).join('')}</figure>
</div></section>
<section class="wrap block two">
  <div><h2>${L(lang, 'وعلى ظهر العبوة: مستوى API', 'On the back: the API category')}</h2><p>${txt(lang, L(lang, 'الحرف الأول يحدد نوع المحرك: S لمحركات البنزين وC لمحركات الديزل. والحرف الثاني يحدد الجيل، فكلما تقدم في الأبجدية كان المستوى أحدث.', 'The first letter tells you the engine type: S for petrol engines and C for diesel engines. The second gives the generation, so a later letter is a newer category.'))}</p>
    <ul class="levels"><li><b>${ltr('API SN')}</b>${ltr('5W-30')}</li><li><b>${ltr('API SL')}</b>${L(lang, `<span>${ltr('10W-30')} و${ltr('20W-50')} بنزين</span>`, '<span>10W-30 and 20W-50 petrol</span>')}</li><li><b>${ltr('API CH-4')}</b>${L(lang, `<span>${ltr('20W-50')} ديزل</span>`, '<span>20W-50 diesel</span>')}</li></ul></div>
  <div><h2>${L(lang, 'هل شككت في عبوة؟', 'Not sure about a pack?')}</h2><p>${L(lang, 'إن لاحظت ملصقًا مختلفًا أو تواريخ غير واضحة أو غطاء مفتوحًا، لا تستخدم الزيت. صوّر العبوة ورقم التشغيلة وأرسلهما إلينا مع اسم مكان الشراء.', 'If the label looks different, the dates are unclear or the cap has been opened, do not use the oil. Send us a photo of the pack and its batch number, with the name of the shop.')}</p><a class="btn btn-line" href="${wa(report)}" target="_blank" rel="noopener">${icon('whatsapp')}${L(lang, 'أرسل ملاحظة عن عبوة', 'Report a pack')}</a></div>
</section>
<section class="mist"><div class="wrap block rules"><h2>${L(lang, 'بعد الشراء', 'After you buy')}</h2><div class="cols">
  <div><h3>${L(lang, 'التخزين', 'Storage')}</h3><p>${L(lang, 'خزّن العبوة واقفة ومغلقة، بعيدًا عن الشمس المباشرة ومصادر اللهب. لا تتركها في السيارة بعد فتحها.', 'Keep the pack upright and closed, away from direct sun and flames. Do not leave it in the car once opened.')}</p></div>
  <div><h3>${L(lang, 'العبوة الفارغة', 'The empty pack')}</h3><p>${L(lang, 'مخصصة لاستخدام واحد. لا تملأها بوقود أو مذيبات، فقد تشتعل بسبب الكهرباء الساكنة.', 'It is for single use. Do not fill it with fuel or solvents: static electricity can ignite them.')}</p></div>
  <div><h3>${L(lang, 'الزيت المستعمل', 'Used oil')}</h3><p>${L(lang, 'سلّمه لورشة أو جهة تجمعه. لا تسكبه في الأرض أو الصرف، واغسل يديك بعد ملامسته.', 'Take it to a workshop or collection point. Never pour it on the ground or down a drain, and wash your hands after contact.')}</p></div>
</div><a class="more" href="${url(lang, '/finder/')}">${L(lang, 'طابق العبوة مع دليل مركبتك', 'Match the pack with your manual')}${icon('arrow', 'flip')}</a></div></section>`;
  },
};

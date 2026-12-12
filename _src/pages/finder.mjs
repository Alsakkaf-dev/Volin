import { txt, wa, icon, pic, ltr } from '../lib/html.mjs';
import { crumbs } from '../lib/layout.mjs';
import { finderForm } from '../lib/parts.mjs';
const L = (lang, ar, en) => (lang === 'ar' ? ar : en);
export default {
  path: '/finder/', key: 'finder',
  title: { ar: 'اختر زيت محركك من دليل المركبة | VOLIN', en: 'Find your engine oil from the manual | VOLIN' },
  desc: { ar: 'أدخل اللزوجة ومستوى API من دليل مركبتك، واعرف فورًا إن كان في تشكيلة VOLIN زيت يطابقهما.', en: 'Enter the viscosity and API category from your manual and see at once whether a VOLIN oil matches both.' },
  schema: (lang) => [crumbs(lang, [['VOLIN', '/'], [L(lang, 'اختر زيتك', 'Find your oil'), '/finder/']])],
  body(lang) {
    const ask = L(lang, 'السلام عليكم، أحتاج مساعدة في اختيار زيت المحرك.\nالمركبة (النوع والموديل والسنة): \nالمحرك (بنزين أو ديزل، والسعة): ', 'Hello, I need help choosing an engine oil.\nVehicle (make, model, year): \nEngine (petrol or diesel, size): ');
    return `<section class="find"><div class="wrap">
  <div class="find-head"><h1>${L(lang, 'اختر زيت محركك', 'Find your engine oil')}</h1><p>${txt(lang, L(lang, 'معلومتان من دليل المركبة تكفيان. إن لم يكن الزيت المطلوب في تشكيلتنا، ستخبرك الصفحة بذلك بوضوح.', 'Two entries from the owner\'s manual are enough. If the oil you need is not in our range, this page tells you so.'))}</p></div>
  ${finderForm(lang, { live: true })}
  <div class="find-result" data-finder-result aria-live="polite"><noscript><p>${L(lang, 'النتيجة الفورية تحتاج تشغيل JavaScript. يمكنك المقارنة يدويًا في جدول المنتجات.', 'The instant result needs JavaScript. You can compare by hand in the products table.')}</p></noscript></div>
</div></section>
<section class="wrap block two where">
  <div><h2>${L(lang, 'أين أجد اللزوجة ومستوى API؟', 'Where do I find the grade and category?')}</h2>
    <ol class="plain"><li>${L(lang, 'دليل المركبة: ابحث عن «زيت المحرك» أو Engine oil في فصل الصيانة أو المواصفات.', 'The owner\'s manual: look for "Engine oil" in the maintenance or specifications chapter.')}</li><li>${L(lang, 'غطاء تعبئة الزيت: كثير من الصانعين يطبعون عليه درجة اللزوجة.', 'The oil filler cap: many makers print the viscosity grade on it.')}</li><li>${L(lang, 'موقع صانع المركبة: معظمهم ينشر نسخة من الدليل.', 'The vehicle maker\'s website: most publish a copy of the manual.')}</li></ol>
    <p>${L(lang, 'لم تجدهما؟ أرسل لنا نوع المركبة وموديلها وسنتها، وسنساعدك في قراءة المطلوب.', 'Still not sure? Send us the make, model and year, and we will help you read the requirement.')}</p>
    <a class="btn btn-wa" href="${wa(ask)}" target="_blank" rel="noopener">${icon('whatsapp')}${L(lang, 'اسأل عبر واتساب', 'Ask on WhatsApp')}</a></div>
  ${pic('dipstick', { sizes: '(max-width: 900px) 100vw, 46vw', cls: 'where-pic' })}
</section>
<section class="wrap block rules"><h2>${L(lang, 'كيف نحكم بالتطابق؟', 'How we decide on a match')}</h2><div class="cols">
  <div><h3>${L(lang, 'اللزوجة تتطابق تمامًا', 'The grade must be identical')}</h3><p>${L(lang, `إن طلب الدليل ${ltr('0W-20')} فلا نقترح ${ltr('5W-30')} بديلًا.`, 'If the manual asks for 0W-20, we do not offer 5W-30 in its place.')}</p></div>
  <div><h3>${L(lang, 'المستوى يساوي المطلوب أو أحدث', 'The category is equal or newer')}</h3><p>${L(lang, `زيت بمستوى ${ltr('API SN')} يحل محل ${ltr('SM')} و${ltr('SL')}، والعكس غير صحيح.`, 'An API SN oil can replace SM and SL. The reverse is not true.')}</p></div>
  <div><h3>${L(lang, 'اعتمادات الصانع لها الأولوية', 'Vehicle maker approvals come first')}</h3><p>${L(lang, 'إن اشترط الدليل رقم اعتماد خاصًا من الصانع، فاستخدم زيتًا يحمله على ملصقه.', 'If the manual requires a specific approval number, use an oil that carries it on the label.')}</p></div>
</div></section>`;
  },
};

import { products } from '../data/products.mjs';
import { txt, wa, icon, pic, url } from '../lib/html.mjs';
import { crumbs } from '../lib/layout.mjs';
import { compareTable } from '../lib/parts.mjs';
import { ui } from '../data/ui.mjs';
const L = (lang, ar, en) => (lang === 'ar' ? ar : en);
export default {
  path: '/business/', key: 'business', overlay: true,
  title: { ar: 'زيوت VOLIN للورش والموزعين والأساطيل | طلب جملة', en: 'VOLIN oils for workshops, distributors and fleets | Wholesale' },
  desc: { ar: 'اطلب زيوت VOLIN بالجملة للورش ومراكز الخدمة والموزعين وأساطيل النقل. جهّز الأصناف والكميات واستلم عرض سعر.', en: 'Order VOLIN oils wholesale for workshops, service centres, distributors and fleets. Prepare your list and receive a quote.' },
  schema: (lang) => [crumbs(lang, [['VOLIN', '/'], [L(lang, 'للأعمال', 'For business'), '/business/']])],
  body(lang) {
    const dist = L(lang, 'السلام عليكم، أرغب في توزيع زيوت VOLIN.\nاسم الجهة: \nالمدينة والمنطقة: \nنوع النشاط: ', 'Hello, I am interested in distributing VOLIN oils.\nOrganisation: \nCity and region: \nType of business: ');
    const who = lang === 'ar'
      ? [['ورش ومراكز خدمة', 'حدد اللزوجات الأكثر طلبًا عندك وكمياتها. إن كنت تخدم البنزين والديزل معًا، اجمعهما في الطلب نفسه.'], ['محلات قطع الغيار والموزعون', 'أخبرنا بمدينتك ونشاطك، وسيتواصل معك فريق المبيعات لبحث التوريد والتوزيع في منطقتك.'], ['أساطيل ومقاولون', 'أرسل عدد المركبات وسعة الزيت لكل محرك، وسنجهز الكمية لك في العرض.']]
      : [['Workshops and service centres', 'Tell us the grades you use most and the quantities. If you serve petrol and diesel, put both in the same request.'], ['Parts shops and distributors', 'Tell us your city and type of business, and our sales team will contact you about supply and distribution in your area.'], ['Fleets and contractors', 'Send the number of vehicles and the oil capacity of each engine, and we will work out the quantity in the quote.']];
    const steps = lang === 'ar'
      ? [['جهّز القائمة', 'أضف الأصناف وحدد الكمية بالعبوة أو بالكرتون. القائمة تبقى محفوظة على جهازك.'], ['أرسلها', 'عبر واتساب أو البريد، مع اسم الجهة والمدينة. لفاتورة ضريبية أضف رقمك الضريبي في الملاحظات.'], ['استلم العرض', 'يصلك رد من فريق المبيعات بالأسعار والتوفر وعدد العبوات في الكرتون وتفاصيل التسليم.']]
      : [['Prepare the list', 'Add the products and set quantities by bottle or carton. The list stays saved on your device.'], ['Send it', 'By WhatsApp or email, with your organisation and city. For a tax invoice, add your VAT number in the notes.'], ['Receive the quote', 'Our sales team replies with prices, availability, bottles per carton and delivery details.']];
    return `<section class="biz biz-top">
  ${pic('truck', { sizes: '100vw', cls: 'biz-pic', eager: true })}
  <div class="wrap"><div class="biz-copy"><h1>${L(lang, 'زيوت تبقي عملك على الطريق', 'Oils that keep your business moving')}</h1><p>${L(lang, 'نورّد زيوت VOLIN لمن يشتري الزيت بانتظام: الورش ومراكز الخدمة، ومحلات قطع الغيار، وأساطيل النقل والمقاولات.', 'We supply VOLIN oils to regular buyers: workshops, service centres, parts shops, transport fleets and contractors.')}</p><div class="row"><button class="btn btn-red" type="button" data-open-quote>${icon('list')}${L(lang, 'ابدأ طلبك', 'Start your request')}</button><a class="btn btn-ghost" href="${wa(dist)}" target="_blank" rel="noopener">${icon('whatsapp')}${L(lang, 'اطلب التوزيع في منطقتك', 'Ask about distribution')}</a></div></div></div>
</section>
<section class="wrap block rules"><h2>${L(lang, 'لمن نورّد؟', 'Who we supply')}</h2><div class="cols">${who.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>
<section class="steps"><div class="wrap block"><h2>${L(lang, 'من القائمة إلى عرض السعر', 'From list to quote')}</h2><ol>${steps.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div></section>
<section class="wrap block"><h2>${L(lang, 'الأصناف المتاحة للطلب', 'Products you can order')}</h2>${compareTable(lang)}<div class="row order-row">${products.map((p) => `<button class="btn btn-line" type="button" data-add="${p.id}">${icon('plus')}<bdi dir="ltr">${p.grade}</bdi> ${ui[p.fuel][lang]}</button>`).join('')}</div></section>`;
  },
};

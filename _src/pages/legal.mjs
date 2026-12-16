import { company as c } from '../data/company.mjs';
import { txt, ltr, url } from '../lib/html.mjs';
import { crumbs } from '../lib/layout.mjs';
const L = (lang, ar, en) => (lang === 'ar' ? ar : en);
const date = (lang) => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(c.updated));
const doc = (lang, h1, parts) => `<article class="wrap doc"><h1>${h1}</h1><p class="fine">${L(lang, 'آخر تحديث:', 'Last updated:')} ${date(lang)}</p>${parts.map(([h, ...ps]) => `<h2>${h}</h2>${ps.map((p) => (Array.isArray(p) ? `<ul>${p.map((x) => `<li>${x}</li>`).join('')}</ul>` : `<p>${p}</p>`)).join('')}`).join('')}</article>`;
const mail = `<a href="mailto:${c.email}">${ltr(c.email)}</a>`;
export const privacy = {
  path: '/privacy/', key: 'legal',
  title: { ar: 'سياسة الخصوصية | VOLIN', en: 'Privacy policy | VOLIN' },
  desc: { ar: 'ما البيانات التي يتعامل معها موقع VOLIN، وأين تُحفظ، وحقوقك حسب نظام حماية البيانات الشخصية في السعودية.', en: 'What data the VOLIN website handles, where it is kept, and your rights under the Saudi Personal Data Protection Law.' },
  schema: (lang) => [crumbs(lang, [['VOLIN', '/'], [L(lang, 'سياسة الخصوصية', 'Privacy policy'), '/privacy/']])],
  body: (lang) => (lang === 'ar' ? doc(lang, 'سياسة الخصوصية', [
    ['باختصار', 'الموقع لا يستخدم ملفات تتبع ولا إعلانات ولا أدوات تحليل، ولا يطلب إنشاء حساب. لا تصلنا بياناتك إلا إذا أرسلتها أنت عبر واتساب أو البريد أو الهاتف.'],
    ['من نحن', `جهة التحكم في البيانات هي ${c.legal.ar}، سجل تجاري ${ltr(c.cr)}، ${txt('ar', c.address.ar)}. للتواصل بشأن بياناتك: ${mail} أو ${ltr(c.phoneText)}.`],
    ['ما يُحفظ على جهازك', 'قائمة طلب السعر (الأصناف والكميات فقط) تُحفظ في متصفحك لتبقى عند تنقلك بين الصفحات. لا تُرسل إلينا تلقائيًا، ويمكنك حذفها من القائمة نفسها أو بمسح بيانات الموقع من المتصفح. الاسم والمدينة والملاحظات التي تكتبها لا تُحفظ.'],
    ['ما يصلنا منك', 'عندما ترسل رسالة نستلم ما كتبته فيها، مثل الاسم والمدينة واسم الجهة والأصناف، إضافة إلى رقمك أو بريدك. نستخدم ذلك للرد عليك وتجهيز عرض السعر وإكمال الطلب وإصدار الفاتورة.'],
    ['الأطراف الأخرى', 'الرسائل المرسلة عبر واتساب تخضع لسياسة واتساب، ورسائل البريد تمر بمزود البريد. يستضيف الموقع GitHub Pages، وقد يسجل عنوان IP لأغراض أمنية حسب سياسته. قد تُعالج هذه الخدمات البيانات خارج المملكة. لا نبيع بياناتك ولا نؤجرها.'],
    ['مدة الاحتفاظ', 'نحتفظ بالمراسلات ما دامت لازمة لطلبك، وبالفواتير والسجلات المحاسبية للمدة التي تفرضها الأنظمة السعودية.'],
    ['حقوقك', 'يمنحك نظام حماية البيانات الشخصية حقوقًا منها:', ['معرفة سبب جمع بياناتك وكيفية استخدامها.', 'الوصول إلى بياناتك والحصول على نسخة منها.', 'تصحيحها أو إكمالها أو تحديثها.', 'طلب إتلاف ما انتهت الحاجة إليه.', 'الرجوع عن موافقتك.'], `أرسل طلبك إلى ${mail}. ولك حق تقديم شكوى إلى الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).`],
    ['التغييرات', 'إذا تغيرت طريقة تعاملنا مع البيانات، نحدّث هذه الصفحة وتاريخها.'],
  ]) : doc(lang, 'Privacy policy', [
    ['In short', 'This website uses no tracking cookies, advertising or analytics, and asks for no account. Your data reaches us only if you send it yourself by WhatsApp, email or phone.'],
    ['Who we are', `The data controller is ${c.legal.en}, commercial registration ${c.cr}, ${c.address.en}. To contact us about your data: ${mail} or ${c.phoneText}.`],
    ['What is stored on your device', 'Your quote list (products and quantities only) is stored in your browser so that it stays as you move between pages. It is not sent to us automatically, and you can delete it from the list itself or by clearing the site data in your browser. The name, city and notes you type are not stored.'],
    ['What we receive from you', 'When you send a message we receive what you wrote in it, such as your name, city, organisation and products, together with your number or email address. We use it to reply, prepare the quote, complete the order and issue the invoice.'],
    ['Other parties', 'Messages sent by WhatsApp are subject to the WhatsApp policy, and emails pass through the email provider. The website is hosted on GitHub Pages, which may log IP addresses for security under its own policy. These services may process data outside Saudi Arabia. We do not sell or rent your data.'],
    ['How long we keep it', 'We keep correspondence for as long as your request needs it, and invoices and accounting records for the period required by Saudi regulations.'],
    ['Your rights', 'The Personal Data Protection Law gives you rights that include:', ['Knowing why your data is collected and how it is used.', 'Accessing your data and obtaining a copy.', 'Correcting, completing or updating it.', 'Asking us to destroy what is no longer needed.', 'Withdrawing your consent.'], `Send your request to ${mail}. You also have the right to complain to the Saudi Data and Artificial Intelligence Authority (SDAIA).`],
    ['Changes', 'If the way we handle data changes, we update this page and its date.'],
  ])),
};
export const terms = {
  path: '/terms/', key: 'legal',
  title: { ar: 'شروط الاستخدام | VOLIN', en: 'Terms of use | VOLIN' },
  desc: { ar: 'شروط استخدام موقع VOLIN وطلب عروض الأسعار.', en: 'Terms for using the VOLIN website and requesting quotes.' },
  schema: (lang) => [crumbs(lang, [['VOLIN', '/'], [L(lang, 'شروط الاستخدام', 'Terms of use'), '/terms/']])],
  body: (lang) => (lang === 'ar' ? doc(lang, 'شروط الاستخدام', [
    ['عن الموقع', `هذا الموقع تابع لـ${c.legal.ar}، سجل تجاري ${ltr(c.cr)}، والرقم الضريبي ${ltr(c.vat)}. يعرض الموقع زيوت VOLIN ويساعدك في تجهيز طلب سعر، ولا يتم فيه بيع أو دفع.`],
    ['طلبات الأسعار', 'القائمة التي ترسلها هي طلب سعر وليست عقد شراء. يصبح الطلب ملزمًا عندما نرسل عرض سعر مكتوبًا وتقبله. يوضح العرض الأسعار وضريبة القيمة المضافة والتوفر والتسليم.'],
    ['اختيار الزيت', `دليل صانع المركبة هو المرجع الأول دائمًا. صفحة <a href="${url(lang, '/finder/')}">اختر زيتك</a> تطابق ما تدخله مع المواصفات المطبوعة على ملصقاتنا، ولا تحل محل الدليل أو رأي فني مختص.`],
    ['معلومات المنتجات', 'نحرص على أن تطابق المواصفات المنشورة ملصق العبوة. إن وجدت اختلافًا فاعتمد ما على العبوة التي بين يديك وأخبرنا به. قد يختلف شكل العبوة عن الصورة بعد تحديث الملصق.'],
    ['العلامات والمحتوى', 'VOLIN وشعارها وصور المنتجات ونصوص الموقع تخص الشركة، ولا يجوز استخدامها تجاريًا دون إذن مكتوب. أسماء API وSAE وبقية العلامات تخص أصحابها، وتُذكر هنا لوصف المواصفات فقط. بعض الصور الخلفية في الموقع، ومشاهد فيلم الصفحة الرئيسية، صور تعبيرية مولّدة بالحاسب، أما العبوات في الفيلم فمن صور الشركة.'],
    ['النظام المطبق', 'تخضع هذه الشروط لأنظمة المملكة العربية السعودية، وتختص محاكمها بأي نزاع يتعلق بها.'],
    ['تواصل معنا', `لأي سؤال عن هذه الشروط: ${mail} أو ${ltr(c.phoneText)}.`],
  ]) : doc(lang, 'Terms of use', [
    ['About this website', `This website belongs to ${c.legal.en}, commercial registration ${c.cr}, VAT number ${c.vat}. It presents the VOLIN oils and helps you prepare a quote request. No sale or payment takes place on it.`],
    ['Quote requests', 'The list you send is a request for a price, not a purchase contract. An order becomes binding when we send a written quote and you accept it. The quote states prices, VAT, availability and delivery.'],
    ['Choosing an oil', `The vehicle maker's manual always comes first. The <a href="${url(lang, '/finder/')}">oil finder</a> compares what you enter with the specifications printed on our labels. It does not replace the manual or the advice of a qualified technician.`],
    ['Product information', 'We take care that the published specifications match the pack label. If you find a difference, rely on the pack in your hands and let us know. The pack may look different from the picture after a label update.'],
    ['Trademarks and content', 'VOLIN, its logo, the product pictures and the text on this website belong to the company and may not be used commercially without written permission. API, SAE and other marks belong to their owners and are mentioned only to describe specifications. Some background pictures, and the scenes of the film on the home page, are computer-generated illustrations. The packs in the film come from the company’s own photos.'],
    ['Governing law', 'These terms are governed by the laws of Saudi Arabia, and its courts have jurisdiction over any related dispute.'],
    ['Contact', `For any question about these terms: ${mail} or ${c.phoneText}.`],
  ])),
};
export const notFound = {
  path: '/404.html', key: 'missing', title: { ar: 'الصفحة غير موجودة | VOLIN', en: 'Page not found | VOLIN' }, desc: { ar: 'الصفحة المطلوبة غير موجودة.', en: 'The page you asked for does not exist.' },
  body: () => `<section class="wrap missing"><p class="missing-num" dir="ltr">404</p><h1>هذه الصفحة غير موجودة</h1><p>قد يكون الرابط قديمًا أو فيه خطأ. ابدأ من إحدى هذه الصفحات:</p><div class="row"><a class="btn btn-red" href="/">الرئيسية</a><a class="btn btn-line" href="/products/">المنتجات</a><a class="btn btn-line" href="/finder/">اختر زيتك</a></div><p lang="en" dir="ltr" class="fine">This page does not exist. <a href="/en/">Go to the English home page</a>.</p></section>`,
};

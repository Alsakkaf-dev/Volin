import { company as c } from '../data/company.mjs';
import { txt, icon, pic, url } from '../lib/html.mjs';
import { crumbs, organization } from '../lib/layout.mjs';
import { registry } from '../lib/parts.mjs';
const L = (lang, ar, en) => (lang === 'ar' ? ar : en);
export default {
  path: '/about/', key: 'about',
  title: { ar: 'عن شركة قمم البعد الجديد التجارية | VOLIN', en: "About Qimam Al-Bu'd Al-Jadeed Trading Company | VOLIN" },
  desc: { ar: 'شركة قمم البعد الجديد التجارية، جدة: صاحبة العلامة التجارية VOLIN لزيوت المحركات. السجل التجاري والرقم الموحد والرقم الضريبي والعنوان.', en: "Qimam Al-Bu'd Al-Jadeed Trading Company, Jeddah: the company behind the VOLIN engine oil brand. Registration, VAT number and address." },
  schema: (lang) => [crumbs(lang, [['VOLIN', '/'], [L(lang, 'عن الشركة', 'Company'), '/about/']]), organization(lang)],
  body: (lang) => `<section class="wrap about-head"><div><h1>${L(lang, 'شركة <span class="nb">قمم البعد الجديد</span> التجارية', '<span class="nb">Qimam Al-Bu\'d</span> <span class="nb">Al-Jadeed</span> Trading Company')}</h1>
  <p>${txt(lang, L(lang, 'شركة سعودية مقرها جدة، وVOLIN علامتها التجارية الرسمية لزيوت المحركات. زيوت VOLIN تُنتج في المملكة العربية السعودية لصالح الشركة، وتخدم سيارات البنزين والمركبات والمعدات العاملة بالديزل.', 'A Saudi company based in Jeddah. VOLIN is its official engine oil brand. VOLIN oils are produced in Saudi Arabia for the company, and serve petrol cars as well as diesel vehicles and equipment.'))}</p></div>
  ${pic('lineup', { sizes: '(max-width: 900px) 92vw, 44vw', alt: L(lang, 'تشكيلة زيوت VOLIN', 'The VOLIN oil range'), cls: 'about-pic', eager: true })}</section>
<section class="company"><div class="wrap company-grid"><div><h2>${L(lang, 'البيانات النظامية', 'Registration details')}</h2><p>${L(lang, 'انسخ أي رقم بضغطة لاستخدامه في فاتورة أو نموذج مورد. يمكنك التحقق من السجل التجاري عبر خدمات وزارة التجارة.', 'Copy any number with one tap for an invoice or supplier form. The commercial registration can be verified through the Ministry of Commerce services.')}</p><a class="more" href="/assets/volin.vcf" download>${L(lang, 'نزّل بطاقة الشركة', 'Download the company contact card')}${icon('card')}</a></div>${registry(lang, c, true)}</div></section>
<section class="wrap block two aims"><div><h2>${L(lang, 'رؤيتنا', 'Our vision')}</h2><p>${txt(lang, L(lang, 'أن تكون VOLIN الخيار الأول لزيوت السيارات في السعودية، ثم في المنطقة والعالم.', 'To make VOLIN the first choice for car oils in Saudi Arabia, then in the region and beyond.'))}</p></div>
<div><h2>${L(lang, 'رسالتنا', 'Our mission')}</h2><p>${L(lang, 'أن نقدم زيوتًا توازن بين حماية المحرك وكفاءته واستهلاكه، من محركات الديزل الثقيلة إلى سيارات البنزين.', 'To offer oils that balance engine protection, efficiency and consumption, from heavy diesel engines to petrol cars.')}</p></div></section>
<section class="mist"><div class="wrap block rules"><h2>${L(lang, 'ما نلتزم به معك', 'What you can expect from us')}</h2><div class="cols">
<div><h3>${L(lang, 'مواصفة مكتوبة', 'A written specification')}</h3><p>${L(lang, 'ننشر اللزوجة ومستوى API كما هما على الملصق، ونذكر متى لا يناسب الزيت محركك.', 'We publish the viscosity and API category as printed on the label, and say when an oil is not right for your engine.')}</p></div>
<div><h3>${L(lang, 'عبوة يمكن تتبعها', 'A pack you can trace')}</h3><p>${L(lang, 'رقم التشغيلة وتاريخا الإنتاج والانتهاء مطبوعة على العبوة.', 'The batch number and the production and expiry dates are printed on the pack.')}</p></div>
<div><h3>${L(lang, 'جهة تعرفها', 'A company you can identify')}</h3><p>${L(lang, 'اسمنا وسجلنا وعنواننا ورقمنا الضريبي منشورة في هذه الصفحة.', 'Our name, registration, address and VAT number are published on this page.')}</p></div></div>
<a class="more" href="${url(lang, '/contact/')}">${L(lang, 'تواصل معنا', 'Contact us')}${icon('arrow', 'flip')}</a></div></section>`,
};

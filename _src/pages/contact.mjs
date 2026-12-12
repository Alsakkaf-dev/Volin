import { company as c } from '../data/company.mjs';
import { txt, wa, icon, ltr } from '../lib/html.mjs';
import { crumbs, organization } from '../lib/layout.mjs';
const L = (lang, ar, en) => (lang === 'ar' ? ar : en);
export default {
  path: '/contact/', key: 'contact',
  title: { ar: 'تواصل مع VOLIN: واتساب والهاتف والعنوان في جدة', en: 'Contact VOLIN: WhatsApp, phone and address in Jeddah' },
  desc: { ar: 'تواصل مع شركة قمم البعد الجديد التجارية في جدة عبر واتساب أو الهاتف أو البريد لطلب الأسعار أو التوزيع أو سؤال فني.', en: "Contact Qimam Al-Bu'd Al-Jadeed Trading Company in Jeddah by WhatsApp, phone or email for prices, distribution or a technical question." },
  schema: (lang) => [crumbs(lang, [['VOLIN', '/'], [L(lang, 'تواصل معنا', 'Contact'), '/contact/']]), organization(lang)],
  body(lang) {
    const way = (ic, t, v, href, ext) => `<li><a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${icon(ic)}<span><b>${t}</b>${v}</span></a></li>`;
    const topics = lang === 'ar' ? ['طلب أسعار', 'توزيع أو بيع بالجملة', 'سؤال فني عن زيت', 'ملاحظة عن عبوة', 'موضوع آخر'] : ['Prices', 'Distribution or wholesale', 'Technical question about an oil', 'Concern about a pack', 'Something else'];
    return `<section class="wrap contact">
  <div><h1>${L(lang, 'تواصل معنا', 'Contact us')}</h1><p>${L(lang, 'واتساب أسرع طريقة لطلب سعر أو سؤال عن زيت.', 'WhatsApp is the quickest way to ask for a price or about an oil.')}</p>
    <ul class="ways">
      ${way('whatsapp', L(lang, 'واتساب', 'WhatsApp'), ltr(c.phoneText), wa(), true)}
      ${way('phone', L(lang, 'هاتف', 'Phone'), ltr(c.phoneText), `tel:${c.phone}`)}
      ${way('mail', L(lang, 'البريد الإلكتروني', 'Email'), ltr(c.email), `mailto:${c.email}`)}
      ${way('pin', L(lang, 'العنوان (افتح الخريطة)', 'Address (open the map)'), txt(lang, c.address[lang]), c.map.replace(/&/g, '&amp;'), true)}
      ${way('card', L(lang, 'بطاقة الشركة', 'Contact card'), L(lang, 'احفظ بياناتنا في جهازك', 'Save our details to your phone'), '/assets/volin.vcf')}
    </ul></div>
  <form class="panel" data-contact>
    <h2>${L(lang, 'اكتب رسالتك', 'Write your message')}</h2>
    <label class="field" for="c-topic"><span>${L(lang, 'الموضوع', 'Topic')}</span><select id="c-topic" name="topic">${topics.map((t) => `<option>${t}</option>`).join('')}</select></label>
    <label class="field" for="c-name"><span>${L(lang, 'الاسم', 'Name')}</span><input id="c-name" name="name" autocomplete="name" maxlength="80" required></label>
    <label class="field" for="c-city"><span>${L(lang, 'المدينة (اختياري)', 'City (optional)')}</span><input id="c-city" name="city" autocomplete="address-level2" maxlength="80"></label>
    <label class="field" for="c-msg"><span>${L(lang, 'الرسالة', 'Message')}</span><textarea id="c-msg" name="msg" rows="5" maxlength="1000" required></textarea></label>
    <div class="row"><button class="btn btn-wa" type="submit" value="whatsapp">${icon('whatsapp')}${L(lang, 'أكمل في واتساب', 'Continue in WhatsApp')}</button><button class="btn btn-line" type="submit" value="email">${icon('mail')}${L(lang, 'أكمل بالبريد', 'Continue by email')}</button></div>
    <p class="fine">${L(lang, 'تفتح لك رسالة جاهزة، ولا يصلنا شيء حتى تضغط إرسال.', 'A ready message opens for you, and nothing reaches us until you press send.')}</p>
    <noscript><p class="fine">${L(lang, 'هذا النموذج يحتاج تشغيل JavaScript. يمكنك التواصل مباشرة من القائمة المجاورة.', 'This form needs JavaScript. You can use the direct links on this page instead.')}</p></noscript>
  </form>
</section>`;
  },
};

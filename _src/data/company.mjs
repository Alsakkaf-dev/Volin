// The one place for company facts. Every page, the structured data and the contact card read from here.
// Registration numbers: taken from the product labels and the company's own page. Check them against the certificates before changing.
export const company = {
  origin: 'https://volinv.com',
  brand: { ar: 'فولين', en: 'VOLIN' },
  legal: { ar: 'شركة قمم البعد الجديد التجارية', en: "Qimam Al-Bu'd Al-Jadeed Trading Company" },
  cr: '4030607204',
  unified: '7043390892',
  vat: '311300283900003',
  phone: '+966556976912',
  phoneText: '+966 55 697 6912',
  whatsapp: '966556976912',
  email: 'volin.v@hotmail.com',
  address: {
    ar: 'طريق مكة القديم، إشارة كيلو 8، حي الفاروق، جدة 22349، المملكة العربية السعودية',
    en: 'Old Makkah Road, Kilo 8 traffic light, Al Farouq District, Jeddah 22349, Saudi Arabia',
    street: { ar: 'طريق مكة القديم، إشارة كيلو 8', en: 'Old Makkah Road, Kilo 8 traffic light' },
    district: { ar: 'حي الفاروق', en: 'Al Farouq District' },
    city: { ar: 'جدة', en: 'Jeddah' },
    postal: '22349',
  },
  map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('طريق مكة القديم، حي الفاروق، جدة 22349'),
  updated: '2026-12-16',
};

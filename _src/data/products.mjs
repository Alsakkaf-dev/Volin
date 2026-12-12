// Product facts as printed on the current labels (proofs dated July 2025 and the bottles themselves).
export const products = [
  {
    id: '5w-30', grade: '5W-30', fuel: 'petrol', api: 'SN', size: 1, gtin: '6287027860327', tone: 'teal', img: '5w-30', ratio: [820, 2056],
    base: { ar: 'تخليقي', en: 'Synthetic' },
    name: { ar: 'زيت محرك بنزين تخليقي', en: 'Synthetic petrol engine oil' },
    lead: {
      ar: 'لمحركات البنزين التي يحدد دليلها لزوجة 5W-30 ومستوى API SN أو ما قبله.',
      en: 'For petrol engines whose manual specifies 5W-30 and API SN or an earlier category.',
    },
    fits: {
      ar: ['الدليل يذكر لزوجة SAE 5W-30', 'المستوى المطلوب API SN أو SM أو SL أو SJ'],
      en: ['The manual lists SAE 5W-30', 'The category requested is API SN, SM, SL or SJ'],
    },
    avoid: {
      ar: ['المستوى المطلوب API SP أو SN PLUS', 'الدليل يشترط اعتمادًا من صانع المركبة، مثل dexos، فهو غير مذكور على هذا الملصق', 'محركات الديزل'],
      en: ['The category requested is API SP or SN PLUS', 'The manual requires a vehicle maker approval such as dexos, which this label does not state', 'Diesel engines'],
    },
  },
  {
    id: '10w-30', grade: '10W-30', fuel: 'petrol', api: 'SL', size: 1, gtin: '6287027860280', tone: 'gold', img: '10w-30', ratio: [820, 2083],
    base: { ar: 'معدني من زيت أساس بكر', en: 'Mineral, virgin base oil' },
    name: { ar: 'زيت محرك بنزين معدني', en: 'Mineral petrol engine oil' },
    lead: {
      ar: 'لمحركات البنزين التي يحدد دليلها لزوجة 10W-30 ومستوى API SL أو ما قبله.',
      en: 'For petrol engines whose manual specifies 10W-30 and API SL or an earlier category.',
    },
    fits: {
      ar: ['الدليل يذكر لزوجة SAE 10W-30', 'المستوى المطلوب API SL أو SJ'],
      en: ['The manual lists SAE 10W-30', 'The category requested is API SL or SJ'],
    },
    avoid: {
      ar: ['المستوى المطلوب API SM أو SN أو SP', 'الدليل يشترط زيتًا تخليقيًا', 'محركات الديزل'],
      en: ['The category requested is API SM, SN or SP', 'The manual requires a synthetic oil', 'Diesel engines'],
    },
  },
  {
    id: '20w-50', grade: '20W-50', fuel: 'petrol', api: 'SL', size: 1, gtin: '6287027860273', tone: 'green', img: '20w-50', ratio: [820, 2089],
    base: { ar: 'معدني من زيت أساس بكر', en: 'Mineral, virgin base oil' },
    name: { ar: 'زيت محرك بنزين معدني', en: 'Mineral petrol engine oil' },
    lead: {
      ar: 'لمحركات البنزين التي يحدد دليلها لزوجة 20W-50 ومستوى API SL أو ما قبله.',
      en: 'For petrol engines whose manual specifies 20W-50 and API SL or an earlier category.',
    },
    fits: {
      ar: ['الدليل يذكر لزوجة SAE 20W-50', 'المستوى المطلوب API SL أو SJ'],
      en: ['The manual lists SAE 20W-50', 'The category requested is API SL or SJ'],
    },
    avoid: {
      ar: ['المستوى المطلوب API SM أو SN أو SP', 'الدليل يحدد لزوجة أخف، مثل 5W-30 أو 0W-20', 'محركات الديزل: لها زيت 20W-50 خاص في عبوة 5 لتر'],
      en: ['The category requested is API SM, SN or SP', 'The manual specifies a thinner grade such as 5W-30 or 0W-20', 'Diesel engines: they have their own 20W-50 in a 5 L pack'],
    },
  },
  {
    id: 'diesel-20w-50', grade: '20W-50', fuel: 'diesel', api: 'CH-4', size: 5, gtin: '6287027860365', tone: 'black', img: 'diesel-20w-50', ratio: [820, 1333],
    base: { ar: 'معدني من زيت أساس بكر', en: 'Mineral, virgin base oil' },
    name: { ar: 'زيت محرك ديزل معدني', en: 'Mineral diesel engine oil' },
    lead: {
      ar: 'لمحركات الديزل رباعية الأشواط التي يحدد دليلها لزوجة 20W-50 ومستوى API CH-4 أو ما قبله.',
      en: 'For four-stroke diesel engines whose manual specifies 20W-50 and API CH-4 or an earlier category.',
    },
    fits: {
      ar: ['الدليل يذكر لزوجة SAE 20W-50 لمحرك ديزل', 'المستوى المطلوب API CH-4 أو CG-4 أو CF-4'],
      en: ['The manual lists SAE 20W-50 for a diesel engine', 'The category requested is API CH-4, CG-4 or CF-4'],
    },
    avoid: {
      ar: ['المستوى المطلوب API CI-4 أو CJ-4 أو CK-4 أو FA-4', 'الدليل يطلب زيتًا منخفض الرماد لمحرك مزود بمرشح جسيمات DPF', 'محركات البنزين'],
      en: ['The category requested is API CI-4, CJ-4, CK-4 or FA-4', 'The manual asks for a low-ash oil for an engine with a particulate filter (DPF)', 'Petrol engines'],
    },
  },
];
// What API itself says about each category on our labels (api.org, Oil Categories).
export const apiNotes = {
  SN: { ar: 'تصنّفه API لمحركات البنزين من موديل 2020 وما قبله.', en: 'Classified by API for 2020 and older petrol engines.' },
  SL: { ar: 'تصنّفه API لمحركات البنزين من موديل 2004 وما قبله.', en: 'Classified by API for 2004 and older petrol engines.' },
  'CH-4': { ar: 'تصنّفه API لمحركات الديزل رباعية الأشواط عالية السرعة المصممة لمعايير انبعاثات 1998.', en: 'Classified by API for high-speed four-stroke diesel engines designed to meet 1998 emission standards.' },
};
// Limits for the grade itself, SAE J300. Not test results for VOLIN oils.
export const sae = {
  '5W-30': { cold: -30, hot: '30', min: 9.3, max: 12.5 },
  '10W-30': { cold: -25, hot: '30', min: 9.3, max: 12.5 },
  '20W-50': { cold: -15, hot: '50', min: 16.3, max: 21.9 },
};

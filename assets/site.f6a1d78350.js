// Which VOLIN oil meets what the vehicle manual asks for?
// Rule 1: the viscosity grade must be exactly the one in the manual.
// Rule 2: the API category on the bottle must be the same as the one requested, or newer in the same family.
// Order of categories: api.org, "Oil Categories". FA-4 is not interchangeable with the C categories, so nothing here covers it.
const LEVELS = {
  petrol: ['SJ', 'SL', 'SM', 'SN', 'SN PLUS', 'SP'],
  diesel: ['CF-4', 'CG-4', 'CH-4', 'CI-4', 'CJ-4', 'CK-4', 'FA-4'],
};
const GRADES = {
  petrol: ['0W-16', '0W-20', '5W-20', '5W-30', '5W-40', '10W-30', '10W-40', '15W-40', '20W-50'],
  diesel: ['5W-30', '5W-40', '10W-30', '10W-40', '15W-40', '20W-50'],
};
function covers(fuel, onBottle, requested) {
  if (requested === 'FA-4') return onBottle === 'FA-4';
  const order = LEVELS[fuel], a = order.indexOf(onBottle), b = order.indexOf(requested);
  return a >= 0 && b >= 0 && a >= b;
}
function match(products, { fuel, grade, api }) {
  if (!LEVELS[fuel]) return { status: 'incomplete' };
  if (!grade) return { status: 'need-grade' };
  const product = products.find((p) => p.fuel === fuel && p.grade === grade);
  if (!product) return { status: 'no-grade' };
  if (!api) return { status: 'check-api', product };
  return { status: covers(fuel, product.api, api) ? 'match' : 'api-newer', product };
}
// Smallest number of packs that gives at least `litres` for each of `vehicles`.
function packsNeeded(litres, vehicles, size) {
  const total = Math.round(litres * vehicles * 100) / 100;
  const packs = Math.ceil(total / size - 1e-9);
  return { total, packs, left: Math.round((packs * size - total) * 100) / 100 };
}
// Runs after match.mjs, which the build places above this file. ICONS is filled in by the build.
const ICONS = {"check":"<svg class=\"i \" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 12.5l5 5 10-11\"/></svg>","no":"<svg class=\"i \" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg>","ask":"<svg class=\"i \" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 9a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.2-1.5 2.3M12 18.5v.1\"/></svg>","plus":"<svg class=\"i \" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg>","minus":"<svg class=\"i \" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14\"/></svg>","bin":"<svg class=\"i \" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13\"/></svg>","pause":"<svg class=\"i \" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 5v14M16 5v14\"/></svg>","play":"<svg class=\"i \" viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 4.5v15l12-7.5z\"/></svg>"};
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const { lang, wa, mail } = document.body.dataset;
const products = JSON.parse(document.body.dataset.products);
const ar = lang === 'ar';
const L = (a, e) => (ar ? a : e);
const byId = (id) => products.find((p) => p.id === id);
const ltr = (s) => `<bdi dir="ltr">${s}</bdi>`;
const fuelName = (f) => (f === 'diesel' ? L('ديزل', 'diesel') : L('بنزين', 'petrol'));
const litres = (n) => (ar ? `${n} لتر` : `${n} L`);

// Arabic counts change the noun: عبوة واحدة، عبوتان، 3 عبوات، 11 عبوة.
const FORMS = {
  pack: ar ? { one: 'عبوة واحدة', two: 'عبوتان', few: '# عبوات', many: '# عبوة', other: '# عبوة' } : { one: '1 pack', other: '# packs' },
  carton: ar ? { one: 'كرتون واحد', two: 'كرتونان', few: '# كراتين', many: '# كرتونًا', other: '# كرتون' } : { one: '1 carton', other: '# cartons' },
};
const plural = new Intl.PluralRules(lang);
const count = (n, unit) => FORMS[unit][plural.select(n)].replace('#', n);

document.documentElement.classList.add('js');

/* Messages */
const toastBox = $('[data-toast]');
let toastTimer;
function toast(text) {
  toastBox.textContent = text;
  toastBox.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastBox.classList.remove('on'), 3200);
}
function send(via, subject, text) {
  if (via === 'email') location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replaceAll('\n', '\r\n'))}`;
  else window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}

/* Header over the hero picture */
const head = $('.is-over');
if (head) {
  const stick = () => head.classList.toggle('is-stuck', scrollY > 24);
  addEventListener('scroll', stick, { passive: true });
  stick();
}

/* Hero film. The ad plays as the first screen, without its burned-in words: the page writes them in its own language,
   in time with the picture, and every chapter can be jumped to. It waits for the page to finish loading, stops when it is
   off screen or the tab is hidden, and never starts by itself for visitors who asked for less motion or less data. */
const pickSource = (v) => $$('source', v).find((s) => (!s.media || matchMedia(s.media).matches) && v.canPlayType(s.type))?.dataset.src;
const hero = $('[data-hero]');
const heroFilm = hero && $('.film video', hero);
let heroWanted = false, heroPlay = () => {}, heroDecide = () => {};
if (heroFilm) {
  const toggle = $('[data-film]', hero);
  const parts = $$('[data-seek]', hero).map((el) => ({ el, from: +el.dataset.seek, to: +el.dataset.to, p: -1 }));
  const caps = $$('[data-cap]', hero).map((el) => ({ el, from: +el.dataset.from, to: +el.dataset.to }));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  let loaded = false, seen = true, frame = 0;
  heroWanted = !calm;
  const label = (on) => {
    toggle.innerHTML = on ? ICONS.pause : ICONS.play;
    toggle.setAttribute('aria-label', on ? L('أوقف الفيلم', 'Pause the film') : L('شغّل الفيلم', 'Play the film'));
  };
  const draw = () => {
    const t = heroFilm.currentTime;
    for (const p of parts) {
      const k = Math.round(Math.min(1, Math.max(0, (t - p.from) / (p.to - p.from))) * 400) / 400;
      if (k !== p.p) { p.el.style.setProperty('--p', k); p.p = k; }
      if (t >= p.from && t < p.to) p.el.setAttribute('aria-current', 'step'); else p.el.removeAttribute('aria-current');
    }
    for (const c of caps) c.el.classList.toggle('on', t >= c.from && t < c.to);
    cancelAnimationFrame(frame);
    if (!heroFilm.paused) frame = requestAnimationFrame(draw);
  };
  const load = () => {
    if (loaded) return;
    loaded = true;
    const src = pickSource(heroFilm);
    if (src) { heroFilm.src = src; heroFilm.load(); }
  };
  heroPlay = () => {
    load();
    heroFilm.play().then(() => { hero.classList.add('is-on'); label(true); draw(); }, (e) => {
      // Blocked by the browser (an iPhone in Low Power Mode, for one): keep the still picture until the visitor presses play.
      if (e.name === 'NotAllowedError') { heroWanted = false; label(false); }
    });
  };
  const decide = heroDecide = () => { if (heroWanted && seen && !document.hidden && !$('.theater[open]')) heroPlay(); else heroFilm.pause(); };
  heroFilm.addEventListener('pause', () => { label(false); draw(); });
  heroFilm.addEventListener('seeked', draw);
  toggle.addEventListener('click', () => { heroWanted = heroFilm.paused; heroWanted ? heroPlay() : heroFilm.pause(); });
  for (const p of parts) p.el.addEventListener('click', () => { heroWanted = true; load(); heroFilm.currentTime = p.from + 0.01; heroPlay(); });
  label(false);
  const start = () => {
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; decide(); }, { threshold: 0.2 }).observe(heroFilm);
    document.addEventListener('visibilitychange', decide);
  };
  if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
}

/* The ad with sound, on demand. Opening it pauses the hero film; closing it lets the hero carry on. */
const theater = $('#theater');
if (theater) {
  const tv = $('video', theater);
  for (const b of $$('[data-theater]')) b.addEventListener('click', () => {
    heroFilm?.pause();
    if (!tv.getAttribute('src')) tv.src = pickSource(tv) ?? '';
    theater.showModal();
    tv.currentTime = 0;
    tv.play().catch(() => {});
  });
  theater.addEventListener('close', () => { tv.pause(); heroDecide(); });
  theater.addEventListener('click', (e) => { if (e.target === theater) theater.close(); });
  $('[data-close-theater]', theater).addEventListener('click', () => theater.close());
}

/* Oil finder */
const options = (list, first, chosen) => `<option value="">${first}</option>${list.map((v) => `<option value="${v}"${v === chosen ? ' selected' : ''}>${v}</option>`).join('')}`;
function fillFinder(form, grade, api) {
  const fuel = form.elements.fuel.value, g = form.elements.grade, a = form.elements.api;
  g.innerHTML = options(GRADES[fuel], g.options[0].text, grade ?? g.value);
  a.innerHTML = options([...LEVELS[fuel]].reverse(), a.options[0].text, api ?? a.value);
}
function finderResult(form) {
  const ask = { fuel: form.elements.fuel.value, grade: form.elements.grade.value, api: form.elements.api.value };
  const { status, product: p } = match(products, ask);
  const g = ask.grade && ltr(ask.grade), a = ask.api && ltr(`API ${ask.api}`);
  const older = p && LEVELS[p.fuel].slice(0, LEVELS[p.fuel].indexOf(p.api)).reverse();
  const box = (cls, icon, title, text, extra = '') => `<div class="res ${cls}">${p ? `<img src="/assets/img/${p.img}-260.webp" alt="">` : ''}<div><p class="verdict">${icon}<span>${title}</span></p><p>${text}</p>${extra}</div></div>`;
  const buttons = p && `<div class="row"><button class="btn btn-red" type="button" data-add="${p.id}">${ICONS.plus}${L('أضف إلى طلب السعر', 'Add to quote')}</button><a class="btn btn-line" href="${p.href}">${L('شاهد المواصفات', 'See specifications')}</a></div>`;
  switch (status) {
    case 'need-grade': return `<div class="res plainres"><p>${L('اختر درجة اللزوجة المكتوبة في الدليل لتظهر النتيجة هنا.', 'Choose the viscosity grade in your manual and the result appears here.')}</p></div>`;
    case 'match': return box('', ICONS.check, L(`${ltr('VOLIN ' + p.grade)} يطابق ما أدخلته`, `VOLIN ${p.grade} matches what you entered`),
      p.api === ask.api
        ? L(`اللزوجة ${g} والمستوى ${a} هما المكتوبان على ملصق هذا الزيت. تأكد أيضًا أن الدليل لا يشترط اعتمادًا خاصًا من الصانع.`, `Viscosity ${g} and category ${a} are exactly what this label states. Also check that the manual does not require a specific maker approval.`)
        : L(`اللزوجة ${g} مطابقة، ومستوى هذا الزيت ${ltr('API ' + p.api)} أحدث من ${a} ويحل محله. تأكد أيضًا أن الدليل لا يشترط اعتمادًا خاصًا من الصانع.`, `Viscosity ${g} is the same, and this oil's category, API ${p.api}, is newer than ${a} and can replace it. Also check that the manual does not require a specific maker approval.`), buttons);
    case 'check-api': return box('warn', ICONS.ask, L('اللزوجة متوفرة، وبقي أن تتأكد من المستوى', 'We have the grade. Now check the category'),
      L(`زيتنا ${g} بمستوى ${ltr('API ' + p.api)}. يناسبك إن كان الدليل يطلب ${ltr(p.api)} أو أحد المستويات الأقدم: ${ltr(older.join(', '))}.`, `Our ${g} oil is API ${p.api}. It suits your engine if the manual asks for ${p.api} or one of the earlier categories: ${older.join(', ')}.`), buttons);
    case 'api-newer': return box('no', ICONS.no, L('هذا الزيت لا يغطي المستوى المطلوب', 'This oil does not cover the category you need'),
      L(`لدينا لزوجة ${g} لكن بمستوى ${ltr('API ' + p.api)}، ودليل مركبتك يطلب ${a}. استخدم زيتًا يحمل ${a} على ملصقه.`, `We have viscosity ${g}, but in category API ${p.api}, and your manual asks for ${a}. Use an oil that carries ${a} on its label.`));
    default: return box('no', ICONS.no, L(`لا يوجد في تشكيلتنا زيت ${fuelName(ask.fuel)} بلزوجة ${g}`, `We do not have a ${fuelName(ask.fuel)} oil in ${g}`),
      L('إن ذكر الدليل أكثر من درجة، جرّب الدرجة الأخرى هنا. وإن ذكر هذه الدرجة وحدها فالتزم بها ولا تستبدلها بأقرب درجة.', 'If the manual lists more than one grade, try the other one here. If it lists only this one, keep to it and do not use the nearest grade instead.'));
  }
}
for (const form of $$('.finder-form')) {
  form.addEventListener('change', (e) => { if (e.target.name === 'fuel') fillFinder(form); });
  fillFinder(form);
}
const live = $('[data-finder]');
if (live) {
  const out = $('[data-finder-result]');
  const query = new URLSearchParams(location.search);
  const show = () => { out.innerHTML = finderResult(live); };
  if (query.get('fuel') === 'diesel') live.elements.fuel.value = 'diesel';
  fillFinder(live, query.get('grade') ?? '', query.get('api') ?? '');
  const update = () => {
    const q = new URLSearchParams(new FormData(live));
    history.replaceState(null, '', live.elements.grade.value ? `?${q}` : location.pathname);
    show();
  };
  live.addEventListener('change', update);
  live.addEventListener('submit', (e) => { e.preventDefault(); update(); out.scrollIntoView({ block: 'nearest' }); });
  show();
}

/* Viscosity explainer */
const explainer = $('[data-explainer]');
explainer?.addEventListener('click', (e) => {
  const b = e.target.closest('[data-g]');
  if (!b) return;
  for (const x of $$('[data-g]', explainer)) x.setAttribute('aria-pressed', x === b);
  const [w, h] = b.dataset.g.split('-');
  $('[data-w]', explainer).textContent = w;
  $('[data-h]', explainer).textContent = h;
  for (const [key, value] of [['cold', b.dataset.cold], ['min', b.dataset.min], ['max', b.dataset.max]]) $(`[data-t-${key}]`, explainer).innerHTML = ltr(value);
});

/* Label guide: the list and the numbers on the bottle light up together */
for (const li of $$('[data-point]')) {
  const pair = [li, $(`[data-dot="${li.dataset.point}"]`)];
  for (const el of pair) {
    el.addEventListener('pointerenter', () => pair.forEach((x) => x.classList.add('on')));
    el.addEventListener('pointerleave', () => pair.forEach((x) => x.classList.remove('on')));
  }
  li.addEventListener('focus', () => pair.forEach((x) => x.classList.add('on')));
  li.addEventListener('blur', () => pair.forEach((x) => x.classList.remove('on')));
}

/* Quote list, kept on this device only */
const KEY = 'volin.quote.v1', MAX = 99999;
const drawer = $('#quote'), listBox = $('[data-quote-list]'), quoteForm = $('[data-quote-form]');
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY)) ?? [];
    return raw.filter((r) => byId(r.id) && Number.isInteger(r.qty) && r.qty > 0 && r.qty <= MAX && FORMS[r.unit]);
  } catch { return []; }
}
let quote = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(quote)); } catch { /* private mode: the list lives until the page closes */ }
  paint();
}
function paint() {
  for (const c of $$('[data-count]')) { c.textContent = quote.length; c.hidden = !quote.length; }
  $('[data-quote-empty]').hidden = quote.length > 0;
  quoteForm.hidden = !quote.length;
  const keep = document.activeElement?.closest('[data-quote-list]') && [document.activeElement.closest('li').dataset.key, document.activeElement.dataset.act];
  listBox.innerHTML = quote.map(({ id, qty, unit }) => {
    const p = byId(id), name = `${p.grade} ${fuelName(p.fuel)}`;
    return `<li data-key="${id}:${unit}"><img src="/assets/img/${p.img}-260.webp" alt=""><div><strong>${ltr(p.grade)} ${fuelName(p.fuel)}</strong><small>${ltr('API ' + p.api)}${L('، ', ', ')}${litres(p.size)}</small></div>
<button class="icon-btn" type="button" data-act="drop" aria-label="${L('احذف', 'Remove')} ${name}">${ICONS.bin}</button>
<div class="qty"><div><button type="button" data-act="less" aria-label="${L('أنقص كمية', 'Fewer')} ${name}">${ICONS.minus}</button><input type="number" inputmode="numeric" min="1" max="${MAX}" value="${qty}" data-act="qty" aria-label="${L('كمية', 'Quantity of')} ${name}"><button type="button" data-act="more" aria-label="${L('زد كمية', 'More')} ${name}">${ICONS.plus}</button></div>
<select data-act="unit" aria-label="${L('وحدة', 'Unit for')} ${name}"><option value="pack"${unit === 'pack' ? ' selected' : ''}>${L('عبوة', 'Pack')}</option><option value="carton"${unit === 'carton' ? ' selected' : ''}>${L('كرتون', 'Carton')}</option></select></div></li>`;
  }).join('');
  if (keep) ($(`[data-key="${keep[0]}"] [data-act="${keep[1]}"]`, listBox) ?? $('[data-close-quote]')).focus();
}
// One row per product and unit. Without a unit, one more of whatever is already listed.
const rowOf = (el) => quote.find((r) => `${r.id}:${r.unit}` === el.closest('li')?.dataset.key);
function add(id, qty = 1, unit) {
  const row = quote.find((r) => r.id === id && (!unit || r.unit === unit));
  if (row) row.qty = Math.min(MAX, row.qty + qty);
  else quote.push({ id, qty, unit: unit ?? 'pack' });
  save();
}
const openQuote = () => { paint(); if (!drawer.open) drawer.showModal(); };
listBox.addEventListener('click', (e) => {
  const act = e.target.closest('button')?.dataset.act, row = rowOf(e.target);
  if (!act || !row) return;
  if (act === 'drop') quote = quote.filter((r) => r !== row);
  if (act === 'less') row.qty = Math.max(1, row.qty - 1);
  if (act === 'more') row.qty = Math.min(MAX, row.qty + 1);
  save();
});
listBox.addEventListener('change', (e) => {
  const row = rowOf(e.target);
  if (!row) return;
  if (e.target.dataset.act === 'unit') {
    const same = quote.find((r) => r.id === row.id && r.unit === e.target.value);
    if (same) { same.qty = Math.min(MAX, same.qty + row.qty); quote = quote.filter((r) => r !== row); } else row.unit = e.target.value;
  }
  if (e.target.dataset.act === 'qty') row.qty = Math.min(MAX, Math.max(1, Math.round(Number(e.target.value)) || 1));
  save();
});
drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.close(); });
addEventListener('storage', (e) => { if (e.key === KEY) { quote = load(); paint(); } });
addEventListener('pageshow', (e) => { if (e.persisted) { quote = load(); paint(); } });
quoteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = (n) => quoteForm.elements[n].value.trim();
  const lines = quote.map(({ id, qty, unit }, i) => { const p = byId(id); return `${i + 1}. VOLIN ${p.grade} ${fuelName(p.fuel)}${L('، ', ', ')}API ${p.api}${L('، ', ', ')}${litres(p.size)}: ${count(qty, unit)}`; });
  const text = [
    L('السلام عليكم، أطلب عرض سعر للأصناف التالية:', 'Hello, I would like a quote for:'), ...lines, '',
    `${L('الاسم', 'Name')}: ${v('q-name')}`, `${L('المدينة', 'City')}: ${v('q-city')}`,
    v('q-org') && `${L('الجهة', 'Organisation')}: ${v('q-org')}`, v('q-note') && `${L('ملاحظات', 'Notes')}: ${v('q-note')}`,
  ].filter((x) => x === '' || x).filter((x, i, all) => x !== '' || i === lines.length + 1).join('\n');
  send(e.submitter?.value, L('طلب عرض سعر لزيوت VOLIN', 'Quote request for VOLIN oils'), text);
});
paint();

/* How many packs */
const calc = $('[data-calc]');
if (calc) {
  const form = $('form', calc), out = $('[data-calc-out]', calc);
  const work = () => {
    if (!form.checkValidity()) { out.textContent = L('أدخل سعة وعددًا صحيحين.', 'Enter a valid capacity and number.'); return null; }
    const r = packsNeeded(form.elements.cap.valueAsNumber, form.elements.cars.valueAsNumber, Number(calc.dataset.size));
    out.innerHTML = `<b>${count(r.packs, 'pack')}</b><br>${L(`المطلوب ${litres(r.total)}${r.left ? `، ويبقى معك ${litres(r.left)}` : ''}`, `${litres(r.total)} needed${r.left ? `, ${litres(r.left)} left over` : ''}`)}`;
    return r;
  };
  form.addEventListener('input', work);
  form.addEventListener('submit', (e) => { e.preventDefault(); const r = work(); if (r) { add(calc.dataset.id, r.packs, 'pack'); openQuote(); } });
  work();
}

/* Contact form */
$('[data-contact]')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target.elements, v = (n) => f[n].value.trim();
  const text = [`${L('السلام عليكم، الموضوع', 'Hello, about')}: ${v('topic')}`, v('msg'), '', `${L('الاسم', 'Name')}: ${v('name')}`, v('city') && `${L('المدينة', 'City')}: ${v('city')}`].filter((x) => x !== false && x !== undefined).join('\n').trim();
  send(e.submitter?.value, `VOLIN: ${v('topic')}`, text);
});

/* Buttons shared by every page */
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.add) {
    const p = byId(b.dataset.add);
    add(p.id);
    if (!drawer.open) toast(L(`أُضيف ${p.grade} ${fuelName(p.fuel)} إلى طلب السعر`, `${p.grade} ${fuelName(p.fuel)} added to your quote`));
  }
  if ('openQuote' in b.dataset) openQuote();
  if ('closeQuote' in b.dataset) drawer.close();
  if ('print' in b.dataset) print();
  if (b.dataset.copy) {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast(L('نُسخ الرقم', 'Number copied')); } catch { toast(b.dataset.copy); }
  }
});

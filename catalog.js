/* CASSINO — онлайн-каталог v2 */
(() => {
  const BASE = window.CAT_BASE || './';
  const root = document.getElementById('cx-app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const I = {
    search: '<svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    bag: '<svg class="i" viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    plus: '<svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg class="i" viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    x: '<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    down: '<svg class="i" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    left: '<svg class="i" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',
    right: '<svg class="i" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>',
    chat: '<svg class="i" viewBox="0 0 24 24"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5z"/><path d="M9 10.5h6M9 13.5h4"/></svg>',
    trash: '<svg class="i" viewBox="0 0 24 24"><path d="M5 7h14M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>',
    heart: '<svg class="i" viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.5 8.2 3.3 4.8 6.7 4.5c2-.2 3.6.9 5.3 2.8 1.7-1.9 3.3-3 5.3-2.8 3.4.3 5.2 3.7 4 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>',
    repeat: '<svg class="i" viewBox="0 0 24 24"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    fire: '<svg class="i" viewBox="0 0 24 24"><path d="M12 22c4 0 7-2.8 7-6.8 0-3.7-2.6-6-4.2-8.2-.5 2-1.6 3.2-2.8 3.7.4-3.3-1-6.6-3.8-8.7.2 3.4-1.7 5.6-3.2 7.6C3.9 11.5 5 14 5 15.2 5 19.2 8 22 12 22z"/></svg>',
    globe: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
  };

  /* ---------- языки ---------- */
  const T = {
    ru: {
      seeCatalog: 'Смотреть каталог', writeWa: 'Написать в WhatsApp', minOrder: 'Мин. заказ', models: n => `${n} ${pl(n, 'модель', 'модели', 'моделей')}`,
      search: 'Поиск', all: 'Все', fav: 'Избранное', news: 'Новинки', howTitle: 'Как заказать',
      howText: 'Выберите модели, добавьте в заказ и отправьте его нам в WhatsApp — менеджер подтвердит наличие и рассчитает доставку.',
      writeManager: 'Написать менеджеру', updated: 'Каталог обновлён', checkout: 'Оформить', positions: n => `${n} ${pl(n, 'позиция', 'позиции', 'позиций')}`, inOrder: 'в заказе',
      soon: 'Каталог скоро появится', soonText: 'Напишите нам в WhatsApp — пришлём актуальные модели и цены.', nothing: 'Ничего не нашли', nothingText: 'Попробуйте другой запрос',
      favEmpty: 'Нажмите ♥ на товаре, чтобы отложить его сюда', perPc: '/шт', inPack: n => `в упаковке ${n} шт`, pack: n => `Упаковка ${n} шт`, art: 'Арт.',
      out: 'Нет в наличии', onOrder: 'Под заказ', mixTitle: n => `Цвета в упаковке · ${n}`, mixNote: 'В каждой упаковке — ассорти этих цветов', color: 'Цвет', assorted: 'Ассорти',
      size: 'Размер', allSizes: 'Все размеры', packF: 'В упаковке', mat: 'Состав', stock: 'Наличие', retail: 'Розничная цена', add: 'Добавить в заказ', ask: 'Задать вопрос в WhatsApp',
      added: 'Добавлено в заказ', packU: 'уп.', pcs: 'шт', yourOrder: 'Ваш заказ', sendSub: 'Отправим его менеджеру в WhatsApp', total: 'Итого',
      minOk: v => `✓ Минимальный заказ ${v} набран`, minLeft: v => `До минимального заказа осталось <b>${v}</b>`, namePh: 'Ваше имя и город (необязательно)',
      send: 'Отправить заказ в WhatsApp', clear: 'Очистить заказ', cleared: 'Заказ очищен', empty: 'Заказ пока пуст', noContact: 'Контакт не указан',
      repeat: 'Повторить прошлый заказ', repeated: 'Прошлый заказ в корзине', forYou: n => `${n}, подборка для вас`, left: 'Осталось', d: 'д', cdU: ['дн', 'ч', 'мин', 'сек'], promoL: 'Акция', addrL: 'адрес', minL: 'мин. заказ', modelsL: n => pl(n, 'модель', 'модели', 'моделей'),
      orderMsg: 'Здравствуйте! Заказ из каталога', hello: 'Здравствуйте! Пишу из онлайн-каталога', helloModel: 'Здравствуйте! Вопрос по модели', wantOrder: 'Здравствуйте! Хочу сделать оптовый заказ',
      cassortiShort: 'цвета ассорти', allSizesShort: 'все размеры', more: 'Подробнее', addOne: '+ 1 уп. в заказ', addOnePcs: '+ 1 шт в заказ', lang: 'Язык', cur: 'Валюта',
      favAdded: 'Добавлено в избранное', settings: 'Настройки', ofN: (a, b) => `${a} из ${b}`, story: 'Новинки', video: 'Видео', sale: 'СКИДКА', isnew: 'НОВИНКА', hit: 'ХИТ'
    },
    ky: {
      seeCatalog: 'Каталогду көрүү', writeWa: "WhatsApp'ка жазуу", minOrder: 'Мин. заказ', models: n => `${n} модель`,
      search: 'Издөө', all: 'Баары', fav: 'Тандалгандар', news: 'Жаңылар', howTitle: 'Кантип заказ берсе болот',
      howText: 'Моделдерди тандап, заказга кошуп, бизге WhatsApp аркылуу жөнөтүңүз — менеджер бар-жогун текшерип, жеткирүүнү эсептеп берет.',
      writeManager: 'Менеджерге жазуу', updated: 'Каталог жаңыланды', checkout: 'Заказ берүү', positions: n => `${n} товар`, inOrder: 'заказда',
      soon: 'Каталог жакында чыгат', soonText: 'WhatsApp аркылуу жазыңыз — жаңы моделдерди жана бааларды жиберебиз.', nothing: 'Эч нерсе табылган жок', nothingText: 'Башкача издеп көрүңүз',
      favEmpty: 'Товарды бул жерге сактоо үчүн ♥ басыңыз', perPc: '/даана', inPack: n => `пачкада ${n} даана`, pack: n => `Пачка ${n} даана`, art: 'Арт.',
      out: 'Азыр жок', onOrder: 'Заказ менен', mixTitle: n => `Пачкадагы түстөр · ${n}`, mixNote: 'Ар бир пачкада ушул түстөр аралаш', color: 'Түс', assorted: 'Аралаш',
      size: 'Өлчөм', allSizes: 'Бардык өлчөмдөр', packF: 'Пачкада', mat: 'Курамы', stock: 'Бар-жогу', retail: 'Чекене баасы', add: 'Заказга кошуу', ask: 'WhatsApp аркылуу суроо берүү',
      added: 'Заказга кошулду', packU: 'пач.', pcs: 'даана', yourOrder: 'Сиздин заказ', sendSub: 'Аны менеджерге WhatsApp аркылуу жөнөтөбүз', total: 'Жалпы',
      minOk: v => `✓ Минималдуу заказ ${v} толду`, minLeft: v => `Минималдуу заказга чейин <b>${v}</b> калды`, namePh: 'Атыңыз жана шаарыңыз (милдеттүү эмес)',
      send: "Заказды WhatsApp'ка жөнөтүү", clear: 'Заказды тазалоо', cleared: 'Заказ тазаланды', empty: 'Заказ азырынча бош', noContact: 'Байланыш көрсөтүлгөн эмес',
      repeat: 'Мурунку заказды кайталоо', repeated: 'Мурунку заказ себетте', forYou: n => `${n}, сиз үчүн тандалган каталог`, left: 'Калды', d: 'күн', cdU: ['күн', 'саат', 'мүн', 'сек'], promoL: 'Акция', addrL: 'дарек', minL: 'мин. заказ', modelsL: () => 'модель',
      orderMsg: 'Саламатсызбы! Каталогдон заказ', hello: 'Саламатсызбы! Онлайн-каталогдон жазып жатам', helloModel: 'Саламатсызбы! Бул модель боюнча суроо', wantOrder: 'Саламатсызбы! Дүңүнөн заказ бергим келет',
      cassortiShort: 'түстөр аралаш', allSizesShort: 'бардык өлчөмдөр', more: 'Толугураак', addOne: '+ 1 пачка заказга', addOnePcs: '+ 1 даана заказга', lang: 'Тил', cur: 'Валюта',
      favAdded: 'Тандалгандарга кошулду', settings: 'Жөндөөлөр', ofN: (a, b) => `${a} / ${b}`, story: 'Жаңылар', video: 'Видео', sale: 'АРЗАНДАТУУ', isnew: 'ЖАҢЫ', hit: 'ХИТ'
    }
  };
  const CAT_KY = { 'Женское': 'Аялдар үчүн', 'Мужское': 'Эркектер үчүн', 'Детское': 'Балдар үчүн', 'Другое': 'Башка' };
  const pl = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return a; if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return b; return c; };
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  let C = null, S = {}, cat = '', q = '';
  let lang = ls.get('cx-lang', null), cur = ls.get('cx-cur', null);
  let cart = ls.get('cx-cart', []), favs = ls.get('cx-fav', []), lastOrder = ls.get('cx-last', null);
  const params = new URLSearchParams(location.search);
  const forName = (params.get('for') || '').trim().slice(0, 40);
  if (params.get('lang') === 'ky' || params.get('lang') === 'ru') lang = params.get('lang');
  const L = () => T[lang] || T.ru;
  const saveCart = () => ls.set('cx-cart', cart);
  const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

  /* ---------- деньги ---------- */
  const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(',', '.').replace(/\s/g, '')); return isFinite(n) ? n : null; };
  const baseCur = () => (S.currency || '$').trim();
  function rateOf(c) { if (c === baseCur()) return 1; const r = (S.rates || []).find(x => x.cur === c); return r ? num(r.rate) : null; }
  const curNow = () => (cur && rateOf(cur) ? cur : baseCur());
  function fmt(n, c) {
    if (n == null) return '';
    c = c || curNow();
    const pre = ['$', '€', '£'].includes(c);
    let v = pre ? (Number.isInteger(n) ? String(n) : n.toFixed(2)) : String(Math.round(n));
    v = v.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return pre ? c + v : v + ' ' + c;
  }
  const money = n => fmt(n == null ? null : n * (rateOf(curNow()) || 1));
  const CODES = { '$': 'USD', '€': 'EUR', '₽': 'RUB', '₸': 'KZT', 'сом': 'KGS', 'KGS': 'KGS', 'тг': 'KZT' };
  const curCode = () => CODES[baseCur()] || 'USD';
  function track(fb, ga, fbP, gaP) {
    try { if (window.fbq && fb) window.fbq('track', fb, fbP || {}); } catch (e) {}
    try { if (window.gtag && ga) window.gtag('event', ga, gaP || {}); } catch (e) {}
  }

  const img = p => p ? BASE + p : '';
  const digits = s => String(s || '').replace(/\D/g, '');
  const wa = msg => { const n = digits(S.whatsapp); return n ? 'https://wa.me/' + n + (msg ? '?text=' + encodeURIComponent(msg) : '') : ''; };
  const sw = c => c.photo ? `background-image:url(${img(c.photo.t)})` : c.hex === 'multi' ? 'background:conic-gradient(#e74c3c,#f1c40f,#2ecc71,#3498db,#9b59b6,#e74c3c)' : `background:${c.hex || '#ccc'}`;
  const catOf = p => (p.category || '').trim() || 'Другое';
  const catLabel = c => lang === 'ky' && CAT_KY[c] ? CAT_KY[c] : c;
  const isMix = p => p.colorMix !== false && (p.colors || []).length > 1;
  function toast(t) {
    let el = root.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; root.appendChild(el); }
    el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 1800);
  }

  /* ---------- загрузка ---------- */
  async function load() {
    const el = document.getElementById('cx-data');
    if (el) { try { C = JSON.parse(el.textContent); } catch (e) {} }
    try {
      const r = await fetch(BASE + 'catalog.json?t=' + Math.floor(Date.now() / 30000), { cache: 'no-store' });
      if (r.ok) { const fresh = await r.json(); if (!C || (fresh.updatedAt || 0) >= (C.updatedAt || 0)) C = fresh; }
    } catch (e) {}
    C = C || { store: {}, products: [], categories: [] };
    S = Object.assign({ name: 'CASSINO', slogan: 'Трусы оптом по лучшим ценам', currency: '$', accent: '#A8324A', showPrices: true, rates: [] }, C.store || {});
    if (!lang) lang = (navigator.language || '').toLowerCase().startsWith('ky') ? 'ky' : 'ru';
    root.style.setProperty('--accent', S.accent || '#A8324A');
    const ids = new Set(C.products.map(p => p.id));
    cart = cart.filter(l => ids.has(l.id)); favs = favs.filter(id => ids.has(id));
    render();
  }

  /* ---------- общий рендер ---------- */
  function cats() {
    const order = C.categories || [];
    return [...new Set(C.products.map(catOf))].sort((a, b) => { const ia = order.indexOf(a), ib = order.indexOf(b); return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib); });
  }
  // фирменная плитка-логотип: своё лого на белом стекле или монограмма «C» на градиенте
  const monoInner = () => { const ch = ((S.name || 'C').trim()[0] || 'C').toUpperCase(); return /[CС]/.test(ch) ? '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M68.2 63.7A20.5 20.5 0 1 1 68.2 36.3" fill="none" stroke="#fff" stroke-width="10.5" stroke-linecap="round"/></svg>' : `<b>${esc(ch)}</b>`; };
  const logoHtml = cls => S.logo ? `<div class="${cls} lg-img"><img src="${img(S.logo)}" alt=""></div>` : `<div class="${cls} mg">${monoInner()}</div>`;
  function newsList() {
    let n = C.products.filter(p => p.badges && p.badges.new && p.stock !== 'out');
    if (!n.length) { const lim = Date.now() - 30 * 864e5; n = C.products.filter(p => (p.createdAt || 0) > lim && p.stock !== 'out').sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)); }
    return n.filter(p => (p.photos && p.photos[0]) || p.video).slice(0, 12);
  }
  const promoOn = () => !!(S.promo && S.promo.text && (!S.promo.until || S.promo.until > Date.now()));
  const promoText = () => lang === 'ky' && S.promo.textKy ? S.promo.textKy : S.promo.text;
  function countdown() {
    if (!S.promo || !S.promo.until) return '';
    let s = Math.max(0, Math.floor((S.promo.until - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
    const pad = x => String(x).padStart(2, '0');
    return `${L().left} ${d ? d + ' ' + L().d + ' ' : ''}${pad(h)}:${pad(m)}:${pad(s)}`;
  }
  // таймер акции плитками, как в iOS
  function cdTiles() {
    let s = Math.max(0, Math.floor((S.promo.until - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
    const pad = x => String(x).padStart(2, '0'), u = L().cdU;
    return (d ? [[d, u[0]]] : []).concat([[pad(h), u[1]], [pad(m), u[2]], [pad(s), u[3]]]).map(([v, k]) => `<span><b>${v}</b><small>${k}</small></span>`).join('');
  }
  const slogan = () => lang === 'ky' && S.sloganKy ? S.sloganKy : (S.slogan || 'Трусы оптом по лучшим ценам');
  const brandLetters = name => [...name].map((ch, i) => `<span style="animation-delay:${0.25 + i * 0.06}s">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('');
  const thumbOf = p => (p.photos && p.photos[0]) || p.video;

  function render() {
    const n = C.products.length, l = L();
    document.documentElement.lang = lang === 'ky' ? 'ky' : 'ru';
    const photos = C.products.filter(p => p.photos && p.photos[0]).slice(0, 14).map(p => img(p.photos[0].t));
    const strip = photos.length >= 3 ? [...photos, ...photos].map(u => `<div style="background-image:url(${u})"></div>`).join('') : '';
    const news = newsList();
    const nm = (S.name || 'CASSINO');
    const facts = [];
    if (S.minOrderSum) facts.push([money(S.minOrderSum), l.minL, 'ac']);
    if (n) facts.push([String(n), l.modelsL(n)]);
    if (S.address) facts.push([S.address.split(',')[0].replace(/^\s*(г\.|г\s|город\s|ш\.)\s*/i, '').trim(), l.addrL]);
    root.innerHTML = `
      <header class="hero">
        <div class="aura" aria-hidden="true"><i></i><i></i><i></i></div>
        <button class="prefs glass" data-prefs>${I.globe}<span>${lang === 'ky' ? 'KG' : 'RU'} · ${esc(curNow())}</span></button>
        <div class="hero-in">
          <div class="logo-wrap">${logoHtml('logo')}</div>
          ${forName ? `<div class="for up d1"><i>${esc([...forName.trim()][0] || '')}</i><span>${esc(l.forYou('\u0001')).replace('\u0001', `<b>${esc(forName)}</b>`)}</span></div>` : ''}
          <h1 class="brand" id="cx-brand" style="font-size:min(${Math.min(14.5, 84 / Math.max(1, [...nm].length * 0.8)).toFixed(2)}vw,92px)">${brandLetters(nm)}</h1>
          <p class="slogan up d2">${esc(slogan())}</p>
          <div class="stack">
            ${promoOn() ? `<div class="promo up d3"><span class="pr-tag">${I.fire}${l.promoL}</span><b class="pr-t">${esc(promoText())}</b>${S.promo.until ? `<div class="cd" data-cdbox>${cdTiles()}</div>` : ''}</div>` : ''}
            ${facts.length ? `<div class="stats up d3" style="grid-template-columns:repeat(${facts.length},1fr)">${facts.map(([v, k, c]) => `<div><b class="${c || ''}">${esc(v)}</b><span>${esc(k)}</span></div>`).join('')}</div>` : ''}
            <div class="cta up d4">
              <a class="btn primary" href="#cx-cat">${l.seeCatalog}${I.down}</a>
              ${wa() ? `<a class="btn wa" href="${wa(l.hello + ' ' + (S.name || ''))}" target="_blank" rel="noopener">${I.chat}${l.writeWa}</a>` : ''}
            </div>
          </div>
        </div>
        ${strip ? `<div class="marquee up d5"><div class="track">${strip}</div></div>` : ''}
        <a class="scroll-hint up d5" href="#cx-cat" aria-label="↓">${I.down}</a>
      </header>
      ${news.length ? `<section class="stories wrap"><div class="st-h">${l.news}</div><div class="st-row">${news.map((p, i) => `<button class="st" data-story="${i}"><span class="st-ring"><span class="st-img" style="background-image:url(${img(thumbOf(p).t)})"></span></span><small>${esc(p.article ? l.art + ' ' + p.article : p.name)}</small></button>`).join('')}</div></section>` : ''}
      <div class="bar" id="cx-cat">
        <div class="bar-in">
          <a class="mini" href="#top" data-top>${S.logo ? `<i style="background-image:url(${img(S.logo)})"></i>` : `<i class="mg">${monoInner()}</i>`}<span>${esc(nm)}</span></a>
          <label class="srch">${I.search}<input id="cx-q" placeholder="${l.search}" value="${esc(q)}" enterkeyhint="search"></label>
          <button class="bag" id="cx-bag" data-cart aria-label="${l.yourOrder}">${I.bag}<b id="cx-bc" style="display:none"></b></button>
        </div>
        <div class="chips" id="cx-chips"></div>
        ${promoOn() ? `<div class="promo-line"><span>${I.fire}${esc(promoText())}</span>${S.promo.until ? `<small data-cd>${esc(countdown())}</small>` : ''}</div>` : ''}
      </div>
      <main class="wrap" id="cx-list"></main>
      <div class="wrap">
        <div class="info">
          <h3>${l.howTitle}</h3>
          <p>${esc((lang === 'ky' ? '' : S.terms) || l.howText)}</p>
          ${wa() ? `<a class="btn wa" href="${wa(l.wantOrder)}" target="_blank" rel="noopener">${I.chat}${l.writeManager}</a>` : ''}
        </div>
      </div>
      <footer class="foot">
        <div class="fb">${esc(nm)}</div>
        ${S.whatsapp ? `WhatsApp: <a href="${wa()}">${esc(S.whatsapp)}</a><br>` : ''}
        ${S.instagram ? `Instagram: <a href="https://instagram.com/${esc(S.instagram.replace(/^@/, ''))}" target="_blank" rel="noopener">@${esc(S.instagram.replace(/^@/, ''))}</a><br>` : ''}
        ${S.telegram ? `Telegram: <a href="https://t.me/${esc(S.telegram.replace(/^@/, ''))}" target="_blank" rel="noopener">@${esc(S.telegram.replace(/^@/, ''))}</a><br>` : ''}
        ${S.address ? esc(S.address) + '<br>' : ''}
        ${C.updatedAt ? l.updated + ' ' + new Date(C.updatedAt).toLocaleDateString(lang === 'ky' ? 'ky-KG' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
      </footer>
      <div class="obar" id="cx-obar"><div class="t"><b id="cx-ot"></b><small id="cx-os"></small></div><button class="btn accent" data-cart>${l.checkout}</button></div>
      ${wa() ? `<a class="wafab" id="cx-fab" href="${wa(l.hello + ' ' + (S.name || ''))}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.chat}</a>` : ''}`;
    renderChips(); renderList(); updateBar();
    const qi = root.querySelector('#cx-q');
    qi.oninput = () => { q = qi.value; renderList(); };
    root.querySelector('[data-top]').onclick = e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    root.querySelectorAll('a[href="#cx-cat"]').forEach(a => a.onclick = e => { e.preventDefault(); root.querySelector('#cx-cat').scrollIntoView({ behavior: 'smooth' }); });
    const st = root.querySelector('.st-row'); if (st) st.onclick = e => { const b = e.target.closest('[data-story]'); if (b) openStories(+b.dataset.story); };
    // бренд собирается по буквам, потом по нему пробегает блик
    clearTimeout(render.bt);
    render.bt = setTimeout(() => { const b = root.querySelector('#cx-brand'); if (b) { b.textContent = nm; b.classList.add('shine'); } }, 1300 + nm.length * 60);
    clearInterval(render.cd);
    if (promoOn() && S.promo.until) render.cd = setInterval(() => { if (!promoOn()) { clearInterval(render.cd); return render(); } root.querySelectorAll('[data-cd]').forEach(e => e.textContent = countdown()); root.querySelectorAll('[data-cdbox]').forEach(e => e.innerHTML = cdTiles()); }, 1000);
  }
  root.addEventListener('click', e => {
    if (e.target.closest('[data-cart]')) openCart();
    if (e.target.closest('[data-prefs]')) openPrefs();
    const a = e.target.closest('a[href^="https://wa.me"]'); if (a) track('Contact', 'contact', {}, { method: 'whatsapp' });
  });

  function renderChips() {
    const cs = cats(), l = L();
    const el = root.querySelector('#cx-chips'); if (!el) return;
    let h = '';
    if (!cart.length && lastOrder && lastOrder.items && lastOrder.items.some(x => C.products.find(p => p.id === x.id))) h += `<button class="chip rep" data-rep>${I.repeat}${l.repeat}</button>`;
    if (cs.length > 1 || favs.length) h += `<button class="chip ${!cat ? 'on' : ''}" data-c="">${l.all}</button>`;
    if (favs.length) h += `<button class="chip fav ${cat === '♥' ? 'on' : ''}" data-c="♥">${I.heart}${favs.length}</button>`;
    if (cs.length > 1) h += cs.map(c => `<button class="chip ${cat === c ? 'on' : ''}" data-c="${esc(c)}">${esc(catLabel(c))}<small>${C.products.filter(p => catOf(p) === c).length}</small></button>`).join('');
    el.innerHTML = h; el.style.display = h ? '' : 'none';
    el.onclick = e => {
      if (e.target.closest('[data-rep]')) return repeatOrder();
      const b = e.target.closest('[data-c]'); if (!b) return;
      cat = b.dataset.c; vib(8); renderChips(); renderList();
      const bar = root.querySelector('#cx-cat');
      window.scrollTo({ top: window.scrollY + bar.getBoundingClientRect().top + 1, behavior: 'smooth' });
    };
  }
  function priceTag(p) {
    const pr = num(p.priceOpt);
    return S.showPrices && pr != null ? `<b>${esc(money(pr))}<small>${L().perPc}</small></b>` : '';
  }
  function card(p, i) {
    const ph = p.photos && p.photos[0] || (p.video && { t: p.video.t });
    const b = p.badges || {}, l = L();
    const tag = b.sale ? `<span class="tag sale">${l.sale}</span>` : b.new ? `<span class="tag glass">${l.isnew}</span>` : b.hit ? `<span class="tag glass">${l.hit}</span>` : '';
    const q2 = num(p.packQty), fav = favs.includes(p.id);
    const dots = (p.colors || []).length ? `<div class="dots glass">${p.colors.slice(0, 5).map(c => `<i class="dot" style="${sw(c)}"></i>`).join('')}${p.colors.length > 5 ? `<small>+${p.colors.length - 5}</small>` : ''}</div>` : '';
    return `<div class="card" data-id="${esc(p.id)}" style="animation-delay:${Math.min(i, 12) * 40}ms" role="button" tabindex="0">
      <div class="ph">${ph ? `<img loading="lazy" src="${img(ph.t)}" alt="${esc(p.name)}" onload="this.classList.add('ok')">` : ''}${tag}${dots}
        <button class="hrt glass ${fav ? 'on' : ''}" data-fav="${esc(p.id)}" aria-label="♥">${I.heart}</button>
        ${p.video ? `<span class="vb glass">${I.play}</span>` : ''}
        ${p.stock === 'out' ? `<div class="out">${l.out}</div>` : ''}</div>
      <div class="bd">
        ${p.article ? `<div class="art">${l.art} ${esc(p.article)}</div>` : ''}
        <div class="nm">${esc(p.name || 'Модель')}</div>
        <div class="pr"><div>${priceTag(p)}${q2 ? `<span class="pk">${l.inPack(q2)}</span>` : ''}</div>${p.stock !== 'out' ? `<span class="plus">${I.plus}</span>` : ''}</div>
      </div></div>`;
  }
  let listOrder = [];
  function renderList() {
    const el = root.querySelector('#cx-list'), l = L();
    const s = q.trim().toLowerCase();
    const items = C.products.filter(p => (!cat || (cat === '♥' ? favs.includes(p.id) : catOf(p) === cat)) && (!s || `${p.article} ${p.name} ${p.material} ${(p.colors || []).map(c => c.name).join(' ')}`.toLowerCase().includes(s)));
    if (!C.products.length) { el.innerHTML = `<div class="empty"><b>${l.soon}</b>${l.soonText}</div>`; listOrder = []; return; }
    if (!items.length) { el.innerHTML = `<div class="empty"><b>${cat === '♥' ? '♥' : l.nothing}</b>${cat === '♥' ? l.favEmpty : l.nothingText}</div>`; listOrder = []; return; }
    const groups = [];
    if (cat === '♥') groups.push([l.fav, items]);
    else cats().forEach(c => { const g = items.filter(p => catOf(p) === c); if (g.length) groups.push([catLabel(c), g]); });
    listOrder = groups.flatMap(g => g[1].map(p => p.id));
    let k = 0;
    el.innerHTML = groups.map(([c, g]) => `<section class="sec"><h2>${esc(c)}</h2><div class="cnt">${esc(l.models(g.length))}</div><div class="grid">${g.map(p => card(p, k++)).join('')}</div></section>`).join('');
    el.onclick = e => {
      const f = e.target.closest('[data-fav]'); if (f) { e.stopPropagation(); return toggleFav(f.dataset.fav); }
      const c = e.target.closest('.card'); if (c) openProduct(c.dataset.id);
    };
  }
  function toggleFav(id) {
    const on = !favs.includes(id);
    favs = on ? [...favs, id] : favs.filter(x => x !== id); ls.set('cx-fav', favs);
    root.querySelectorAll(`[data-fav="${CSS.escape(id)}"]`).forEach(b => { b.classList.toggle('on', on); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); });
    vib(on ? 12 : 6); if (on) toast(L().favAdded);
    renderChips(); if (cat === '♥') renderList();
  }

  /* ---------- окна ---------- */
  let shadeEl = null, skipPop = 0;
  const back = () => { skipPop++; history.back(); };
  function openSheet(html, onMount, cls) {
    closeSheet(true, true);
    shadeEl = document.createElement('div'); shadeEl.className = 'shade';
    shadeEl.innerHTML = `<div class="sheet ${cls || ''}"><button class="x glass" data-close aria-label="×">${I.x}</button>${html}</div>`;
    shadeEl.addEventListener('click', e => { if (e.target === shadeEl || e.target.closest('[data-close]')) closeSheet(); });
    root.appendChild(shadeEl); document.documentElement.style.overflow = 'hidden';
    if (!(history.state && history.state.cx)) history.pushState({ cx: 1 }, '');
    onMount && onMount(shadeEl.firstElementChild);
  }
  function closeSheet(fromPop, keepHistory) {
    if (!shadeEl) return;
    const el = shadeEl; shadeEl = null;
    el.classList.add('closing'); setTimeout(() => el.remove(), 220);
    document.documentElement.style.overflow = '';
    if (!fromPop && !keepHistory && history.state && history.state.cx) back();
  }
  window.addEventListener('popstate', () => { if (skipPop > 0) { skipPop--; return; } if (viewerEl) return closeViewer(true); if (storyEl) return closeStories(true); closeSheet(true); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (viewerEl) closeViewer(); else if (storyEl) closeStories(); else closeSheet(); } });

  function openPrefs() {
    const l = L();
    const curs = [baseCur(), ...(S.rates || []).filter(r => num(r.rate)).map(r => r.cur)];
    openSheet(`<div class="ct"><h3>${l.settings}</h3>
      <div class="lbl">${l.lang}</div><div class="opts"><button class="op ${lang === 'ru' ? 'on' : ''}" data-l="ru">Русский</button><button class="op ${lang === 'ky' ? 'on' : ''}" data-l="ky">Кыргызча</button></div>
      ${curs.length > 1 ? `<div class="lbl">${l.cur}</div><div class="opts">${curs.map(c => `<button class="op ${curNow() === c ? 'on' : ''}" data-cu="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      <div class="mixnote">${curs.slice(1).map(c => `1 ${esc(baseCur())} = ${esc(String(rateOf(c)))} ${esc(c)}`).join(' · ')}</div>` : ''}
      <div style="height:22px"></div></div>`, el => {
      el.onclick = e => {
        const a = e.target.closest('[data-l]'), b = e.target.closest('[data-cu]');
        if (a) { lang = a.dataset.l; ls.set('cx-lang', lang); }
        if (b) { cur = b.dataset.cu; ls.set('cx-cur', cur); }
        if (a || b) { vib(8); closeSheet(); setTimeout(render, 230); }
      };
    });
  }

  /* ---------- товар ---------- */
  function slidesOf(p) {
    const out = [];
    if (p.video) out.push({ video: img(p.video.v), poster: img(p.video.t) });
    (p.photos || []).forEach(ph => out.push({ src: img(ph.f || ph.t) }));
    (p.colors || []).filter(c => c.photo).forEach(c => out.push({ src: img(c.photo.f || c.photo.t), cap: c.name, color: c.name }));
    return out;
  }
  function openProduct(id, dir) {
    const p = C.products.find(x => x.id === id); if (!p) return;
    const l = L();
    const slides = slidesOf(p), colors = p.colors || [], sizes = p.sizes || [];
    const pr = num(p.priceOpt), pq = num(p.packQty), mix = isMix(p);
    let selColor = colors.length === 1 ? colors[0].name : '', selSize = sizes.length === 1 ? sizes[0] : '', packs = 1;
    const facts = [];
    if (pq) facts.push([l.packF, pq + ' ' + l.pcs]);
    if (p.material) facts.push([l.mat, p.material]);
    (p.extra || []).forEach(e => (e.k || e.v) && facts.push([e.k, e.v]));
    if (p.stock === 'order') facts.push([l.stock, l.onOrder]);
    if (S.showRetail && p.priceRetail) facts.push([l.retail, money(num(p.priceRetail)) || p.priceRetail]);
    const out = p.stock === 'out';
    const pos = listOrder.indexOf(id), fav = favs.includes(id);
    track('ViewContent', 'view_item', { content_ids: [p.article || p.id], content_name: p.name, content_type: 'product', value: pr || 0, currency: curCode() },
      { currency: curCode(), value: pr || 0, items: [{ item_id: p.article || p.id, item_name: p.name, item_category: catOf(p), price: pr || 0 }] });
    openSheet(`
      <div class="gwrap">
        ${slides.length ? `<div class="gal" id="g">${slides.map((s, i) => s.video ? `<figure data-i="${i}"><video src="${s.video}" poster="${s.poster}" muted loop playsinline autoplay preload="metadata"></video><figcaption class="glass vcap">${I.play}${l.video}</figcaption></figure>` : `<figure data-i="${i}"><img src="${s.src}" alt="" ${i ? 'loading="lazy"' : ''}>${s.cap ? `<figcaption class="glass">${esc(s.cap)}</figcaption>` : ''}</figure>`).join('')}</div>` : '<div class="gal empty-g"></div>'}
        <button class="hrt big glass ${fav ? 'on' : ''}" data-fav="${esc(p.id)}">${I.heart}</button>
        ${pos >= 0 && listOrder.length > 1 ? `<div class="nav glass"><button data-nav="-1" ${pos === 0 ? 'disabled' : ''}>${I.left}</button><span>${l.ofN(pos + 1, listOrder.length)}</span><button data-nav="1" ${pos === listOrder.length - 1 ? 'disabled' : ''}>${I.right}</button></div>` : ''}
      </div>
      ${slides.length > 1 ? `<div class="pager" id="pg">${slides.map((s, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}
      <div class="pd" id="pd">
        ${p.article ? `<div class="art">${l.art} ${esc(p.article)}</div>` : ''}
        <h3>${esc(p.name || 'Модель')}</h3>
        ${S.showPrices && pr != null ? `<div class="price"><b>${esc(money(pr))}<small>${l.perPc}</small></b>${pq ? `<span>${l.pack(pq)}<br><b>${esc(money(Math.round(pr * pq * 100) / 100))}</b></span>` : ''}</div>` : ''}
        ${colors.length ? (mix
          ? `<div class="lbl">${l.mixTitle(colors.length)}</div><div class="opts" id="oc">${colors.map(c => `<button class="op op-i" data-v="${esc(c.name)}"><i class="dot" style="${sw(c)}"></i>${esc(c.name || '•')}</button>`).join('')}</div><div class="mixnote">${l.mixNote}</div>`
          : `<div class="lbl">${l.color}${colors.length > 1 ? ' · ' + colors.length : ''}</div><div class="opts" id="oc">${colors.length > 1 ? `<button class="op on" data-v="">${l.assorted}</button>` : ''}${colors.map(c => `<button class="op ${selColor === c.name ? 'on' : ''}" data-v="${esc(c.name)}"><i class="dot" style="${sw(c)}"></i>${esc(c.name || '•')}</button>`).join('')}</div>`) : ''}
        ${sizes.length ? `<div class="lbl">${l.size}</div><div class="opts" id="os">${sizes.length > 1 ? `<button class="op on" data-v="">${l.allSizes}</button>` : ''}${sizes.map(s => `<button class="op ${sizes.length === 1 ? 'on' : ''}" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</div>` : ''}
        ${facts.length ? `<div class="facts2">${facts.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>` : ''}
        ${p.description ? `<p class="desc">${esc(p.description)}</p>` : ''}
        ${out ? '' : `<div class="qty"><div class="step"><button data-q="-1" aria-label="−">${I.minus}</button><b id="qn">1</b><button data-q="1" aria-label="+">${I.plus}</button></div><div class="sum" id="qs"></div></div>`}
      </div>
      <div class="acts">
        ${out ? `<button class="btn ghost" disabled>${l.out}</button>` : `<button class="btn primary" id="add">${I.bag}${l.add}</button>`}
        ${wa() ? `<a class="ask" href="${wa(l.helloModel + ' ' + [p.article ? l.art + ' ' + p.article : '', p.name].filter(Boolean).join(' — '))}" target="_blank" rel="noopener">${l.ask}</a>` : ''}
      </div>`, el => {
      if (dir) el.classList.add(dir > 0 ? 'from-r' : 'from-l');
      const upd = () => {
        const qs = el.querySelector('#qs'); if (!qs) return;
        el.querySelector('#qn').textContent = packs;
        const pcs = pq ? packs * pq : packs;
        qs.innerHTML = `${packs} ${pq ? l.packU : l.pcs}${pq ? ` · ${pcs} ${l.pcs}` : ''}${S.showPrices && pr != null ? `<b>${esc(money(Math.round(pr * pcs * 100) / 100))}</b>` : ''}`;
      };
      upd();
      el.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { packs = Math.max(1, Math.min(999, packs + +b.dataset.q)); vib(6); upd(); });
      const g = el.querySelector('#g'), pg = el.querySelector('#pg');
      if (g && pg) g.addEventListener('scroll', () => { const i = Math.round(g.scrollLeft / g.clientWidth); pg.querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k === i)); }, { passive: true });
      const photoSlides = slides.filter(s => !s.video);
      if (g) g.onclick = e => { const f = e.target.closest('figure'); if (f && !f.querySelector('video')) openViewer(photoSlides, photoSlides.indexOf(slides[+f.dataset.i])); };
      const oc = el.querySelector('#oc');
      if (oc) oc.onclick = e => {
        const b = e.target.closest('.op'); if (!b) return;
        if (!mix) { selColor = b.dataset.v; oc.querySelectorAll('.op').forEach(x => x.classList.toggle('on', x === b)); vib(6); }
        const k = slides.findIndex(s => s.color && s.color === b.dataset.v);
        if (k >= 0 && g) g.scrollTo({ left: k * g.clientWidth, behavior: 'smooth' });
      };
      const os = el.querySelector('#os');
      if (os) os.onclick = e => { const b = e.target.closest('.op'); if (!b) return; selSize = b.dataset.v; os.querySelectorAll('.op').forEach(x => x.classList.toggle('on', x === b)); vib(6); };
      const hb = el.querySelector('.hrt.big'); if (hb) hb.onclick = () => toggleFav(p.id);
      const go = d => { const ni = pos + d; if (ni < 0 || ni >= listOrder.length) return; vib(8); openProduct(listOrder[ni], d); };
      el.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => go(+b.dataset.nav));
      const pd = el.querySelector('#pd'); let sx = 0, sy = 0;
      pd.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      pd.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 70 && Math.abs(dy) < 45 && pos >= 0) go(dx < 0 ? 1 : -1); }, { passive: true });
      const add = el.querySelector('#add');
      if (add) add.onclick = () => {
        const src = el.querySelector('#g figure img, #g figure video');
        addToCart(p, mix ? '' : selColor, selSize, packs);
        flyToCart(src);
        closeSheet();
      };
    });
  }
  function addToCart(p, color, size, packs) {
    const key = [p.id, color || '', size || ''].join('|');
    const ex = cart.find(l => l.key === key);
    if (ex) ex.packs += packs; else cart.push({ key, id: p.id, color: color || '', size: size || '', packs });
    const pr = num(p.priceOpt), pq = num(p.packQty), pcs = pq ? packs * pq : packs, val = pr != null ? Math.round(pr * pcs * 100) / 100 : 0;
    track('AddToCart', 'add_to_cart', { content_ids: [p.article || p.id], content_name: p.name, content_type: 'product', value: val, currency: curCode() },
      { currency: curCode(), value: val, items: [{ item_id: p.article || p.id, item_name: p.name, quantity: pcs, price: pr || 0 }] });
    saveCart(); vib([10, 40, 14]); renderChips(); toast(L().added);
    setTimeout(updateBar, 450);
  }
  function flyToCart(srcEl) {
    const bag = root.querySelector('#cx-bag');
    if (!srcEl || !bag) return;
    const a = srcEl.getBoundingClientRect();
    const bb = bag.getBoundingClientRect();
    const b = bb.bottom > 0 && bb.top < innerHeight ? bb : { left: innerWidth / 2 - 22, top: innerHeight - 60, width: 44, height: 44 };
    const fly = document.createElement('div'); fly.className = 'fly';
    const src = srcEl.tagName === 'VIDEO' ? srcEl.poster : (srcEl.currentSrc || srcEl.src || (getComputedStyle(srcEl).backgroundImage || '').replace(/^url\(["']?|["']?\)$/g, ''));
    fly.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;background-image:url("${src}")`;
    root.appendChild(fly);
    const tx = b.left + b.width / 2 - (a.left + a.width / 2), ty = b.top + b.height / 2 - (a.top + a.height / 2);
    const s = Math.max(0.05, 44 / a.width);
    const an = fly.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1, borderRadius: '24px' },
      { transform: `translate(${tx * 0.4}px,${ty * 0.25 - 60}px) scale(0.42)`, opacity: 1, borderRadius: '40px', offset: 0.45 },
      { transform: `translate(${tx}px,${ty}px) scale(${s})`, opacity: 0.5, borderRadius: '50%' }
    ], { duration: 720, easing: 'cubic-bezier(.5,0,.3,1)' });
    an.onfinish = () => { fly.remove(); [root.querySelector('#cx-bag'), root.querySelector('#cx-obar')].forEach(x => { if (!x) return; x.classList.remove('bump'); void x.offsetWidth; x.classList.add('bump'); }); };
  }

  /* ---------- просмотр фото с увеличением ---------- */
  let viewerEl = null;
  function openViewer(slides, start) {
    if (!slides.length) return;
    viewerEl = document.createElement('div'); viewerEl.className = 'viewer';
    viewerEl.innerHTML = `<button class="x glass" data-vx>${I.x}</button><div class="vtrack">${slides.map(s => `<div class="vslide"><img src="${s.src}" alt="" draggable="false"></div>`).join('')}</div><div class="vcount glass"></div>`;
    root.appendChild(viewerEl); history.pushState({ cx: 2 }, '');
    const trackEl = viewerEl.querySelector('.vtrack'), cnt = viewerEl.querySelector('.vcount');
    const imgs = [...viewerEl.querySelectorAll('.vslide img')];
    let idx = Math.max(0, start), scale = 1, tx = 0, ty = 0;
    const apply = () => { imgs[idx].style.transform = `translate(${tx}px,${ty}px) scale(${scale})`; };
    const resetZoom = () => { scale = 1; tx = ty = 0; imgs.forEach(im => { im.style.transition = 'transform .25s'; im.style.transform = ''; }); };
    const setIdx = (i, anim) => { idx = Math.max(0, Math.min(slides.length - 1, i)); trackEl.style.transition = anim ? 'transform .3s cubic-bezier(.2,.8,.2,1)' : 'none'; trackEl.style.transform = `translateX(${-idx * 100}%)`; cnt.textContent = `${idx + 1} / ${slides.length}`; resetZoom(); };
    setIdx(idx, false);
    const pts = new Map(); let startDist = 0, startScale = 1, lastTap = 0, sx = 0, sy = 0, stx = 0, sty = 0, swipeDx = 0, moved = false;
    viewerEl.addEventListener('pointerdown', e => {
      if (e.target.closest('[data-vx]')) return;
      viewerEl.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = false;
      imgs[idx].style.transition = 'none';
      if (pts.size === 2) { const [a, b] = [...pts.values()]; startDist = Math.hypot(a.x - b.x, a.y - b.y); startScale = scale; }
      else { sx = e.clientX; sy = e.clientY; stx = tx; sty = ty; swipeDx = 0; }
    });
    viewerEl.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { const [a, b] = [...pts.values()]; scale = Math.max(1, Math.min(5, startScale * Math.hypot(a.x - b.x, a.y - b.y) / startDist)); moved = true; apply(); }
      else if (pts.size === 1) {
        const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
        if (scale > 1.02) { tx = stx + dx; ty = sty + dy; apply(); }
        else { swipeDx = dx; trackEl.style.transition = 'none'; trackEl.style.transform = `translateX(calc(${-idx * 100}% + ${dx}px))`; }
      }
    });
    const up = e => {
      pts.delete(e.pointerId);
      if (pts.size) return;
      const now = Date.now();
      if (scale <= 1.02) {
        if (Math.abs(swipeDx) > 60) setIdx(idx + (swipeDx < 0 ? 1 : -1), true); else setIdx(idx, true);
        if (!moved) { if (now - lastTap < 300) { scale = 2.5; const r = imgs[idx].getBoundingClientRect(); tx = (r.left + r.width / 2 - e.clientX) * 1.5; ty = (r.top + r.height / 2 - e.clientY) * 1.5; imgs[idx].style.transition = 'transform .25s'; apply(); lastTap = 0; } else lastTap = now; }
      } else if (!moved) { if (now - lastTap < 300) { resetZoom(); lastTap = 0; } else lastTap = now; }
    };
    viewerEl.addEventListener('pointerup', up); viewerEl.addEventListener('pointercancel', up);
    viewerEl.querySelector('[data-vx]').onclick = () => closeViewer();
  }
  function closeViewer(fromPop) {
    if (!viewerEl) return; viewerEl.remove(); viewerEl = null;
    if (!fromPop && history.state && history.state.cx === 2) back();
  }

  /* ---------- истории «Новинки» ---------- */
  let storyEl = null;
  function openStories(start) {
    const list = newsList(); if (!list.length) return;
    const l = L(); let i = start, timer = null, t0 = 0, paused = false, elapsed = 0;
    const DUR = 5000;
    storyEl = document.createElement('div'); storyEl.className = 'stories-v';
    storyEl.innerHTML = `<div class="sv-bars">${list.map(() => '<i><em></em></i>').join('')}</div>
      <div class="sv-top">${S.logo ? `<i style="background-image:url(${img(S.logo)})"></i>` : `<i class="mono">${esc((S.name || 'C')[0])}</i>`}<b>${esc(S.name || 'CASSINO')}</b><span>${l.story}</span><button class="sv-x" data-sx>${I.x}</button></div>
      <div class="sv-media"></div>
      <button class="sv-prev" aria-label="‹"></button><button class="sv-next" aria-label="›"></button>
      <div class="sv-card glass"></div>`;
    root.appendChild(storyEl); history.pushState({ cx: 3 }, ''); document.documentElement.style.overflow = 'hidden';
    const bars = [...storyEl.querySelectorAll('.sv-bars em')];
    const show = k => {
      i = k; const p = list[i]; if (!p) return closeStories();
      bars.forEach((b, j) => { b.style.width = j < i ? '100%' : '0%'; });
      const m = storyEl.querySelector('.sv-media');
      m.innerHTML = p.video ? `<video src="${img(p.video.v)}" poster="${img(p.video.t)}" muted autoplay playsinline loop></video>` : `<div class="sv-img" style="background-image:url(${img(p.photos[0].f || p.photos[0].t)})"></div>`;
      const pr = num(p.priceOpt), pq = num(p.packQty);
      storyEl.querySelector('.sv-card').innerHTML = `<div class="sv-t"><small>${p.article ? l.art + ' ' + esc(p.article) : ''}</small><b>${esc(p.name || '')}</b>${S.showPrices && pr != null ? `<span class="svp">${esc(money(pr))}<small>${l.perPc}</small></span>` : ''}</div>
        <div class="sv-btns"><button class="btn ghost" data-more>${l.more}</button>${p.stock !== 'out' ? `<button class="btn primary" data-q1>${pq ? l.addOne : l.addOnePcs}</button>` : ''}</div>`;
      elapsed = 0; run();
    };
    const run = () => {
      clearInterval(timer); t0 = Date.now() - elapsed;
      timer = setInterval(() => { if (paused) return; elapsed = Date.now() - t0; bars[i].style.width = Math.min(100, elapsed / DUR * 100) + '%'; if (elapsed >= DUR) next(); }, 50);
    };
    const next = () => { if (i < list.length - 1) show(i + 1); else closeStories(); };
    const prev = () => show(Math.max(0, i - 1));
    storyEl.querySelector('.sv-next').onclick = next; storyEl.querySelector('.sv-prev').onclick = prev;
    storyEl.querySelector('[data-sx]').onclick = () => closeStories();
    storyEl.querySelector('.sv-card').onclick = e => {
      const p = list[i];
      if (e.target.closest('[data-more]')) { closeStories(); setTimeout(() => openProduct(p.id), 280); }
      if (e.target.closest('[data-q1]')) { addToCart(p, '', '', 1); flyToCart(storyEl.querySelector('.sv-img, .sv-media video')); }
    };
    let downY = 0, downT = 0;
    storyEl.addEventListener('pointerdown', e => { if (e.target.closest('.sv-card, [data-sx]')) return; paused = true; downY = e.clientY; downT = Date.now(); });
    storyEl.addEventListener('pointerup', e => { if (!paused) return; paused = false; t0 = Date.now() - elapsed; if (e.clientY - downY > 90) closeStories(); });
    storyEl.stop = () => clearInterval(timer);
    show(i);
  }
  function closeStories(fromPop) {
    if (!storyEl) return; storyEl.stop(); const el = storyEl; storyEl = null;
    el.classList.add('closing'); setTimeout(() => el.remove(), 250); document.documentElement.style.overflow = '';
    if (!fromPop && history.state && history.state.cx === 3) back();
  }

  /* ---------- заказ ---------- */
  function lineInfo(l) {
    const p = C.products.find(x => x.id === l.id); if (!p) return null;
    const pr = num(p.priceOpt), pq = num(p.packQty);
    const pcs = pq ? l.packs * pq : l.packs;
    return { p, pr, pq, pcs, sum: pr != null ? Math.round(pr * pcs * 100) / 100 : null };
  }
  function totals() {
    let sum = 0, pos = 0, priced = true;
    cart.forEach(l => { const i = lineInfo(l); if (!i) return; pos++; if (i.sum == null) priced = false; else sum += i.sum; });
    return { sum: Math.round(sum * 100) / 100, pos, priced };
  }
  function updateBar() {
    const t = totals(), l = L();
    const bc = root.querySelector('#cx-bc'); if (bc) { bc.textContent = t.pos; bc.style.display = t.pos ? 'flex' : 'none'; }
    const ob = root.querySelector('#cx-obar'); if (!ob) return;
    ob.classList.toggle('on', t.pos > 0);
    const fab = root.querySelector('#cx-fab'); if (fab) fab.classList.toggle('hide', t.pos > 0);
    root.querySelector('#cx-ot').textContent = S.showPrices && t.priced ? money(t.sum) : l.positions(t.pos);
    root.querySelector('#cx-os').textContent = S.showPrices && t.priced ? `${l.positions(t.pos)} ${l.inOrder}` : l.inOrder;
  }
  function repeatOrder() {
    if (!lastOrder) return;
    cart = lastOrder.items.filter(x => C.products.find(p => p.id === x.id)).map(x => Object.assign({}, x));
    saveCart(); vib([10, 40, 14]); updateBar(); renderChips(); toast(L().repeated); openCart();
  }
  function openCart() {
    const l = L();
    if (!cart.length) { toast(l.empty); return; }
    const name = ls.get('cx-name', '') || forName;
    const draw = el => {
      const t = totals(), min = num(S.minOrderSum);
      const body = el.querySelector('#cb');
      if (!cart.length) { closeSheet(); updateBar(); renderChips(); return; }
      body.innerHTML = cart.map((ln, k) => {
        const i = lineInfo(ln); if (!i) return '';
        const ph = thumbOf(i.p);
        const opts = [ln.color || ((i.p.colors || []).length > 1 ? l.cassortiShort : ''), ln.size || ((i.p.sizes || []).length > 1 ? l.allSizesShort : '')].filter(Boolean).join(' · ');
        return `<div class="line"><div class="im" style="${ph ? `background-image:url(${img(ph.t)})` : ''}"></div>
          <div class="tx"><b>${esc(i.p.name || 'Модель')}</b><small>${i.p.article ? l.art + ' ' + esc(i.p.article) + ' · ' : ''}${esc(opts)}</small><small>${ln.packs} ${i.pq ? l.packU : l.pcs}${i.pq ? ' · ' + i.pcs + ' ' + l.pcs : ''}</small></div>
          <div class="rt"><b>${S.showPrices && i.sum != null ? esc(money(i.sum)) : ''}</b><div class="mini-step"><button data-l="${k}" data-d="-1">${ln.packs > 1 ? I.minus : I.trash}</button><span>${ln.packs}</span><button data-l="${k}" data-d="1">${I.plus}</button></div></div></div>`;
      }).join('') + (S.showPrices && t.priced ? `<div class="tot"><span>${l.total}</span><b>${esc(money(t.sum))}</b></div>${curNow() !== baseCur() ? `<div class="mixnote" style="text-align:right;margin-top:0">≈ ${esc(fmt(t.sum, baseCur()))}</div>` : ''}` : '') +
        (min && S.showPrices && t.priced ? (t.sum >= min ? `<div class="minbar ok">${l.minOk(esc(money(min)))}</div>` : `<div class="minbar">${l.minLeft(esc(money(Math.round((min - t.sum) * 100) / 100)))}<i><em style="width:${Math.min(100, t.sum / min * 100)}%"></em></i></div>`) : '');
    };
    openSheet(`<div class="ct"><h3>${l.yourOrder}</h3><div class="s">${l.sendSub}</div><div id="cb"></div>
      <label class="fld"><input id="cn" placeholder="${l.namePh}" value="${esc(name)}"></label></div>
      <div class="acts">${wa() ? `<button class="btn wa" id="send">${I.chat}${l.send}</button>` : `<button class="btn ghost" disabled>${l.noContact}</button>`}<button class="ask" id="clr">${l.clear}</button></div>`, el => {
      draw(el);
      el.querySelector('#cb').onclick = e => {
        const b = e.target.closest('[data-l]'); if (!b) return;
        const ln = cart[+b.dataset.l]; ln.packs += +b.dataset.d; vib(6);
        if (ln.packs <= 0) cart.splice(+b.dataset.l, 1);
        saveCart(); updateBar(); draw(el);
      };
      el.querySelector('#clr').onclick = () => { cart = []; saveCart(); updateBar(); renderChips(); closeSheet(); toast(l.cleared); };
      const send = el.querySelector('#send');
      if (send) send.onclick = () => {
        const nm = el.querySelector('#cn').value.trim(); ls.set('cx-name', nm);
        const t = totals();
        const lines = cart.map((ln, k) => {
          const i = lineInfo(ln); if (!i) return '';
          const opts = [ln.color, ln.size].filter(Boolean).join(', ');
          return `${k + 1}) ${i.p.article ? l.art + ' ' + i.p.article + ' — ' : ''}${i.p.name || ''}${opts ? ' (' + opts + ')' : ''}\n    ${ln.packs} ${i.pq ? l.packU + ' × ' + i.pq + ' ' + l.pcs + ' = ' + i.pcs + ' ' + l.pcs : l.pcs}${S.showPrices && i.sum != null ? ' — ' + money(i.sum) : ''}`;
        }).filter(Boolean);
        const totalTxt = S.showPrices && t.priced ? `\n${l.total}: ${money(t.sum)}${curNow() !== baseCur() ? ` (≈ ${fmt(t.sum, baseCur())})` : ''}` : '';
        const msg = `${l.orderMsg} ${S.name || ''}:\n\n${lines.join('\n')}\n${totalTxt}${nm ? `\n\n${nm}` : ''}`;
        lastOrder = { at: Date.now(), items: cart.map(x => Object.assign({}, x)) }; ls.set('cx-last', lastOrder);
        track('Lead', 'generate_lead', { value: t.priced ? t.sum : 0, currency: curCode(), content_name: 'Заказ из каталога', num_items: t.pos }, { value: t.priced ? t.sum : 0, currency: curCode() });
        vib([12, 50, 20]);
        window.open(wa(msg), '_blank');
      };
    });
  }

  if (root) load();
})();

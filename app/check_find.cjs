/* Поиск ученика в дашборде, в настоящем браузере, на 400 выдуманных учениках
   (dashboard.html?demo=1, в базу ничего не уходит). Нужен сервер из корня:
   python3 -m http.server 8793, потом node app/check_find.cjs [папка для снимков]. */
const puppeteer = require(process.env.HOME + '/.claude/engine/node_modules/puppeteer');
const ORIGIN = 'http://localhost:8793', OUT = process.argv[2];
const sleep = ms => new Promise(r => setTimeout(r, ms));
let fails = 0;
const ok = (c, n, e) => { console.log((c ? '  ok   ' : '  FAIL ') + n + (!c && e != null ? '  → ' + e : '')); if (!c) fails++; };

async function run(b, W) {
  const c = await b.createBrowserContext(), p = await c.newPage(), T = W + ': ', errs = [], asked = [];
  await p.setViewport({ width: W, height: 844, deviceScaleFactor: 2, isMobile: W < 500, hasTouch: W < 500 });
  p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => { asked.push(d.message()); d.dismiss(); });
  await p.goto(ORIGIN + '/dashboard.html?demo=1', { waitUntil: 'load' }); await sleep(400);
  await p.evaluate(async () => {
    const d = await DB.listAll(), old = '2026-10-01T10:00:00Z';
    const add = (id, name, phone) => d.students.push({ id, name, phone, level: 'beginner', updated_at: old, created_at: old });
    for (let i = 0; i < 390; i++) add('f' + i, 'Ученик ' + String.fromCharCode(1072 + i % 32) + 'ө' + i, '7747' + String(1000000 + i * 7));
    add('x1', 'Aruzhan Sergazina', '77770001122'); add('x2', 'Сергазина Аружан', '77770003344'); add('x3', 'Айгерім Қуанышқызы', '77770005599');
    add('x4', 'Quanysh', '77770007788'); add('x5', 'Yerkebulan', '77770009900'); add('x6', 'Мәдияр <b>', '77770002211'); add('x7', 'Нұрай 2011', '77770006677');
    document.querySelector('[data-view="students"]').click();
  });
  const type = async q => { await p.evaluate(q => { const i = document.querySelector('#find'); i.focus(); i.value = q; const t = performance.now(); i.oninput(); window.__ms = performance.now() - t; }, q); await sleep(60); };
  const st = () => p.evaluate(() => { const r = [...document.querySelectorAll('#stuList tbody tr')], f = document.querySelector('#find').getBoundingClientRect();
    return { n: r.length, ids: r.slice(0, 4).map(x => x.querySelector('[data-edit]').dataset.edit).join(), text: document.querySelector('#findN').textContent,
      cards: getComputedStyle(document.querySelector('#stuCards')).display !== 'none', h: Math.max(0, ...r.map(x => x.offsetHeight)), focus: document.activeElement.id,
      under: r[0] ? r[0].getBoundingClientRect().top - f.bottom : 0, top: f.top, first: r[0] ? r[0].getBoundingClientRect().bottom : 0, ms: window.__ms,
      even: r.slice(0, 9).every(x => { const a = x.querySelector('.ava').getBoundingClientRect(), n = x.querySelector('.who b').getBoundingClientRect(); return a.left - x.getBoundingClientRect().left < 22 && n.left - a.right < 14; }),
      side: document.documentElement.scrollWidth - innerWidth, y: scrollY }; });
  const shot = n => OUT ? p.screenshot({ path: OUT + '/find_' + W + '_' + n + '.png' }) : null;
  let r = await st();
  ok(r.n === 402 && r.cards && !r.text && r.side <= 0, T + 'без запроса видны все', JSON.stringify(r)); ok(r.h <= 90 && r.even, T + 'строка не выше 90 px, имена в ровную колонку', JSON.stringify(r)); await shot('all');

  for (const [q, ids, why] of [
    ['аружан', 'x1,x2', 'кириллица находит латиницу, точное начало выше'], ['ARUZH', 'x1,x2', 'латиница находит кириллицу'],
    ['сергазина аружан', 'x2,x1', 'два слова в любом порядке'], ['айгерим', 'x3', 'без казахских букв'], ['куаныш', 'x4,x3', 'қ, q и к — одно'],
    ['ерке', 'x5', 'Yer и Ер'], ['мадияр', 'x6', 'ә и а'], ['8 777 000 11', 'x1', 'номер через 8'], ['+7 (777) 000-33-44', 'x2', 'номер в полном виде'],
    ['5599', 'x3', 'последние цифры'], ['2011', 'x7', 'число в имени'], ['аружан 3344', 'x2', 'имя и цифры вместе'] ]) {
    await type(q); r = await st(); ok(r.ids === ids && r.text === 'Найдено: ' + ids.split(',').length, T + '«' + q + '»: ' + why, r.ids + ' / ' + r.text);
  }
  await type('аружан'); r = await st(); ok(!r.cards && r.focus === 'find' && r.ms < 100, T + 'плитки спрятаны, курсор на месте, быстро', JSON.stringify(r)); await shot('hit');
  await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await sleep(200);
  r = await st(); ok(r.ids === 'x1,x2' && r.focus === 'find' && await p.evaluate(() => document.querySelector('#find').value === 'аружан'), T + 'автообновление не сбивает поиск', JSON.stringify(r));

  await p.evaluate(() => document.querySelector('[data-reset="77770001122"]').click()); await sleep(80); ok(/777/.test(asked[0] || ''), T + '«Сбросить код» работает в найденном', asked.join());
  await p.evaluate(() => document.querySelector('[data-edit="x2"]').click()); await sleep(120);
  ok(await p.evaluate(() => document.querySelector('#dlg').open && document.querySelector('#edName').value === 'Сергазина Аружан'), T + '«Изменить» открывает найденного');
  await p.evaluate(() => document.querySelector('#edClose').click());

  await type('щукин'); ok(await p.evaluate(() => /Никого не нашлось/.test(document.querySelector('#stuList').textContent)), T + 'пустой ответ словами');
  await type('"><img src=x onerror=alert(1)>'); await p.evaluate(() => document.querySelector('[data-view="students"]').click()); await sleep(80);
  ok(await p.evaluate(() => !document.querySelector('#root img')), T + 'разметка из запроса не исполняется');
  await type(''); r = await st(); ok(r.n === 402 && r.cards, T + 'стёрли запрос — снова все', JSON.stringify(r));

  await p.evaluate(() => window.scrollTo(0, 15000)); await sleep(150); r = await st(); ok(r.top >= 0 && r.top < 40, T + 'поле поиска под рукой в середине списка', r.top);
  await type('5599'); await sleep(150); r = await st(); ok(r.under >= 0 && r.first < 844, T + 'результат виден сразу, без прокрутки', JSON.stringify(r));

  await p.evaluate(() => { document.querySelector('#find').blur(); document.querySelector('[data-view="bonus"]').click(); }); await sleep(80);
  ok(await p.evaluate(() => document.querySelector('#find').value === '5599' && document.querySelectorAll('.bn-row').length === 1), T + 'запрос переходит на «Бонусы»'); await shot('bonus');
  ok(!errs.length, T + 'ошибок JS нет', errs.join(' | '));
}
(async () => {
  const b = await puppeteer.launch({ headless: 'new', executablePath: require(process.env.HOME + '/.claude/engine/browser.js').exe });
  await Promise.all([run(b, 390), run(b, 1280)]); await b.close();
  console.log(fails ? `ИТОГ: ${fails} провалов` : 'ИТОГ: всё ок'); process.exit(fails ? 1 : 0);
})();

/* Входы и выходы платформы: кнопки «назад», системный «назад» телефона, шторки.
   Нужен сервер из корня репо: python3 -m http.server 8790, потом node app/check_nav.cjs [url]. Браузер — из ~/.claude/engine. */
const puppeteer = require(process.env.HOME + '/.claude/engine/node_modules/puppeteer');
const BASE = process.argv[2] || 'http://localhost:8790/index.html?demo=1';
const sleep = ms => new Promise(r => setTimeout(r, ms));
let fails = 0;
function ok(cond, name, extra) { console.log((cond ? '  ok   ' : '  FAIL ') + name + (extra ? '  → ' + extra : '')); if (!cond) fails++; }
(async () => {
  const b = await puppeteer.launch({ headless: 'new', protocolTimeout: 30000, executablePath: require(process.env.HOME + '/.claude/engine/browser.js').exe, args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.evaluateOnNewDocument(() => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', 1);
      localStorage.setItem('1eng.demo', JSON.stringify({ phone: '77011234567', name: 'Аяжан', gender: 'f', level: 'pre-intermediate', consent: '2026-11-01', lang: 'ru', news: { '2026-12-control': true }, theme: 'light', p: {}, g: {} }));
    }
  });
  const H = () => p.evaluate(() => location.hash);
  const has = sel => p.evaluate(s => !!document.querySelector(s), sel);
  const click = async sel => { await p.evaluate(s => document.querySelector(s).click(), sel); await sleep(450); };
  const back = async () => { await p.goBack(); await sleep(450); };
  const locked = () => p.evaluate(() => document.documentElement.classList.contains('locked'));

  await p.goto(BASE + '#/home', { waitUntil: 'load' }); await sleep(900);
  console.log('1. Уроки: шаг урока и кнопка «назад»');
  await click('[data-to="#/lessons"]');
  const item = await p.evaluate(() => { const b = document.querySelector('[data-step]') || document.querySelector('.item button'); return b ? b.outerHTML.slice(0, 120) : null; });
  await p.evaluate(() => { const i = document.querySelector('.item .ihead, .item > button'); if (i) i.click(); }); await sleep(300);
  const stepSel = await p.evaluate(() => { const a = document.querySelector('[data-go*="/read"], [data-nav*="/read"], a[href*="/read"]'); return a ? (a.getAttribute('data-go') || a.getAttribute('data-nav') || a.getAttribute('href')) : null; });
  if (stepSel) { await p.evaluate(h => { location.hash = h; }, stepSel); await sleep(500); }
  const inStep = await H();
  await click('[data-back]');
  ok((await H()) === '#/lessons', 'кнопка назад в шаге ведёт к урокам', await H());
  await back();
  ok((await H()) !== inStep, 'системный «назад» после кнопки не возвращает в шаг', await H());

  console.log('2. Шторка (уровень) и «назад»');
  await p.evaluate(() => { location.hash = '#/home'; }); await sleep(500);
  await p.evaluate(() => { location.hash = '#/settings'; }); await sleep(500);
  const rows = await p.evaluate(() => [...document.querySelectorAll('.view button, .view .row')].map(b => b.textContent.trim().slice(0, 30)));
  console.log('     профиль:', rows.join(' | '));
  for (const label of ['Язык', 'Тема']) {
    const okc = await p.evaluate(l => { const b = [...document.querySelectorAll('.view button')].find(x => x.textContent.indexOf(l) >= 0); if (b) { b.click(); return true; } return false; }, label); await sleep(400);
    if (!okc) { ok(false, 'нет кнопки ' + label); continue; }
    ok(await has('.veil'), 'шторка «' + label + '» открылась');
    await back();
    ok(!(await has('.veil')) && (await H()) === '#/settings', 'системный «назад» закрывает шторку «' + label + '»', await H());
  }
  await p.evaluate(() => [...document.querySelectorAll('.view button')].find(x => x.textContent.indexOf('Тема') >= 0).click()); await sleep(300);
  await p.evaluate(() => document.querySelectorAll('.veil [data-v]')[2].click()); await sleep(500);
  ok(!(await has('.veil')) && (await H()) === '#/settings', 'выбор в шторке закрывает её', await H());
  await back();
  ok((await H()) !== '#/settings' || !(await has('.veil')), '«назад» после выбора уходит со страницы, шторка не всплывает', await H());

  ok(errs.length === 0, 'ошибок JS нет', errs.join(' | '));
  console.log(fails ? `ИТОГ: ${fails} провалов` : 'ИТОГ: всё ок');
  await b.close();
})();

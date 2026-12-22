/* Доступ к бонусным урокам в настоящем браузере, без базы: app/db.js
   подменяется заглушкой с одной строкой en_bonus. Проверяет: закрытому
   ученику раздел не виден и не открывается по адресу; открытому один раз
   всплывает уведомление; без таблицы и без сети платформа живёт как раньше;
   вкладка «Бонусы» в дашборде открывает, закрывает и ищет.
   Нужен сервер из корня: python3 -m http.server 8793, потом
   node app/check_bonus.cjs [папка для снимков]. */
const puppeteer = require(process.env.HOME + '/.claude/engine/node_modules/puppeteer');
const ORIGIN = 'http://localhost:8793', OUT = process.argv[2];
const sleep = ms => new Promise(r => setTimeout(r, ms));
let fails = 0;
const ok = (c, n, e) => { console.log((c ? '  ok   ' : '  FAIL ') + n + (!c && e ? '  → ' + e : '')); if (!c) fails++; };

const STUB = `(function (g) {
  function calls() { return JSON.parse(sessionStorage.getItem('calls') || '[]'); }
  function ok(v) { return Promise.resolve(v); }
  g.DB = { ready: true, userId: 'u1', online: true, init: function () { return true; }, signOut: function () {},
    enter: function () { return ok(); }, saveProfile: function () { return ok(null); }, saveStep: function () { return ok(true); },
    pull: function () { return ok(null); }, amIAllowed: function () { return ok(true); }, logError: function (m) { console.log('ERR ' + m); },
    saveGame: function () { return ok(true); },
    rest: function (path) {
      if (/^en_bonus/.test(path)) {
        var r = sessionStorage.getItem('row');
        return r === 'fail' ? Promise.reject(new Error('нет таблицы')) : ok(r ? [JSON.parse(r)] : []);
      }
      return ok([]);
    },
    rpc: function (name) { var c = calls(); c.push(name); sessionStorage.setItem('calls', JSON.stringify(c)); return ok(name === 'en_my_schedule' ? [] : null); }
  };
})(window);`;

async function page(b, W, stub) {
  const c = await b.createBrowserContext(), p = await c.newPage();
  await p.setViewport({ width: W, height: 844, deviceScaleFactor: 2, isMobile: W < 500, hasTouch: W < 500 });
  p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  await p.setBypassServiceWorker(true);   /* иначе со второй загрузки он отдаёт настоящий db.js */
  await p.setRequestInterception(true);
  p.on('request', r => {
    if (stub && r.url().endsWith('/app/db.js')) return r.respond({ status: 200, contentType: 'application/javascript', body: STUB });
    if (!r.url().startsWith(ORIGIN) && !/^(data|blob|about):/.test(r.url())) return r.abort();
    r.continue();
  });
  p.shot = n => OUT ? p.screenshot({ path: OUT + '/' + n + '.png' }) : null;
  return p;
}
const S0 = { phone: '77010000001', name: 'Аяжан', gender: 'f', level: 'elementary', consent: '2026-11-01', theme: 'light', p: {}, g: {} };

async function student(b, lang) {
  const p = await page(b, 390, true), T = lang + ': ';
  await p.evaluateOnNewDocument(s => { if (!localStorage.getItem('1eng.v2')) localStorage.setItem('1eng.v2', s); },
    JSON.stringify(Object.assign({}, S0, { lang, news: { '2026-12-control': true } })));
  const open = async (row, hash) => {
    await p.goto(ORIGIN + '/manifest.json');   /* тот же адрес без платформы: подменить ответ базы до запуска */
    await p.evaluate(r => r ? sessionStorage.setItem('row', r) : sessionStorage.removeItem('row'), row);
    await p.goto(ORIGIN + '/index.html' + (hash || '#/home'), { waitUntil: 'load' }); await sleep(1100);
  };
  const st = () => p.evaluate(() => ({ card: !!document.querySelector('[data-nav="#/bonus"]'), note: !!document.querySelector('#bGo'),
    hash: location.hash, side: document.documentElement.scrollWidth - innerWidth,
    seen: JSON.parse(sessionStorage.getItem('calls') || '[]').filter(x => x === 'en_bonus_seen').length }));
  const click = async s => { await p.evaluate(s => document.querySelector(s).click(), s); await sleep(600); };
  const OPEN = JSON.stringify({ is_open: true, seen_at: null });
  let r;

  await open(null); r = await st(); ok(!r.card && !r.note, T + 'закрыто: нет ни карточки, ни уведомления', JSON.stringify(r)); await p.shot(lang + '_1_closed');
  await open(null, '#/bonus/turkish/tr1'); r = await st(); ok(r.hash === '#/home', T + 'закрыто: по прямому адресу уводит на главную', r.hash);
  await open('fail'); r = await st(); ok(!r.card && !r.note, T + 'таблицы нет: раздел закрыт');

  await open(OPEN); r = await st(); ok(r.card && r.note && r.side <= 0, T + 'открыто: карточка и уведомление', JSON.stringify(r)); await p.shot(lang + '_2_notice');
  await click('#bGo'); r = await st(); ok(r.hash === '#/bonus' && !r.note && r.seen === 1, T + 'кнопка ведёт в раздел, отметка ушла в базу', JSON.stringify(r)); await p.shot(lang + '_3_bonus');
  await p.goBack(); await sleep(900); r = await st(); ok(!r.note, T + 'вернулся на главную: второй раз не всплыло');
  await open(OPEN); r = await st(); ok(r.card && !r.note, T + 'перезапуск: второй раз не всплыло');
  ok(r.seen === 2, T + 'база не знает про отметку: отправлена ещё раз', String(r.seen));
  await open('fail', '#/bonus/turkish'); r = await st(); ok(r.hash === '#/bonus/turkish', T + 'нет сети: открытый раздел работает', r.hash);
  await open(JSON.stringify({ is_open: false, seen_at: '2026-12-22' })); r = await st(); ok(!r.card, T + 'закрыли обратно: карточка ушла');

  await p.evaluate(() => { const s = JSON.parse(localStorage['1eng.v2']); s.news = {}; localStorage['1eng.v2'] = JSON.stringify(s); });
  await open(JSON.stringify({ is_open: true, seen_at: '2026-12-22' })); r = await p.evaluate(() => !!document.querySelector('#nOpen') && !document.querySelector('#bGo'));
  ok(r, T + 'сначала «Что нового»');
  await click('#nOk'); await open(JSON.stringify({ is_open: true, seen_at: '2026-12-22' })); r = await st();
  ok(r.card && !r.note, T + 'другой телефон: уже видел, не всплыло');
  ok(!p.errs.length, T + 'ошибок JS нет', p.errs.join(' | '));
}

async function dash(b, W) {
  const p = await page(b, W, false), T = 'дашборд ' + W + ': ';
  await p.goto(ORIGIN + '/dashboard.html?demo=1', { waitUntil: 'load' }); await sleep(500);
  await p.evaluate(() => document.querySelector('[data-view="bonus"]').click()); await sleep(200);
  const st = () => p.evaluate(() => ({ on: [...document.querySelectorAll('[data-bonus][aria-checked="true"]')].map(x => x.dataset.bonus).join(),
    rows: document.querySelectorAll('.bn-row').length, side: document.documentElement.scrollWidth - innerWidth,
    chips: [...document.querySelectorAll('#bnF span')].map(x => x.textContent).join('/'), focus: document.activeElement.id,
    tidy: [...document.querySelectorAll('.bn-row')].every(r => { const i = r.querySelector('.bn-ini').getBoundingClientRect(), n = r.querySelector('.bn-name').getBoundingClientRect();
      return [...r.querySelectorAll('.bn-name *')].every(x => x.scrollWidth <= x.clientWidth) && r.offsetHeight <= 72 && i.left - r.getBoundingClientRect().left < 20 && n.left - i.right < 16; }),
    tabs: (t => t.scrollWidth <= t.clientWidth + 1)(document.querySelector('.d-tabs')),
    sw: Math.max(...[...document.querySelectorAll('.sw')].map(x => x.getBoundingClientRect().right)) }));
  let r = await st(); ok(r.on === 'a,b' && r.rows === 5 && r.chips === '5/2/3' && r.side <= 0 && r.sw <= W && r.tidy && r.tabs, T + 'список, счётчики, ничего не уезжает', JSON.stringify(r));
  await p.shot('dash_' + W);
  await p.click('[data-bonus="v"]'); await sleep(200); r = await st(); ok(r.on === 'a,b,v' && r.chips === '5/3/2', T + 'открыл', JSON.stringify(r));
  await p.click('[data-bonus="a"]'); await sleep(200); r = await st(); ok(r.on === 'b,v', T + 'закрыл', r.on);
  await p.type('#find', '8 701 444'); r = await st(); ok(r.rows === 1 && r.focus === 'find', T + 'поиск по номеру через 8, курсор на месте', JSON.stringify(r));
  await p.evaluate(() => { const q = document.querySelector('#find'); q.value = 'ерн'; q.oninput(); }); r = await st(); ok(r.rows === 1 && r.on === 'b', T + 'поиск по имени');
  await p.evaluate(() => { const q = document.querySelector('#find'); q.value = ''; q.oninput(); }); await p.click('[data-bf="open"]'); r = await st(); ok(r.rows === 2, T + 'фильтр «Открыто»', String(r.rows));
  await p.evaluate(() => { DB.rpc = () => Promise.reject(new Error('нет сети')); }); await p.click('[data-bonus="b"]'); await sleep(200);
  r = await p.evaluate(() => [document.querySelector('#bnState').textContent, document.querySelector('[data-bonus="b"]').getAttribute('aria-checked'), document.querySelector('[data-bonus="b"]').disabled].join('|'));
  ok(r === 'Не сохранилось: нет сети|true|false', T + 'сбой записи: переключатель на месте, причина видна', r);
  ok(!p.errs.length, T + 'ошибок JS нет', p.errs.join(' | '));
}

(async () => {
  const b = await puppeteer.launch({ headless: 'new', executablePath: require(process.env.HOME + '/.claude/engine/browser.js').exe });
  await Promise.all([student(b, 'ru'), student(b, 'kk'), dash(b, 390), dash(b, 1280)]);
  await b.close();
  console.log(fails ? `ИТОГ: ${fails} провалов` : 'ИТОГ: всё ок');
  process.exit(fails ? 1 : 0);
})();

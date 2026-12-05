/* «Контроль» в боевом режиме, без настоящей базы: app/db.js подменяется
   заглушкой, которая отдаёт заготовленные строки en_works и пишет вызовы RPC.
   Проверяет: ученик сдаёт тест недели → en_work_submit; ответ куратора из
   базы виден ученику; у ученика нет экрана куратора; curator.html — отдельный
   вход, список, возврат с комментарием → en_work_review.
   Нужен сервер из корня: python3 -m http.server 8793, потом node app/check_live.cjs. */
const puppeteer = require(process.env.HOME + '/.claude/engine/node_modules/puppeteer');
const ORIGIN = 'http://localhost:8793';
const sleep = ms => new Promise(r => setTimeout(r, ms));
let fails = 0;
const ok = (c, n, e) => { console.log((c ? '  ok   ' : '  FAIL ') + n + (e ? '  → ' + e : '')); if (!c) fails++; };

const STUB = role => `(function (g) {
  var calls = g.__calls = [];
  var rows = [
    { id: 'r1', student_id: 'u1', kind: 'essay', lesson: 'e1', status: 'returned', body: 'I am a student.', answers: null,
      right_count: null, total_count: null, tries: 1, comment: 'Допишите ещё два предложения', prev_comment: null,
      submitted_at: '2026-12-04T10:00:00Z', reviewed_at: '2026-12-04T12:00:00Z' },
    { id: 'r2', student_id: 'u2', kind: 'essay', lesson: 'e2', status: 'submitted', body: 'My sister is a doctor. Her name is Aru.', answers: null,
      right_count: null, total_count: null, tries: 1, comment: null, prev_comment: null, submitted_at: '2026-12-05T09:00:00Z', reviewed_at: null }
  ];
  g.DB = { ready: ${role ? 'true' : 'false'}, userId: ${role === 'admin' ? "'adm'" : "'u1'"}, online: true,
    init: function () { return this.ready; }, signOut: function () { this.ready = false; },
    enter: function () { this.ready = true; return Promise.resolve(); },
    saveProfile: function () { return Promise.resolve(null); }, saveStep: function () { return Promise.resolve(true); },
    pull: function () { return Promise.resolve(null); }, amIAllowed: function () { return Promise.resolve(true); },
    logError: function () {}, saveGame: function () { return Promise.resolve(true); },
    rest: function (path) {
      calls.push(['rest', path]);
      if (/^en_works/.test(path)) return Promise.resolve(/student_id=eq\\.u1/.test(path) ? rows.filter(function (r) { return r.student_id === 'u1'; }) : rows);
      if (/^en_students/.test(path)) return Promise.resolve([{ id: 'u1', name: 'Аяжан', phone: '77010000001' }, { id: 'u2', name: 'Нұрлан', phone: '77010000002' }]);
      if (/^en_admins/.test(path)) return Promise.resolve(${role === 'admin' ? "[{ id: 'adm' }]" : '[]'});
      return Promise.resolve([]);
    },
    rpc: function (name, body) { calls.push([name, body]); return Promise.resolve(name === 'en_my_schedule' ? [] : { id: 'new1' }); }
  };
})(window);`;

async function page(b, role, W) {
  /* свой контекст на страницу: service worker ученика иначе отдаёт кабинету настоящий db.js из кэша */
  const ctx = await b.createBrowserContext(), p = await ctx.newPage();
  await p.setViewport({ width: W, height: 844, deviceScaleFactor: 1, isMobile: W < 500, hasTouch: W < 500 });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.errs = errs; if (process.env.V) p.on('console', m => console.log('    console:', m.text()));
  await p.setRequestInterception(true);
  p.on('request', r => {
    const u = r.url();
    if (u.endsWith('/app/db.js')) return r.respond({ status: 200, contentType: 'application/javascript', body: STUB(role) });
    if (!u.startsWith(ORIGIN) && !/^(data|blob|about):/.test(u)) return r.abort();
    r.continue();
  });
  return p;
}

(async () => {
  const b = await puppeteer.launch({ headless: 'new', executablePath: require(process.env.HOME + '/.claude/engine/browser.js').exe });

  console.log('1. Ученик');
  let p = await page(b, 'student', 390);
  await p.evaluateOnNewDocument(() => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', 1);
      localStorage.setItem('1eng.v2', JSON.stringify({ phone: '77010000001', name: 'Аяжан', gender: 'f', level: 'elementary', consent: '2026-11-01', lang: 'ru', news: { '2026-12-control': true }, theme: 'light', p: {}, g: {} }));
    }
  });
  await p.goto(ORIGIN + '/index.html#/control', { waitUntil: 'load' }); await sleep(1200);
  const tabs = await p.evaluate(() => [...document.querySelectorAll('#tabs a, #tabs button')].map(e => e.textContent.trim()));
  ok(tabs.some(t => /Контроль/.test(t)), 'вкладка «Контроль» есть у ученика', tabs.join('|'));
  ok(!tabs.some(t => /Куратор/i.test(t)), 'вкладки куратора у ученика нет');
  ok(await p.evaluate(() => /Допишите ещё два предложения/.test(document.body.innerText)), 'возврат куратора из базы виден ученику');
  await p.evaluate(() => { location.hash = '#/curator'; }); await sleep(600);
  ok(await p.evaluate(() => !document.querySelector('.cgrid')), 'экран куратора у ученика не открывается', await p.evaluate(() => location.hash));
  await p.evaluate(() => { location.hash = '#/control/test/e3'; }); await sleep(600);
  await p.evaluate(() => document.querySelector('#go').click()); await sleep(400);
  for (let k = 0; k < 10; k++) {
    await p.evaluate(() => document.querySelector('#opts .opt').click()); await sleep(120);
    await p.evaluate(() => document.querySelector('#nx').click()); await sleep(200);
  }
  await p.evaluate(() => document.querySelector('.veil #yes').click()); await sleep(700);
  const sub = await p.evaluate(() => (window.__calls || []).filter(c => c[0] === 'en_work_submit'));
  ok(sub.length === 1 && sub[0][1].p_kind === 'test' && sub[0][1].p_lesson === 'e3' && sub[0][1].p_total === 10 && Array.isArray(sub[0][1].p_answers),
     'тест недели ушёл в en_work_submit', String(JSON.stringify(sub[0] && sub[0][1])).slice(0, 120));
  ok(!p.errs.length, 'ошибок JS у ученика нет', p.errs.join(' | '));
  await p.close();

  console.log('2. Кабинет куратора');
  p = await page(b, null, 1280);
  await p.goto(ORIGIN + '/curator.html', { waitUntil: 'load' }); await sleep(600);
  ok(await p.evaluate(() => !!document.querySelector('#ph') && !document.querySelector('#tabs')), 'curator.html — свой вход, без вкладок ученика');
  await p.evaluate(() => { document.querySelector('#cd').value = '123456'; document.querySelector('#go').click(); }); await sleep(900);
  ok(await p.evaluate(() => !!document.querySelector('#ph') && /не админ/.test(document.querySelector('#err').textContent)), 'номер без роли админа или учителя не пускает');
  await p.close();

  p = await page(b, 'admin', 1280);
  await p.goto(ORIGIN + '/curator.html', { waitUntil: 'load' }); await sleep(1200);
  ok(await p.evaluate(() => !!document.querySelector('.cgrid')), 'админ видит очередь работ', await p.evaluate(() => document.body.innerText.slice(0, 200)) + ' ' + p.errs.join('|'));
  ok(await p.evaluate(() => /Нұрлан/.test(document.body.innerText)), 'в очереди имя ученика из базы');
  ok(await p.evaluate(() => !document.querySelector('[data-st="due"]')), '«Не сдали» в кабинете не показывается (нет прогресса учеников)');
  await p.evaluate(() => document.querySelector('[data-work]').click()); await sleep(600);
  await p.evaluate(() => document.querySelector('#re').click()); await sleep(300);
  ok(!(await p.evaluate(() => (window.__calls || []).some(c => c[0] === 'en_work_review'))), 'вернуть без комментария нельзя');
  await p.evaluate(() => { document.querySelector('#cm').value = 'Her name is — молодец, добавьте ещё о работе'; document.querySelector('#re').click(); }); await sleep(600);
  const rv = await p.evaluate(() => (window.__calls || []).filter(c => c[0] === 'en_work_review'));
  ok(rv.length === 1 && rv[0][1].p_id === 'r2' && rv[0][1].p_status === 'returned', 'возврат ушёл в en_work_review', JSON.stringify(rv[0] && rv[0][1]));
  await p.screenshot({ path: (process.argv[2] || '/tmp') + '/curator_1280.png' });
  ok(!p.errs.length, 'ошибок JS в кабинете нет', p.errs.join(' | '));

  await b.close();
  console.log(fails ? `ИТОГ: ${fails} провалов` : 'ИТОГ: всё ок');
  process.exit(fails ? 1 : 0);
})();

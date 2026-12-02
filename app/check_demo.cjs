/* Демо в настоящем браузере: 390 и 1280 px, русский и казахский. Проходит путь
   ученика (уведомление, БЖБ, диктант, эссе) и куратора, снимает экраны.
   Нужен сервер из корня: python3 -m http.server 8793, потом
   node app/check_demo.cjs [папка для снимков]. Браузер — из ~/.claude/engine. */
const fs = require('fs');
const puppeteer = require(process.env.HOME + '/.claude/engine/node_modules/puppeteer');
const OUT = (process.argv[2] || process.env.HOME + '/1english-ru/demo_shots').replace(/\/?$/, '/');
fs.mkdirSync(OUT, { recursive: true });
const ORIGIN = 'http://localhost:8793', BASE = ORIGIN + '/demo.html';
const sleep = ms => new Promise(r => setTimeout(r, ms));
let fails = 0;
const ok = (c, n, e) => { if (!c) { fails++; console.log('FAIL ' + n + (e ? ' → ' + e : '')); } else if (process.env.V) console.log('ok   ' + n); };

(async () => {
  const b = await puppeteer.launch({ headless: 'new', executablePath: require(process.env.HOME + '/.claude/engine/browser.js').exe });
  const errs = [], ext = [];
  for (const [W, H] of [[390, 844], [1280, 800]]) for (const lang of ['ru', 'kk']) {
    const tag = `${W}_${lang}_`, phone = W < 500;
    const c = await b.createBrowserContext(), p = await c.newPage();
    await p.setViewport({ width: W, height: H, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
    p.on('pageerror', e => errs.push(tag + e.message));
    p.on('request', r => {
      const u = r.url();
      if (!u.startsWith(ORIGIN) && !/^(data|blob|about):/.test(u) && !/youtube|google|gstatic|ytimg|doubleclick/.test(u)) ext.push(u);
    });
    const shot = (n, full) => p.screenshot({ path: OUT + tag + n + '.png', fullPage: !!full });
    const nav = async h => { await p.evaluate(h => { location.hash = h; }, h); await sleep(500); };
    const click = async s => { await p.evaluate(s => document.querySelector(s).click(), s); await sleep(350); };
    const has = s => p.evaluate(s => !!document.querySelector(s), s);
    const side = async n => { const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(o <= 0, tag + n + ': едет вбок', String(o)); };

    await p.goto(BASE, { waitUntil: 'load' }); await sleep(300);
    if (lang === 'ru') await click('#dlang');
    await sleep(1000);
    ok(await has('.veil .nh'), tag + 'уведомление всплыло'); await shot('01_news');
    await click('#nOk'); await sleep(400); ok(!(await has('.veil')), tag + 'уведомление закрылось');
    await p.reload({ waitUntil: 'load' }); await sleep(1200); ok(!(await has('.veil')), tag + 'второй раз не всплыло');
    await shot('02_lessons'); await side('уроки');
    await p.evaluate(() => document.querySelector('[data-open=e1]').click()); await sleep(500); await shot('03_lesson_open');
    ok(await p.evaluate(() => { const n = document.querySelector('.item.on .panel'); return n.clientHeight >= n.scrollHeight - 1; }), tag + 'панель урока не обрезана');
    await nav('#/home'); await shot('04_home');
    await nav('#/control'); await shot('05_control', true); await side('контроль');
    await click('[data-tab=essays]'); await shot('06_essays', true);

    await nav('#/control/test/e6'); await shot('07_test_intro'); await click('#go'); await shot('08_test_q');
    for (let i = 0; i < 10; i++) { await click('#opts .opt'); await click('#nx'); }
    await shot('09_confirm'); await click('.veil #yes'); await sleep(700); await shot('10_test_done', true);
    await p.reload({ waitUntil: 'load' }); await sleep(600); ok(await has('.fin .score'), tag + 'результат БЖБ пережил перезагрузку');

    await nav('#/control/dict/e6'); await click('#go'); await sleep(1700); await shot('11_dict');
    for (let i = 0; i < 5; i++) { await p.type('#tx', 'My uncle is engineer.'); await click('#nx'); }
    await click('.veil #yes'); await sleep(700); await shot('12_dict_done', true);

    await nav('#/control/essay/e1'); await shot('13_essay_returned', true); await side('эссе');
    await nav('#/control/essay/e2'); await p.type('#tx', 'My family is big. '); await sleep(200);
    ok(await p.evaluate(() => document.querySelector('#nx').disabled), tag + 'короткое эссе не уходит');
    await p.reload({ waitUntil: 'load' }); await sleep(600);
    ok(await p.evaluate(() => document.querySelector('#tx').value.startsWith('My family')), tag + 'черновик сохранился');
    for (let i = 0; i < 9; i++) await p.type('#tx', 'My mother is very kind. ');
    await shot('14_essay_write', true);
    await click('#nx'); await click('.veil #yes'); await sleep(700);

    await nav('#/lesson/e1/task'); await shot('15_task');
    ok(await p.evaluate(() => document.querySelectorAll('.steps i').length === 15), tag + '15 заданий в уроке');

    await nav('#/curator'); await shot('16_curator'); await side('куратор');
    await click('[data-st=due]'); await shot('17_curator_due');
    ok(await has('[data-remind]'), tag + 'есть кому напомнить'); await click('[data-remind]');
    await click('[data-st=submitted]');
    await p.evaluate(() => [...document.querySelectorAll('[data-work]')].find(x => x.dataset.work === 'me-essay-e2').click()); await sleep(500);
    await shot('18_review_essay', phone); await side('разбор');
    await click('#re'); ok(await p.evaluate(() => /me-essay-e2/.test(location.hash)), tag + 'без комментария не вернуть');
    await p.type('#cm', 'Add two facts'); await click('#re'); await sleep(400);
    await nav('#/curator/work/s3-dict-e3'); await shot('19_review_dict', phone); await click('#ac'); await sleep(300);
    await nav('#/curator/work/s1-test-b3'); await shot('20_review_test', phone);
    await nav('#/control/essay/e2'); ok(await p.evaluate(() => document.body.innerText.includes('Add two facts')), tag + 'ученик видит комментарий');
    await nav('#/control'); await shot('21_control_after');

    await click('#dmenu'); await click('#dn'); await sleep(400); ok(await has('.veil .nh'), tag + 'уведомление по кнопке');
    await click('#nOpen'); await sleep(500); ok(await p.evaluate(() => location.hash === '#/control'), tag + 'кнопка ведёт в раздел');
    for (const l of ['beginner', 'pre-intermediate', 'intermediate']) { await p.select('#dlv', l); await sleep(400); await side(l); await shot('22_' + l); }
    await nav('#/games'); await shot('23_games'); await nav('#/settings'); await shot('24_profile');
    ok(!(await p.evaluate(() => /Вакан|Грант|Подарок|сыйлық/i.test(document.body.innerText))), tag + 'отложенных разделов нет');
    await c.close();
  }
  ok(!errs.length, 'ошибки JS', errs.join(' | ')); ok(!ext.length, 'внешние запросы', ext.join(' '));
  console.log(fails ? `ИТОГ: ${fails} провалов` : 'OK: демо пройдено учеником и куратором, 390 и 1280 px, ru и kk');
  await b.close();
  process.exit(fails ? 1 : 0);
})();

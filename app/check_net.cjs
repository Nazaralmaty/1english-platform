/* Слабая связь в настоящем браузере, без настоящей базы: ответы Supabase
   подставляет сам тест. Проверяет: файл курса не загрузился с первого раза —
   уроки всё равно открываются; не загрузился совсем — есть кнопка; обрыв при
   обновлении входа не стирает вход; недошедшие шаги досылаются; вход слетел —
   просим войти и ничего не теряем; динамик играет файл, без файла — голос.
   Нужен сервер из корня: python3 -m http.server 8793, потом node app/check_net.cjs */
const puppeteer = require(process.env.HOME + '/.claude/engine/node_modules/puppeteer');
const ORIGIN = 'http://localhost:8793', UID = '00000000-0000-0000-0000-000000000001';
const sleep = ms => new Promise(r => setTimeout(r, ms));
let fails = 0;
const ok = (c, n, e) => { console.log((c ? '  ok   ' : '  FAIL ') + n + (!c && e !== undefined ? '  → ' + JSON.stringify(e) : '')); if (!c) fails++; };
const jwt = n => ({ access_token: 'a' + n, refresh_token: 'r' + n, expires_in: 3600, user: { id: UID } });

(async () => {
  const b = await puppeteer.launch({ headless: 'new', executablePath: require(process.env.HOME + '/.claude/engine/browser.js').exe, args: ['--autoplay-policy=no-user-gesture-required'] });
  /* o: expired — вход просрочен; net(url) → 'drop' | [status, body] | undefined; file(url) → true: оборвать */
  async function open(o, hash) {
    const c = await b.createBrowserContext(), p = await c.newPage();
    p.calls = []; p.errs = []; p.o = o; p.on('pageerror', e => p.errs.push(e.message));
    await p.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
    await p.setRequestInterception(true);
    p.on('request', r => {
      const u = r.url(), cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
      if (/supabase\.co/.test(u)) {
        if (r.method() === 'OPTIONS') return r.respond({ status: 204, headers: cors });
        const path = u.split('supabase.co')[1];
        p.calls.push(r.method() + ' ' + path + ' ' + (r.postData() || ''));
        const a = p.o.net && p.o.net(path, r.method());
        if (a === 'drop') return r.abort('connectionreset');
        const [status, body] = a || [200, /token/.test(path) ? jwt(2) : /am_i_allowed/.test(path) ? true : []];
        return r.respond({ status, headers: cors, contentType: 'application/json', body: JSON.stringify(body) });
      }
      if (p.o.page && /index\.html/.test(u)) return r.respond({ contentType: 'text/html; charset=utf-8', body: p.o.page });
      if (/youtube/.test(u)) return r.abort();
      if (p.o.file && p.o.file(u)) return r.abort('connectionreset');
      r.continue();
    });
    await p.evaluateOnNewDocument((UID, ms, prog, noSession, noSW) => {
      if (window !== top) return;
      if (noSW) navigator.serviceWorker.register = () => Promise.reject(new Error('нет'));
      window.__tts = []; SpeechSynthesis.prototype.speak = function (u) { window.__tts.push(u.text); if (u.onstart) u.onstart(); };
      const play = HTMLMediaElement.prototype.play; window.__audio = [];
      HTMLMediaElement.prototype.play = function () { window.__audio.push(this.src); return play.call(this); };
      if (localStorage.getItem('seeded')) return;
      localStorage.setItem('seeded', '1');
      if (!noSession) localStorage.setItem('1eng.session', JSON.stringify({ access_token: 'a1', refresh_token: 'r1', user_id: UID, expires_at: Date.now() + ms }));
      localStorage.setItem('1eng.v2', JSON.stringify({ phone: '77011234567', level: 'beginner', lang: 'ru', name: 'Тест', consent: 'x', news: { '2026-12-control': true }, p: prog || {} }));
    }, UID, o.expired ? -1000 : 9e6, o.p, !!o.noSession, !!o.noSW);
    await p.goto(ORIGIN + '/index.html' + (hash || '#/lessons'), { waitUntil: 'load' }); await sleep(o.wait || 1500);
    return p;
  }
  const text = p => p.evaluate(() => document.body.innerText);
  const session = p => p.evaluate(() => localStorage.getItem('1eng.session'));
  const steps = p => p.calls.filter(c => /^POST .*en_progress/.test(c)).map(c => { const j = JSON.parse(c.slice(c.indexOf('{'))); return j.lesson + '/' + j.step + (j.right_count == null ? '' : ':' + j.right_count); });

  await Promise.all([
    (async () => {
      let n = 0;
      const p = await open({ file: u => /app\/course\.js/.test(u) && ++n <= 2, noSW: true, wait: 4000 });
      ok(/Sound Combinations/.test(await text(p)), 'course.js упал дважды — уроки открылись', await text(p)); ok(!p.errs.length, 'без ошибок JS', p.errs);
    })(),
    (async () => {
      const p = await open({ noSW: true, file: u => /app\/course\.js/.test(u), wait: 7500 });
      ok(/Уроки не загрузились/.test(await text(p)) && await p.$('.btn'), 'course.js не загрузился совсем — сообщение и кнопка', await text(p));
      ok(p.calls.some(c => /en_errors/.test(c)), 'сбой загрузки попал в журнал');
      ok(!p.errs.length, 'без ошибок JS', p.errs);
    })(),
    (async () => {
      let down = true;
      const p = await open({ expired: true, p: { b1: { read: true, task: { right: 12, total: 15 } }, b2: { read: true } },
        net: (u, m) => down ? 'drop' : m === 'GET' && /en_progress/.test(u) ? [200, [{ lesson: 'b1', step: 'read' }, { lesson: 'b1', step: 'task', right_count: 9, total_count: 15 }]] : undefined });
      ok(!!(await session(p)), 'обрыв при обновлении входа: вход цел');
      ok(!/Войдите ещё раз/.test(await text(p)), 'при обрыве войти заново не просим');
      ok(p.calls.filter(c => /auth\/v1\/token/.test(c)).length <= 2, 'обновление входа одно на всех', p.calls.length);
      down = false; await p.evaluate(() => window.dispatchEvent(new Event('online'))); await sleep(1200);
      ok(JSON.stringify(steps(p).sort()) === '["b1/task:12","b2/read"]', 'сеть вернулась: ушло только недостающее', steps(p));
    })(),
    (async () => {
      const p = await open({ expired: true, p: { b1: { read: true } }, net: u => /refresh_token/.test(u) ? [400, { error_code: 'refresh_token_not_found', msg: 'Invalid Refresh Token' }] : undefined });
      ok(/Войдите ещё раз/.test(await text(p)), 'сервер отказал во входе: просим войти', await text(p));
      await p.evaluate(() => document.querySelector('#reGo').click()); await sleep(900);
      ok((await p.evaluate(() => (document.querySelector('#ph') || {}).value)) === '+7 (701) 123 45 67', 'номер уже подставлен');
      await p.evaluate(() => document.querySelector('#go').click()); await sleep(400);
      await p.type('#cd', '123456'); await p.evaluate(() => { document.querySelector('#ag').click(); document.querySelector('#go').click(); }); await sleep(1500);
      ok(steps(p).includes('b1/read'), 'после входа старый прогресс дошёл до базы', steps(p));
      ok(await p.evaluate(() => JSON.parse(localStorage.getItem('1eng.v2')).p.b1.read), 'и остался на телефоне');
    })(),
    (async () => {
      const p = await open({ noSession: true, p: { b1: { read: true } } }, '#/login');
      await p.evaluate(() => { const i = document.querySelector('#ph'); i.value = '+77025554433'; i.oninput(); document.querySelector('#go').click(); }); await sleep(400);
      await p.type('#cd', '123456'); await p.evaluate(() => { document.querySelector('#ag').click(); document.querySelector('#go').click(); }); await sleep(1500);
      ok(!steps(p).length, 'другой ученик на том же телефоне: чужой прогресс не ушёл', steps(p));
      ok(!(await p.evaluate(() => (JSON.parse(localStorage.getItem('1eng.v2')).p.b1 || {}).read)), 'и не показан ему');
    })(),
    (async () => {
      let down = false;
      const p = await open({ p: { b1: { read: true } }, net: () => down ? 'drop' : undefined }, '#/settings');
      down = true; await p.evaluate(() => document.querySelector('#out').click()); await sleep(1200);
      ok(await p.evaluate(() => !!JSON.parse(localStorage.getItem('1eng.v2')).p.b1), 'выход без сети прогресс не стирает');
      down = false; await p.evaluate(() => document.querySelector('#out').click()); await sleep(1500);
      ok((await p.evaluate(() => location.hash)) === '#/login' && !(await session(p)), 'с сетью выход работает');
    })(),
    (async () => {
      /* прежняя страница: теги по порядку, без say.js */
      const tags = ['db', 'course_more', 'course', 'schedule', 'bonus', 'control_data', 'control', 'app'].map(f => `<script src="app/${f}.js"></script>`).join('');
      const p = await open({ noSW: true, page: '<!DOCTYPE html><body><div class="app"><main class="view" id="view"></main></div><nav class="tabs off" id="tabs"></nav>' + tags });
      ok(/Sound Combinations/.test(await text(p)) && !p.errs.length, 'старая страница без say.js: уроки открылись', p.errs);
    })(),
    (async () => {
      const p = await open({}, '#/lesson/b1/read');
      const has = await p.evaluate(() => SAY.has('I like fresh bread.'));
      await p.evaluate(() => document.querySelector('[data-say]').click()); await sleep(1200);
      const r = await p.evaluate(() => [window.__audio, window.__tts]);
      ok(has ? r[0].length === 1 && !r[1].length : r[1].length === 1, 'динамик: ' + (has ? 'свой файл' : 'голос телефона'), r);
      const w = await p.evaluate(async () => { const n = window.__tts.length; SAY('bread'); await new Promise(r => setTimeout(r, 1200)); return [SAY.has('bread'), window.__audio.slice(-1)[0], window.__tts.length - n]; });
      ok(w[0] && /audio\/[0-9a-f]{8}\.mp3$/.test(w[1]) && w[2] === 0, 'слово bread звучит из своего файла', w);
      p.o.file = u => /\.mp3/.test(u); await p.evaluate(() => document.querySelectorAll('[data-say]')[1].click()); await sleep(1200);
      ok((await p.evaluate(() => window.__tts)).includes('We have fresh fruit on a plate.'), 'файл не загрузился — говорит телефон', await p.evaluate(() => window.__tts));
      await p.evaluate(() => { SpeechSynthesis.prototype.speak = function () {}; SAY('такого файла нет'); }); await sleep(3300);
      ok(/Звук не включился/.test(await text(p)), 'тишина: ученик видит подсказку'); ok(!p.errs.length, 'без ошибок JS', p.errs);
    })()
  ]);
  console.log(fails ? `ИТОГ: ${fails} провалов` : 'ИТОГ: всё ок');
  await b.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.log('FAIL', e); process.exit(1); });

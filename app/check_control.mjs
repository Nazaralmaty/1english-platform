/* Проверка раздела «Контроль» и заданий: 15 × 56, верные индексы, ответ
   собирается из плиток, верные варианты не стоят все на одном месте,
   контрольные точки и темы эссе на месте, диктант сверяется по словам,
   демо не может дойти до базы. Запуск: node app/check_control.mjs */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['app/course_more.js', 'app/course.js', 'app/control_data.js', 'app/control.js'])
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
const { COURSE, CONTROL_POINTS, ESSAYS, ESSAY_SIZE, CONTROL_LIB } = ctx.window;
const { diff, wordCount, POINTS } = CONTROL_LIB;

function canForm(tokens, answer) {
  return tokens.length > 1 && tokens.slice().sort().join(' ').split(' ').sort().join(' ') === answer.split(' ').sort().join(' ');
}
const all = [0, 0, 0], asked = new Set();
let tasks = 0;
for (const lv of COURSE.levels) for (const s of lv.lessons) {
  assert.equal(s.tasks.length, 15, `${s.id}: заданий ${s.tasks.length}`);
  const pos = [0, 0, 0], seen = new Set();
  for (const t of s.tasks) {
    tasks++;
    const key = t.t === 'choice' ? t.q + t.opts.join() : t.a;
    assert.ok(!seen.has(key), `${s.id}: задание повторяется — ${key}`);
    seen.add(key);
    if (t.t === 'choice') {
      assert.ok(Number.isInteger(t.a) && t.opts.length === 3 && t.opts[t.a], `${s.id}: индекс — ${t.q}`);
      assert.equal(new Set(t.opts).size, 3, `${s.id}: варианты повторяются — ${t.q}`);
      assert.ok(t.why && t.whyKk, `${s.id}: нет объяснения — ${t.q}`);
      pos[t.a]++; all[t.a]++; asked.add(t.q);
    } else {
      assert.ok(canForm(t.words, t.a), `${s.id}: не собирается — ${t.a}`);
      assert.ok(t.ru && t.kk, `${s.id}: нет перевода — ${t.a}`);
    }
  }
  assert.ok(Math.min(...pos) >= 2, `${s.id}: верные ответы стоят ${pos}`);
}
assert.equal(tasks, 56 * 15);
assert.ok(Math.max(...all) - Math.min(...all) < 25, 'ответы перекошены: ' + all);

/* Порядок прежних заданий не тронут: шесть первых те же, что были до 02.12.2026. */
assert.equal(COURSE.levels[0].lessons[0].tasks[0].q, 'I like fresh ___.');
assert.equal(COURSE.levels[3].lessons[13].tasks[5].a, 'Don’t hurt yourself with that knife');

/* контрольные точки */
for (const lv of COURSE.levels) for (const n of POINTS) {
  const id = lv.id[0] + n, p = CONTROL_POINTS[id];
  assert.ok(p, 'нет контрольной точки ' + id);
  assert.equal(p.test.length, 10, id); assert.equal(p.dict.length, 5, id);
  const pos = [0, 0, 0];
  for (const q of p.test) {
    assert.ok(q.opts.length === 3 && new Set(q.opts).size === 3 && q.opts[q.a], id + ': ' + q.q);
    assert.ok(!asked.has(q.q), id + ': вопрос БЖБ повторяет задание урока — ' + q.q);
    pos[q.a]++;
  }
  assert.ok(Math.min(...pos) >= 2, id + ': ответы ' + pos);
  for (const s of p.dict) assert.ok(/^[A-Z].*[.?!]$/.test(s) && !/\d/.test(s), id + ': диктант — ' + s);
}
assert.equal(Object.keys(CONTROL_POINTS).length, 20);

/* эссе: по теме на каждый урок e, p, i; на Beginner эссе нет */
for (const lv of COURSE.levels) for (const s of lv.lessons) {
  const e = ESSAYS[s.id];
  if (s.id[0] === 'b') { assert.ok(!e); continue; }
  assert.ok(e && e.title && e.task && e.taskKk && e.plan.length >= 3 && e.planKk.length === e.plan.length, 'эссе ' + s.id);
  const [a, b] = ESSAY_SIZE[s.id[0]];
  assert.ok(a > 0 && b > a && s.words.length >= 5);
}

/* диктант */
const d = (a, b) => { const r = diff(a, b); return r.right + '/' + r.total; };
assert.equal(d('I’d like some tea, please.', "i'd like some tea please"), '5/5');
assert.equal(d('My mother is a teacher.', 'My mother is teacher.'), '4/5');
assert.equal(d('The black hat is mine.', 'The black had is mine'), '4/5');
assert.equal(d('Go home.', ''), '0/2');
assert.equal(d('Go home.', 'go go go home home'), '0/2');
assert.equal(wordCount("I'm at home , and you?"), 5);

/* прошлый прогресс: отметка со старым числом заданий остаётся отметкой */
const app = fs.readFileSync('app/app.js', 'utf8');
assert.ok(/stepsOf\(s\)\.filter\(function \(k\) \{ return !!p\[k\]; \}\)/.test(app), 'шаг должен считаться пройденным по отметке, без числа заданий');

/* демо и база */
const page = fs.readFileSync('demo.html', 'utf8');
assert.ok(!/<script[^>]+db\.js/.test(page) && /connect-src 'none'/.test(page), 'demo.html пускает к базе');
/* app.js и control.js ключа не держат: адрес базы живёт только в app/db.js,
   а его не грузит ни demo.html, ни (через CSP) запросы демо. */
assert.ok(!/supabase\.co|eyJhbGci/.test(app + fs.readFileSync('app/control.js', 'utf8')), 'адрес или ключ базы вне app/db.js');
/* экран куратора — отдельная страница: в приложении ученика маршрут только для демо */
assert.ok(/CTRL && DEMO && r === 'curator'/.test(app), 'маршрут куратора открыт ученику');
assert.ok(/CONTROL_UI\(A\)/.test(fs.readFileSync('app/curator.js', 'utf8')) && /app\/db\.js/.test(fs.readFileSync('curator.html', 'utf8')), 'нет кабинета куратора');
for (const f of ['index.html', 'demo.html', 'sw.js', 'app/app.js', 'app/control.js'])
  assert.ok(!/kids\/|elders\/|bala\/|jobs\.js|unis\.js|campus\.js|family\.js/.test(fs.readFileSync(f, 'utf8')), f + ': след отложенных разделов');

console.log(`OK: заданий ${tasks}, ответы по местам ${all}, точек 20, эссе ${Object.keys(ESSAYS).length}, демо отрезано от базы`);

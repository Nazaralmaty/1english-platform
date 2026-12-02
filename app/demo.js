/*!
 * 1English · демо-страница (demo.html): выдуманные ученики и панель сверху.
 * Здесь нет ни одного настоящего имени и ни одного запроса в сеть.
 */
(function (global) {
'use strict';

/* Выдуманные ученики: уровень и сколько уроков пройдено. */
global.DEMO_STUDENTS = [
  { id: 's1', name: 'Мадияр Т.',   level: 'beginner',         done: 6 },
  { id: 's2', name: 'Томирис К.',  level: 'elementary',       done: 4 },
  { id: 's3', name: 'Санжар О.',   level: 'elementary',       done: 3 },
  { id: 's4', name: 'Іңкәр Б.',    level: 'pre-intermediate', done: 4 },
  { id: 's5', name: 'Дамир Ж.',    level: 'intermediate',     done: 6 }
];

/* Стартовый набор работ. Ответы с ошибками намеренно: куратору есть что читать. */
global.DEMO_WORKS = function () {
  var names = {}, H = 3600e3, now = Date.now();
  global.DEMO_STUDENTS.forEach(function (s) { names[s.id] = s.name; });
  function test(lesson, wrong) {
    var q = CONTROL_POINTS[lesson].test;
    var ans = q.map(function (o, i) { return wrong.indexOf(i) >= 0 ? (o.a + 1) % 3 : o.a; });
    return { ans: ans, right: q.length - wrong.length, total: q.length };
  }
  function dict(lesson, edits) {
    var r = 0, n = 0, ans = CONTROL_POINTS[lesson].dict.map(function (s, i) { return edits[i] != null ? edits[i] : s; });
    CONTROL_POINTS[lesson].dict.forEach(function (s, i) { var d = CONTROL_LIB.diff(s, ans[i]); r += d.right; n += d.total; });
    return { ans: ans, right: r, total: n };
  }
  function w(student, kind, lesson, status, hours, data) {
    return Object.assign({ id: [student, kind, lesson].join('-'), student: student, name: names[student], kind: kind, lesson: lesson,
                           status: status, at: now - hours * H, tries: 1 }, data);
  }
  return [
    /* работы самого ученика демо */
    w('me', 'test', 'e3', 'accepted', 50, Object.assign(test('e3', [4]), { comment: { ru: 'Хорошо. Повторите its и it’s.', kk: 'Жақсы. its пен it’s айырмасын қайталаңыз.' } })),
    w('me', 'dict', 'e3', 'submitted', 5, dict('e3', { 2: 'Our grandparents are kind and fun.', 4: 'This is her jacket and that is he.' })),
    w('me', 'essay', 'e1', 'returned', 30, { comment: { ru: 'Friends во множественном, поэтому are, а у вас is. Исправьте и отправьте снова.', kk: 'Friends көпше түрде, сондықтан are керек, сізде is тұр. Түзетіп, қайта жіберіңіз.' },
      text: 'My name is Ayazhan. I am twelve years old and I am from Almaty. I am a student. My friends is kind and funny. My room is small but it is nice. My mother is a doctor and my father is at work now. I am ready for school and I am very happy today because it is my best day.' }),
    /* остальные */
    w('s1', 'test', 'b3', 'submitted', 20, test('b3', [1, 7])),
    w('s1', 'dict', 'b3', 'accepted', 70, Object.assign(dict('b3', {}), { comment: '' })),
    w('s2', 'essay', 'e2', 'submitted', 9, {
      text: 'This is my family. There are five people in our home. My father is strong and his job is hard. My mother is kind. Her best friend is our neighbour. My grandparents live with us and their room is near the kitchen. My brother is funny. We like to cook together on Sunday and play with our dog. Its tail is always happy.' }),
    w('s2', 'test', 'e3', 'returned', 44, Object.assign(test('e3', [0, 1, 3, 4, 5]), { comment: { ru: 'Пять ошибок. Посмотрите уроки 1 и 2 ещё раз и пройдите заново.', kk: 'Бес қате бар. 1 және 2-сабақты қайта көріп, қайта өтіңіз.' } })),
    w('s3', 'dict', 'e3', 'submitted', 3, dict('e3', { 0: 'My mother is teacher.', 1: 'Are you ready for the school?', 3: 'The black had is mine.' })),
    w('s4', 'essay', 'p1', 'submitted', 26, {
      text: 'Last month I had a very good day. It was Saturday and the weather was warm. My family woke up early and we drove to the mountains. My father gave me his old camera and I took a lot of photos. We didn’t eat in a restaurant. We bought bread, cheese and fruit and had lunch near the river. In the afternoon my brother and I walked to a small lake. The water was cold but we swam for five minutes. I drank hot tea and laughed a lot. I remember that day because all of us were together.' }),
    w('s5', 'test', 'i3', 'accepted', 90, Object.assign(test('i3', [2]), { comment: '' })),
    w('s5', 'dict', 'i6', 'submitted', 14, dict('i6', { 0: 'At this time tomorrow I will be fly to Paris.', 4: 'If I had more time I would travel world.' }))
  ];
};

/* ── панель ──────────────────────────────────────────────────────────── */
var P = { ru: { student: 'Ученик', curator: 'Куратор', news: 'Показать уведомление', reset: 'Сбросить демо', menu: 'Меню демо', resetOk: 'Демо сброшено' },
          kk: { student: 'Оқушы', curator: 'Куратор', news: 'Хабарламаны көрсету', reset: 'Демоны қайта бастау', menu: 'Демо мәзірі', resetOk: 'Демо қайта басталды' } };
global.DEMO_BAR = function () {
  var A = global.ENG, el = document.getElementById('demobar');
  function draw() {
    var S = A.state(), L = P[S.lang === 'kk' ? 'kk' : 'ru'], cur = /^#\/curator/.test(location.hash);
    document.documentElement.lang = S.lang;
    el.innerHTML = '<div class="dbin"><div class="seg2"><button data-role="s"' + (cur ? '' : ' class="on"') + '>' + L.student + '</button>' +
      '<button data-role="c"' + (cur ? ' class="on"' : '') + '>' + L.curator + '</button></div>' +
      '<select id="dlv" aria-label="' + A.t('level') + '"' + (cur ? ' hidden' : '') + '>' + COURSE.levels.map(function (l) {
        return '<option value="' + l.id + '"' + (l.id === S.level ? ' selected' : '') + '>' + l.code + '</option>'; }).join('') + '</select>' +
      '<button class="dbtn" id="dlang">' + (S.lang === 'kk' ? 'RU' : 'KZ') + '</button>' +
      '<button class="dbtn" id="dmenu" aria-label="' + L.menu + '">' + A.icon('gear', 20) + '</button></div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-role]'), function (b) {
      b.onclick = function () { A.go(b.getAttribute('data-role') === 'c' ? '#/curator' : '#/control'); };
    });
    el.querySelector('#dlv').onchange = function () { A.set({ level: this.value }); if (/^#\/(home|lessons|control)$/.test(location.hash)) A.route(); else A.go('#/lessons'); };
    el.querySelector('#dlang').onclick = function () { A.set({ lang: S.lang === 'kk' ? 'ru' : 'kk' }); A.route(); draw(); };
    el.querySelector('#dmenu').onclick = function () {
      A.openSheet('<div class="pick"><button id="dn">' + L.news + '</button><button id="dr">' + L.reset + '</button></div>', function (veil, close) {
        veil.querySelector('#dn').onclick = function () {
          /* шторка вместо шторки: запись в истории та же */
          A.showNews();
        };
        veil.querySelector('#dr').onclick = function () {
          ['1eng.demo', '1eng.demo.works', '1eng.demo.words'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
          location.replace(location.pathname + '#/lessons'); location.reload();
        };
      });
    };
  }
  window.addEventListener('hashchange', draw);
  draw();
};
})(window);

/*!
 * 1English · произношение.
 *
 * SAY('bread', { rate: 0.9 }) — сначала свой файл audio/<хэш>.mp3, нет файла
 * или он не загрузился — встроенный голос телефона.
 *
 * ЗАЧЕМ СВОИ ФАЙЛЫ. Раньше говорил только голос телефона: в беззвучном режиме
 * iPhone он может молчать, хотя ролик рядом звучит, и узнать об этом нельзя.
 * Список озвученного — app/say_index.js, собирает его tools/say_index.cjs.
 *
 * SAY.onfail зовётся, когда не зазвучало ничего: экран говорит об этом сам.
 */
(function (g) {
  'use strict';
  var BASE = document.currentScript.src.replace(/app\/say\.js.*$/, 'audio/');
  var player = null, turn = 0, utter = null;

  function norm(t) { return String(t || '').trim().replace(/\s+/g, ' ').replace(/[’‘]/g, "'"); }
  /* FNV-1a, 32 бита: имя файла считается из текста, таблица соответствий не нужна */
  function hash(t) {
    var h = 0x811c9dc5, s = unescape(encodeURIComponent(norm(t)));
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function has(t) { return (' ' + (g.SAY_INDEX || '') + ' ').indexOf(' ' + hash(t) + ' ') >= 0; }
  function tts() { return 'speechSynthesis' in g && 'SpeechSynthesisUtterance' in g; }
  function fail(o) { if (!o.auto && SAY.onfail) SAY.onfail(); }

  function voice() {
    var v = speechSynthesis.getVoices().filter(function (x) { return /^en/i.test(x.lang); });
    return v.filter(function (x) { return /en[-_]US/i.test(x.lang); })[0] || v[0] || null;
  }
  function phone(text, o, id) {
    if (!tts()) return fail(o);
    try {
      var u = utter = new SpeechSynthesisUtterance(text), v = voice(), began = false;   /* utter держит объект: iOS теряет его на середине */
      if (v) u.voice = v;
      u.lang = 'en-US'; u.rate = o.rate || 0.9;
      u.onstart = u.onend = function () { began = true; };
      if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
      if (speechSynthesis.paused) speechSynthesis.resume();
      speechSynthesis.speak(u);
      setTimeout(function () { if (!began && id === turn) fail(o); }, 3000);
    } catch (e) { fail(o); }
  }

  function SAY(text, o) {
    o = o || {};
    var id = ++turn, done = false;
    if (tts() && speechSynthesis.speaking) speechSynthesis.cancel();
    if (!has(text) || !g.Audio) { if (player) player.pause(); return phone(text, o, id); }

    /* плеер один на страницу: iPhone разрешает звук тому, которого коснулись */
    var a = player || (player = new Audio());
    function spare() {
      if (done || id !== turn) return;
      done = true; a.pause(); phone(text, o, id);
    }
    a.onerror = spare;
    a.onplaying = function () { if (id === turn) done = true; };
    a.src = BASE + hash(text) + '.mp3';
    a.defaultPlaybackRate = a.playbackRate = o.slow ? 0.7 : 1;
    var p = a.play();
    if (p && p.catch) p.catch(function (e) {
      if (e && e.name === 'NotAllowedError') { if (id === turn) { done = true; fail(o); } return; }
      if (!e || e.name !== 'AbortError') spare();
    });
    setTimeout(spare, 5000);   /* связь еле дышит: файла ждать дольше незачем */
  }
  SAY.has = has; SAY.hash = hash;
  SAY.can = function () { return tts() || !!g.Audio && !!g.SAY_INDEX; };
  SAY.onfail = null;
  g.SAY = SAY;
})(window);

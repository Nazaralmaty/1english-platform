#!/usr/bin/env node
/*!
 * 1English · отправка push-уведомления ученику.
 *
 *   node backend/push.mjs 7085123700 "Заголовок" "Текст" [#/lessons]
 *
 * Номер — как в логине, 10 или 11 цифр. Подписки ученика лежат в en_push
 * (backend/patch_2026-12-07_push.sql), их читает psql по SUPABASE_DB_URL,
 * ключ подписи — VAPID_PRIVATE_KEY, оба из .env. Серверов нет: скрипт
 * запускается на Mac руками или по расписанию.
 *
 * Мёртвые подписки (404/410 — приложение удалено, разрешение снято)
 * сносятся сразу, иначе таблица копит мусор.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const webpush = require('web-push');

const env = Object.fromEntries(readFileSync(new URL('../.env', import.meta.url), 'utf8')
  .split('\n').filter(l => /^[A-Z_]+=/.test(l)).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]));

const [raw, title, body, url = './'] = process.argv.slice(2);
const digits = (raw || '').replace(/\D/g, '');
const phone = digits.length === 10 ? '7' + digits : digits.replace(/^8/, '7');
if (!/^7\d{10}$/.test(phone) || !title) {
  console.error('node backend/push.mjs <номер> "Заголовок" "Текст" [ссылка]');
  process.exit(2);
}

const sql = (q, ...vars) => execFileSync('psql', [env.SUPABASE_DB_URL, '-v', 'ON_ERROR_STOP=1', '-At',
  ...vars.flatMap((v, i) => ['-v', `v${i}=${v}`])], { input: q, encoding: 'utf8' }).trim();  // -c не подставляет :'v0', поэтому stdin

// psql подставляет :'v0' как литерал в кавычках — номер в запрос не склеивается руками
const subs = sql(`select p.sub from en_push p join auth.users u on u.id = p.user_id
                  where u.email = :'v0' || '@1eng.kz'`, phone).split('\n').filter(Boolean).map(JSON.parse);
if (!subs.length) {
  console.error(`У ${phone} нет подписки: в приложении Профиль → Уведомления → включить.`);
  process.exit(1);
}

webpush.setVapidDetails('https://nazaralmaty.github.io/1english-platform/', env.VAPID_PUBLIC_KEY, env.VAPID_PRIVATE_KEY);
const payload = JSON.stringify({ title, body: body || '', url });

let sent = 0;
for (const s of subs) {
  try {
    await webpush.sendNotification(s, payload, { TTL: 86400, urgency: 'high' });
    sent++;
    console.log('отправлено →', new URL(s.endpoint).host);
  } catch (e) {
    console.log('ошибка', e.statusCode || '', new URL(s.endpoint).host, (e.body || e.message || '').slice(0, 200));
    if (e.statusCode === 404 || e.statusCode === 410) sql(`delete from en_push where endpoint = :'v0'`, s.endpoint);
  }
}
process.exit(sent ? 0 : 1);

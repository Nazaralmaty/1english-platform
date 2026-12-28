/* Озвучка: принятые mp3 → audio/, список → app/say_index.js.
   node tools/say_index.cjs [папка с mp3]   (по умолчанию ~/1english-ru/say_work/mp3)
   Файлы собирает ~/1english-ru/say_work/voice.py: голос, обратная проверка
   распознаванием, непринятые слова на сайт не идут — их читает телефон.
   Новое слово в уроке без файла не ломается: тоже читает телефон. */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const from = process.argv[2] || process.env.HOME + '/1english-ru/say_work/mp3', to = path.join(root, 'audio');
fs.mkdirSync(to, { recursive: true });
if (fs.existsSync(from)) for (const f of fs.readdirSync(from)) if (/^[0-9a-f]{8}\.mp3$/.test(f)) fs.copyFileSync(path.join(from, f), path.join(to, f));
const ids = fs.readdirSync(to).filter(f => /^[0-9a-f]{8}\.mp3$/.test(f) && fs.statSync(path.join(to, f)).size > 500).map(f => f.slice(0, 8)).sort();
fs.writeFileSync(path.join(root, 'app/say_index.js'), '/* собирает tools/say_index.cjs, руками не править */\nwindow.SAY_INDEX = \'' + ids.join(' ') + '\';\n');
console.log('озвучено:', ids.length, 'файлов');

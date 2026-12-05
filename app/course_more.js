/*!
 * 1English · добавка к курсу: ещё 7 слов (до 15) и банк «Ещё задания» на каждый урок.
 * Грузится до app/course.js; сборка курса (раздел 4 course.js) приклеивает
 * words к словам урока и кладёт more в lesson.more.
 * Типы more: fix — какое предложение верное; tr — выбрать перевод;
 * choice и order — как в основных заданиях. Проверяет app/check.mjs.
 * Казахский носитель не вычитывал.
 */

window.MORE = window.MORE || {};
Object.assign(window.MORE, {
  b1: {
    words: [
      {en:'plate', ru:'тарелка', kk:'тәрелке', ex:'Put the bread on a plate.', g:'thing'},
      {en:'sheep', ru:'овца', kk:'қой', ex:'The sheep eats green grass.', g:'thing'},
      {en:'rain', ru:'дождь', kk:'жаңбыр', ex:'I like to walk in the rain.', g:'thing'},
      {en:'cheese', ru:'сыр', kk:'ірімшік', ex:'This cheese is fresh.', g:'thing'},
      {en:'sleep', ru:'спать', kk:'ұйықтау', ex:'The cat sleeps on my bed.', g:'act'},
      {en:'clean', ru:'чистый', kk:'таза', ex:'The plate is clean.', g:'sign'},
      {en:'black', ru:'чёрный', kk:'қара', ex:'I have a black bag.', g:'sign'}
    ],
    more: [
      {t:'fix', opts:['I go home with train.','I go home by train.','I go home on train.'], a:1, why:'«На поезде» говорим by train: без the и без on.', whyKk:'«Пойызбен» деу үшін by train айтамыз: the да, on да керек емес.'},
      {t:'fix', opts:['Look at the green tree.','Look the green tree.','Look on the green tree.'], a:0, why:'После look ставим at: look at — «посмотри на».', whyKk:'look сөзінен кейін at тұрады: look at — «қара».'},
      {t:'fix', opts:['We eat soup by a spoon.','We eat soup with spoon.','We eat soup with a spoon.'], a:2, why:'Чем едим, говорим через with, и перед spoon нужен a.', whyKk:'Немен жейтінімізді with арқылы айтамыз, spoon алдында a керек.'},
      {t:'fix', opts:['The rain is cold today.','The rain cold today.','The rain are cold today.'], a:0, why:'Между rain и cold нужен is: дождь один, поэтому не are.', whyKk:'rain мен cold арасына is керек: жаңбыр біреу, сондықтан are емес.'},
      {t:'fix', opts:['My hands is clean.','My hands are clean.','My hands clean.'], a:1, why:'Рук две, поэтому are.', whyKk:'Қол екеу, сондықтан are.'},
      {t:'tr', ru:'Я вижу белую овцу.', kk:'Мен ақ қой көріп тұрмын.', opts:['I see a white ship.','I see a white shop.','I see a white sheep.'], a:2, why:'Овца — sheep, ee тянем как долгое «и». С коротким «и» выходит ship — корабль.', whyKk:'Қой — sheep, ee созылыңқы «и» болып оқылады. Қысқа «и» болса, ship — кеме шығады.'},
      {t:'tr', ru:'Я люблю сыр.', kk:'Мен ірімшікті жақсы көремін.', opts:['I like cheese.','I like chess.','I like chase.'], a:0, why:'Сыр — cheese, ee даёт долгое «и». chess с коротким «е» — это шахматы.', whyKk:'Ірімшік — cheese, ee созылыңқы «и» береді. Қысқа «е»-мен chess — шахмат.'},
      {t:'tr', ru:'Я ем свежий хлеб.', kk:'Мен балғын нан жеймін.', opts:['I eat fresh bed.','I eat fresh bread.','I eat fresh bead.'], a:1, why:'В bread слышны оба звука, b и r. Без r выходит bed — кровать.', whyKk:'bread сөзінде b мен r екеуі де естіледі. r түсіп қалса, bed — төсек болып шығады.'},
      {t:'tr', ru:'Моя сумка чёрная.', kk:'Менің сөмкем қара.', opts:['My bag is back.','My bag is block.','My bag is black.'], a:2, why:'Чёрный — black, в начале звучат оба: b и l. back значит «назад».', whyKk:'Қара — black, басында b мен l екеуі де айтылады. back — «артқа».'},
      {t:'tr', ru:'Мне нужна ложка.', kk:'Маған қасық керек.', opts:['I need a spoon.','I need a soon.','I need a moon.'], a:0, why:'Ложка — spoon, s и p звучат оба. Без p выйдет soon — «скоро».', whyKk:'Қасық — spoon, s пен p екеуі де айтылады. p түссе, soon — «жақында» болады.'},
      {t:'choice', q:'"Sheep" has the same long vowel as ___.', opts:['bread','cheese','ship'], a:1, why:'В sheep и cheese буквы ee дают долгое «и». В ship «и» короткое.', whyKk:'sheep пен cheese сөздерінде ee созылыңқы «и» береді. ship сөзінде «и» қысқа.'},
      {t:'choice', q:'"Book" has the same short vowel as ___.', opts:['moon','spoon','foot'], a:2, why:'В book и foot oo читаем коротко, как «у». В moon и spoon «у» долгое.', whyKk:'book пен foot сөздерінде oo қысқа «у» болып оқылады. moon мен spoon сөздерінде «у» созылыңқы.'},
      {t:'choice', q:'"Black" starts with the same two sounds as ___.', opts:['blue','book','bread'], a:0, why:'black и blue начинаются с bl, слышны оба звука.', whyKk:'black пен blue bl-ден басталады, екі дыбыс та естіледі.'},
      {t:'order', ru:'Я ем хлеб и сыр.', kk:'Мен нан мен ірімшік жеймін.', words:['I','eat','bread','and','cheese'], a:'I eat bread and cheese'},
      {t:'order', ru:'Овца спит под деревом.', kk:'Қой ағаш түбінде ұйықтайды.', words:['The','sheep','sleeps','under','the','tree'], a:'The sheep sleeps under the tree'}
    ]
  },
  b2: {
    words: [
      {en:'two', ru:'два', kk:'екі', ex:'I see two brown dogs.', g:'word'},
      {en:'three', ru:'три', kk:'үш', ex:'I see three white cups.', g:'word'},
      {en:'five', ru:'пять', kk:'бес', ex:'Five yellow balls are here.', g:'word'},
      {en:'white', ru:'белый', kk:'ақ', ex:'The cat is white.', g:'sign'},
      {en:'pink', ru:'розовый', kk:'қызғылт', ex:'I see a pink flower.', g:'sign'},
      {en:'brown', ru:'коричневый', kk:'қоңыр', ex:'My bag is brown.', g:'sign'},
      {en:'ball', ru:'мяч', kk:'доп', ex:'I see two red balls.', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['I see two blue cars.','I see two blue car.','I see two blues cars.'], a:0, why:'Машин две, поэтому -s получает car, а цвет не меняется.', whyKk:'Көлік екеу, сондықтан -s car сөзіне жалғанады, түс өзгермейді.'},
      {t:'fix', opts:['I see white three cats.','I see three white cats.','I see three whites cats.'], a:1, why:'Порядок такой: число, цвет, предмет. Цвет без -s.', whyKk:'Реті осындай: сан, түс, зат. Түске -s жалғанбайды.'},
      {t:'fix', opts:['I see five pink flower.','I see pink five flowers.','I see five pink flowers.'], a:2, why:'Сначала число, потом цвет. Цветов пять, поэтому у flower в конце -s.', whyKk:'Алдымен сан, сосын түс. Гүл бесеу, сондықтан flower соңында -s тұрады.'},
      {t:'fix', opts:['I see one brown balls.','I see one brown ball.','I see one browns ball.'], a:1, why:'Мяч один: после one -s не нужен ни мячу, ни цвету.', whyKk:'Доп біреу: one-нан кейін допқа да, түске де -s керек емес.'},
      {t:'fix', opts:['Two yellow bananas are here.','Two yellows bananas are here.','Two yellow banana are here.'], a:0, why:'Бананов два: -s у banana, у цвета -s нет.', whyKk:'Банан екеу: -s banana сөзіне жалғанады, түске жалғанбайды.'},
      {t:'tr', ru:'Я вижу три белых мяча.', kk:'Мен үш ақ доп көріп тұрмын.', opts:['I see three white ball.','I see white three balls.','I see three white balls.'], a:2, why:'Число, цвет, предмет, а мячей больше одного: balls.', whyKk:'Сан, түс, зат, ал доп біреуден көп: balls.'},
      {t:'tr', ru:'Я вижу один коричневый стул.', kk:'Мен бір қоңыр орындық көріп тұрмын.', opts:['I see one brown chair.','I see one brown chairs.','I see brown one chair.'], a:0, why:'Стул один, -s не нужен. Число стоит перед цветом.', whyKk:'Орындық біреу, -s керек емес. Сан түстің алдында тұрады.'},
      {t:'tr', ru:'Я вижу пять зелёных яблок.', kk:'Мен бес жасыл алма көріп тұрмын.', opts:['I see five green apple.','I see five green apples.','I see five greens apples.'], a:1, why:'Яблок пять: -s получает apple, а green остаётся как есть.', whyKk:'Алма бесеу: -s apple сөзіне жалғанады, green өзгермейді.'},
      {t:'tr', ru:'Я вижу два красных мяча.', kk:'Мен екі қызыл доп көріп тұрмын.', opts:['I see red two balls.','I see two reds balls.','I see two red balls.'], a:2, why:'Сначала two, потом red, потом balls. Цвет без -s.', whyKk:'Алдымен two, сосын red, содан кейін balls. Түске -s жалғанбайды.'},
      {t:'tr', ru:'Я вижу три жёлтые книги.', kk:'Мен үш сары кітап көріп тұрмын.', opts:['I see three yellow books.','I see three yellow book.','I see yellow three books.'], a:0, why:'Число, цвет, предмет. Книг три, поэтому books.', whyKk:'Сан, түс, зат. Кітап үшеу, сондықтан books.'},
      {t:'choice', q:'I see two pink ___.', opts:['flower','flowers','a flower'], a:1, why:'После two предметов больше одного, нужен -s.', whyKk:'two-дан кейін зат біреуден көп, -s керек.'},
      {t:'choice', q:'I see ___ brown dog.', opts:['one','two','five'], a:0, why:'У dog нет -s, значит собака одна: one.', whyKk:'dog сөзінде -s жоқ, демек ит біреу: one.'},
      {t:'choice', q:'I see three ___ cats.', opts:['whites','a white','white'], a:2, why:'Цвет не меняется, -s получает только предмет.', whyKk:'Түс өзгермейді, -s тек затқа жалғанады.'},
      {t:'order', ru:'Я вижу пять белых мячей.', kk:'Мен бес ақ доп көріп тұрмын.', words:['I','see','five','white','balls'], a:'I see five white balls'},
      {t:'order', ru:'Я вижу два коричневых стула и одно красное яблоко.', kk:'Мен екі қоңыр орындық пен бір қызыл алма көріп тұрмын.', words:['I','see','two','brown','chairs','and','one','red','apple'], a:'I see two brown chairs and one red apple'}
    ]
  },
  b3: {
    words: [
      {en:'bottle', ru:'бутылка', kk:'бөтелке', ex:'I need two bottles of water.', g:'thing'},
      {en:'cup', ru:'чашка', kk:'кесе', ex:'I drink a cup of tea.', g:'thing'},
      {en:'glass', ru:'стакан', kk:'стақан', ex:'I want a glass of milk.', g:'thing'},
      {en:'rice', ru:'рис', kk:'күріш', ex:'We cook rice for lunch.', g:'thing'},
      {en:'egg', ru:'яйцо', kk:'жұмыртқа', ex:'I eat two eggs every day.', g:'thing'},
      {en:'salt', ru:'соль', kk:'тұз', ex:'We need a little salt.', g:'thing'},
      {en:'pencil', ru:'карандаш', kk:'қарындаш', ex:'I have three pencils.', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['I eat rices every day.','I eat a rice every day.','I eat rice every day.'], a:2, why:'Рис по штукам не считают: ни a, ни -s.', whyKk:'Күріш даналап саналмайды: a да, -s те керек емес.'},
      {t:'fix', opts:['How many bottles of water do we have?','How much bottles of water do we have?','How many bottle of water do we have?'], a:0, why:'Считаем бутылки, а их можно пересчитать: how many и bottles с -s.', whyKk:'Бөтелкені санаймыз, оны санап шығуға болады: how many және bottles соңында -s.'},
      {t:'fix', opts:['I drink two glass of water.','I drink two glasses of water.','I drink two glasses of waters.'], a:1, why:'Считаем стаканы, поэтому -es получает glass, а water остаётся без -s.', whyKk:'Стақанды санаймыз, сондықтан -es glass сөзіне жалғанады, water өзгермейді.'},
      {t:'fix', opts:['How much juice is in the bottle?','How many juice is in the bottle?','How many juices are in the bottle?'], a:0, why:'Сок наливают, по штукам его не считают: how much.', whyKk:'Шырын құйылады, оны даналап санамайды: how much.'},
      {t:'fix', opts:['She drinks a cups of tea.','She drinks a cup of tea.','She drinks a cup of teas.'], a:1, why:'Чашка одна: a cup. А у tea -s не бывает, чай не считают.', whyKk:'Кесе біреу: a cup. Ал tea сөзіне -s жалғанбайды, шай саналмайды.'},
      {t:'tr', ru:'Сколько у тебя карандашей?', kk:'Сенде неше қарындаш бар?', opts:['How much pencils do you have?','How many pencil do you have?','How many pencils do you have?'], a:2, why:'Карандаши считают по штукам: how many и pencils с -s.', whyKk:'Қарындаш даналап саналады: how many және pencils соңында -s.'},
      {t:'tr', ru:'Мне нужен стакан воды.', kk:'Маған бір стақан су керек.', opts:['I need a glass of water.','I need a glasses of water.','I need a glass water.'], a:0, why:'Воду считают через меру: a glass of water. Стакан один, и of обязателен.', whyKk:'Суды өлшеммен санайды: a glass of water. Стақан біреу, of міндетті түрде тұрады.'},
      {t:'tr', ru:'Сколько риса тебе нужно?', kk:'Саған қанша күріш керек?', opts:['How many rice do you need?','How much rice do you need?','How many rices do you need?'], a:1, why:'Рис не считают по штукам, поэтому how much.', whyKk:'Күріш даналап саналмайды, сондықтан how much.'},
      {t:'tr', ru:'У меня пять яиц.', kk:'Менде бес жұмыртқа бар.', opts:['I have five egg.','I have five eggs.','I have five of eggs.'], a:1, why:'Яйца считают: после five нужно eggs с -s, без of.', whyKk:'Жұмыртқа саналады: five-тан кейін -s-пен eggs керек, of керек емес.'},
      {t:'tr', ru:'Две чашки чая, пожалуйста.', kk:'Екі кесе шай беріңізші.', opts:['Two cup of tea, please.','Two cups of teas, please.','Two cups of tea, please.'], a:2, why:'Чашек две: cups. Чай не считают, поэтому tea без -s.', whyKk:'Кесе екеу: cups. Шай саналмайды, сондықтан tea -s-сіз тұрады.'},
      {t:'choice', q:'How ___ eggs are in the fridge?', opts:['much','many','long'], a:1, why:'Яйца можно пересчитать, поэтому many.', whyKk:'Жұмыртқаны санап шығуға болады, сондықтан many.'},
      {t:'choice', q:'Can I have a glass of ___?', opts:['water','apples','pencils'], a:0, why:'В стакан наливают то, что не считают: water.', whyKk:'Стақанға саналмайтын нәрсе құйылады: water.'},
      {t:'choice', q:'There are two ___ of milk in the bag.', opts:['bottle','milk','bottles'], a:2, why:'Бутылок две, -s получает bottle, а не milk.', whyKk:'Бөтелке екеу, -s milk сөзіне емес, bottle сөзіне жалғанады.'},
      {t:'order', ru:'Сколько соли нам нужно?', kk:'Бізге қанша тұз керек?', words:['How','much','salt','do','we','need'], a:'How much salt do we need'},
      {t:'order', ru:'У меня шесть яиц и бутылка молока.', kk:'Менде алты жұмыртқа және бір бөтелке сүт бар.', words:['I','have','six','eggs','and','a','bottle','of','milk'], a:'I have six eggs and a bottle of milk'}
    ]
  },
  b4: {
    words: [
      {en:'juice', ru:'сок', kk:'шырын', ex:'I’d like some apple juice.', g:'thing'},
      {en:'pizza', ru:'пицца', kk:'пицца', ex:'I’d like a pizza, please.', g:'thing'},
      {en:'menu', ru:'меню', kk:'мәзір', ex:'The menu is on the table.', g:'thing'},
      {en:'waiter', ru:'официант', kk:'даяшы', ex:'The waiter brings our tea.', g:'thing'},
      {en:'chicken', ru:'курица', kk:'тауық еті', ex:'I’d like some chicken.', g:'thing'},
      {en:'hungry', ru:'голодный', kk:'аш, қарны ашқан', ex:'I am very hungry.', g:'sign'},
      {en:'please', ru:'пожалуйста', kk:'өтінемін', ex:'Some water, please.', g:'word'}
    ],
    more: [
      {t:'fix', opts:['I’d like some bread, please.','I’d like a bread, please.','I’d like an bread, please.'], a:0, why:'Хлеб по штукам не считают, перед ним some.', whyKk:'Нан даналап саналмайды, алдына some қойылады.'},
      {t:'fix', opts:['I’d likes a salad.','I’d like a salad.','I’d to like a salad.'], a:1, why:'После I’d глагол стоит без окончаний: like.', whyKk:'I’d-дан кейін етістік жалғаусыз тұрады: like.'},
      {t:'fix', opts:['What you would like?','What would like you?','What would you like?'], a:2, why:'В вопросе would стоит перед you, а like — после.', whyKk:'Сұрақта would you-дың алдында тұрады, ал like — одан кейін.'},
      {t:'fix', opts:['I’d like a rice with chicken.','I’d like some rice with chicken.','I’d like rices with chicken.'], a:1, why:'Рис не считают по штукам, поэтому some и без -s.', whyKk:'Күріш даналап саналмайды, сондықтан some, -s жалғанбайды.'},
      {t:'fix', opts:['I’d like see the menu.','I’d like seeing the menu.','I’d like to see the menu.'], a:2, why:'Если после I’d like идёт действие, перед ним нужен to: I’d like to see.', whyKk:'I’d like-тан кейін әрекет келсе, оның алдына to қойылады: I’d like to see.'},
      {t:'tr', ru:'Мне, пожалуйста, яблочный сок.', kk:'Маған алма шырынын беріңізші.', opts:['I’d like some apple juice, please.','I’d like a apple juice, please.','I like some apple juice, please.'], a:0, why:'Сок наливают: some. А I like значит «я люблю», это не просьба.', whyKk:'Шырын құйылады: some. Ал I like «жақсы көремін» деген сөз, өтініш емес.'},
      {t:'tr', ru:'Я бы хотел пиццу.', kk:'Мен пицца алғым келеді.', opts:['I’d like some pizzas.','I like a pizza.','I’d like a pizza.'], a:2, why:'«Я бы хотел» — I’d like. Пицца одна: a pizza.', whyKk:'«Алғым келеді» — I’d like. Пицца біреу: a pizza.'},
      {t:'tr', ru:'Хотите курицу?', kk:'Тауық етін аласыз ба?', opts:['Would you like some chicken?','Would you like a chicken?','Do you like some chicken?'], a:0, why:'Курицу как еду по штукам не считают: some chicken. A chicken — это целая живая курица.', whyKk:'Тамақ ретіндегі тауық етін даналап санамайды: some chicken. A chicken — тірі тауықтың өзі.'},
      {t:'tr', ru:'Я голоден. Мне сэндвич, пожалуйста.', kk:'Қарным ашты. Маған сэндвич беріңізші.', opts:['I’m hungry. I like a sandwich, please.','I’m hungry. I’d like a sandwich, please.','I’m hungry. I’d like some sandwich, please.'], a:1, why:'Просим вежливо: I’d like. Сэндвич один, его считают: a sandwich.', whyKk:'Сыпайы сұраймыз: I’d like. Сэндвич біреу, ол саналады: a sandwich.'},
      {t:'tr', ru:'Мне салат и хлеб, пожалуйста.', kk:'Маған салат пен нан беріңізші.', opts:['I’d like some salad and a bread, please.','I’d like a salad and a bread, please.','I’d like a salad and some bread, please.'], a:2, why:'Салат одна порция: a salad. Хлеб не считают: some bread.', whyKk:'Салат бір порция: a salad. Нан саналмайды: some bread.'},
      {t:'choice', q:'Would you like ___ sugar in your tea?', opts:['some','a','an'], a:0, why:'Сахар не считают по штукам, поэтому some.', whyKk:'Қант даналап саналмайды, сондықтан some.'},
      {t:'choice', q:'The ___ brings us the menu.', opts:['soup','waiter','juice'], a:1, why:'Меню приносит официант: waiter.', whyKk:'Мәзірді даяшы әкеледі: waiter.'},
      {t:'choice', q:'I’m ___. I’d like a big pizza.', opts:['tea','menu','hungry'], a:2, why:'Хочешь большую пиццу, значит, ты голоден: hungry.', whyKk:'Үлкен пицца алғың келсе, қарның ашқан: hungry.'},
      {t:'order', ru:'Мне апельсиновый сок, пожалуйста.', kk:'Маған апельсин шырынын беріңізші.', words:['I’d','like','some','orange','juice','please'], a:'I’d like some orange juice please'},
      {t:'order', ru:'Можно посмотреть меню, пожалуйста?', kk:'Мәзірді көруге бола ма?', words:['Can','I','see','the','menu','please'], a:'Can I see the menu please'}
    ]
  },
  b5: {
    words: [
      {en:'man', ru:'мужчина', kk:'ер адам', ex:'Two men work here.', g:'thing'},
      {en:'woman', ru:'женщина', kk:'әйел', ex:'This woman is my teacher.', g:'thing'},
      {en:'foot', ru:'ступня, нога', kk:'аяқ, табан', ex:'I stand on one foot.', g:'thing'},
      {en:'box', ru:'коробка', kk:'қорап', ex:'There are two boxes on the floor.', g:'thing'},
      {en:'baby', ru:'малыш, младенец', kk:'нәресте, бөбек', ex:'Two babies are in the room.', g:'thing'},
      {en:'dress', ru:'платье', kk:'көйлек', ex:'She has three dresses.', g:'thing'},
      {en:'toy', ru:'игрушка', kk:'ойыншық', ex:'The children have many toys.', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['Two women work in the shop.','Two womans work in the shop.','Two womens work in the shop.'], a:0, why:'woman меняется внутри: women. -s к нему не добавляем.', whyKk:'woman ішінен өзгереді: women. Оған -s жалғамаймыз.'},
      {t:'fix', opts:['I wash three dish.','I wash three dishs.','I wash three dishes.'], a:2, why:'Слово кончается на sh, поэтому пишем -es: dishes.', whyKk:'Сөз sh-қа бітеді, сондықтан -es жазамыз: dishes.'},
      {t:'fix', opts:['Two babys are asleep.','Two babies are asleep.','Two baby are asleep.'], a:1, why:'Перед y стоит согласная b, поэтому y меняется на i: babies.', whyKk:'y алдында b дауыссызы тұр, сондықтан y i-ге ауысады: babies.'},
      {t:'fix', opts:['I have two watches.','I have two watchs.','I have two watch.'], a:0, why:'После ch пишем -es: watches.', whyKk:'ch-тан кейін -es жазылады: watches.'},
      {t:'fix', opts:['The children have many toies.','The children have many toys.','The children have many toy.'], a:1, why:'Перед y стоит гласная o, поэтому y не меняется: toys.', whyKk:'y алдында o дауыстысы тұр, сондықтан y өзгермейді: toys.'},
      {t:'tr', ru:'В автобусе пять мужчин.', kk:'Автобуста бес ер адам бар.', opts:['There are five mans on the bus.','There are five men on the bus.','There are five mens on the bus.'], a:1, why:'man во множественном меняется внутри: men, без -s.', whyKk:'man көпше түрде ішінен өзгереді: men, -s жалғанбайды.'},
      {t:'tr', ru:'Мои ноги устали.', kk:'Менің аяқтарым шаршады.', opts:['My foots are tired.','My feets are tired.','My feet are tired.'], a:2, why:'foot меняется целиком: feet. -s сверху не нужен.', whyKk:'foot мүлдем өзгереді: feet. Үстіне -s керек емес.'},
      {t:'tr', ru:'У меня три коробки.', kk:'Менде үш қорап бар.', opts:['I have three boxes.','I have three boxs.','I have three box.'], a:0, why:'После x пишем -es: boxes.', whyKk:'x әрпінен кейін -es жазылады: boxes.'},
      {t:'tr', ru:'Здесь играют четверо детей.', kk:'Мұнда төрт бала ойнап жүр.', opts:['Four children are playing here.','Four childs are playing here.','Four childrens are playing here.'], a:0, why:'У child своя форма: children. -s к ней не добавляют.', whyKk:'child сөзінің өз түрі бар: children. Оған -s жалғамайды.'},
      {t:'tr', ru:'Здесь живут две семьи.', kk:'Мұнда екі отбасы тұрады.', opts:['Two familys live here.','Two family live here.','Two families live here.'], a:2, why:'Перед y согласная l, поэтому y меняется на i: families.', whyKk:'y алдында l дауыссызы тұр, сондықтан y i-ге ауысады: families.'},
      {t:'choice', q:'There are two ___ on the table.', opts:['glasses','glass','glasss'], a:0, why:'glass кончается на s, поэтому -es: glasses.', whyKk:'glass s-ке бітеді, сондықтан -es: glasses.'},
      {t:'choice', q:'We have two ___ in the bathroom.', opts:['brushs','brush','brushes'], a:2, why:'После sh пишем -es: brushes.', whyKk:'sh-тан кейін -es жазылады: brushes.'},
      {t:'choice', q:'My grandmother tells me two ___ every night.', opts:['storys','stories','story'], a:1, why:'Перед y согласная r, поэтому y меняется: stories.', whyKk:'y алдында r дауыссызы тұр, сондықтан y өзгереді: stories.'},
      {t:'order', ru:'У моей сестры три платья.', kk:'Менің әпкемнің үш көйлегі бар.', words:['My','sister','has','three','dresses'], a:'My sister has three dresses'},
      {t:'order', ru:'Двое мужчин читают книги.', kk:'Екі ер адам кітап оқып отыр.', words:['Two','men','are','reading','books'], a:'Two men are reading books'}
    ]
  },
  b6: {
    words: [
      {en:'time', ru:'время', kk:'уақыт', ex:'I don’t have much time.', g:'thing'},
      {en:'question', ru:'вопрос', kk:'сұрақ', ex:'I have one question.', g:'thing'},
      {en:'food', ru:'еда', kk:'тамақ', ex:'We have some food for the picnic.', g:'thing'},
      {en:'picnic', ru:'пикник', kk:'пикник', ex:'Let’s have a picnic in the park.', g:'thing'},
      {en:'need', ru:'нуждаться, нужно', kk:'керек болу', ex:'I need a little help.', g:'act'},
      {en:'buy', ru:'покупать', kk:'сатып алу', ex:'Let’s buy some apples.', g:'act'},
      {en:'enough', ru:'достаточно', kk:'жеткілікті', ex:'We have enough water.', g:'word'}
    ],
    more: [
      {t:'fix', opts:['I don’t have some time.','I don’t have any time.','I don’t have many time.'], a:1, why:'В отрицании ставим any. many с временем нельзя: его не считают.', whyKk:'Болымсыз сөйлемде any тұрады. Уақыт саналмайды, many келмейді.'},
      {t:'fix', opts:['Do you have any juice?','Do you have a few juice?','Do you have many juice?'], a:0, why:'В вопросе any. Сок не считают, поэтому a few и many не подходят.', whyKk:'Сұрақта any тұрады. Шырын саналмайды, сондықтан a few мен many келмейді.'},
      {t:'fix', opts:['We need a little apples.','We need much apples.','We need a few apples.'], a:2, why:'Яблоки считают по штукам: a few. a little и much — для того, что не считают.', whyKk:'Алма даналап саналады: a few. a little мен much саналмайтын затқа керек.'},
      {t:'fix', opts:['There is a little milk in the fridge.','There is a few milk in the fridge.','There are a few milk in the fridge.'], a:0, why:'Молоко не считают, поэтому a little.', whyKk:'Сүт саналмайды, сондықтан a little.'},
      {t:'fix', opts:['She doesn’t have many money.','She doesn’t have much money.','She doesn’t have a few money.'], a:1, why:'money по штукам не считают: much.', whyKk:'money даналап саналмайды: much.'},
      {t:'tr', ru:'У меня есть немного сыра.', kk:'Менде аздап ірімшік бар.', opts:['I have a few cheese.','I have any cheese.','I have a little cheese.'], a:2, why:'Сыр не считают: a little. any в утверждении не ставим.', whyKk:'Ірімшік саналмайды: a little. Хабарлы сөйлемде any қоймаймыз.'},
      {t:'tr', ru:'У нас есть хлеб?', kk:'Бізде нан бар ма?', opts:['Do we have any bread?','Do we have a few bread?','Do we have many bread?'], a:0, why:'В вопросе any. Хлеб не считают, a few и many не подходят.', whyKk:'Сұрақта any тұрады. Нан саналмайды, a few мен many келмейді.'},
      {t:'tr', ru:'Я покупаю несколько яблок.', kk:'Мен бірнеше алма сатып аламын.', opts:['I buy a little apples.','I buy a few apples.','I buy any apples.'], a:1, why:'Яблоки считают, «несколько» — a few. any в утверждении не ставим.', whyKk:'Алма саналады, «бірнеше» — a few. Хабарлы сөйлемде any қоймаймыз.'},
      {t:'tr', ru:'У нас нет еды.', kk:'Бізде тамақ жоқ.', opts:['We don’t have some food.','We don’t have many food.','We don’t have any food.'], a:2, why:'В отрицании any, а не some.', whyKk:'Болымсыз сөйлемде some емес, any тұрады.'},
      {t:'tr', ru:'Сколько у тебя времени?', kk:'Сенің қанша уақытың бар?', opts:['How many time do you have?','How much time do you have?','How much times do you have?'], a:1, why:'Время не считают по штукам: how much и time без -s.', whyKk:'Уақыт даналап саналмайды: how much, time -s-сіз тұрады.'},
      {t:'choice', q:'We don’t have ___ bread for the picnic.', opts:['some','a few','any'], a:2, why:'Это отрицание, поэтому any.', whyKk:'Бұл болымсыз сөйлем, сондықтан any.'},
      {t:'choice', q:'I have ___ questions for you.', opts:['a few','a little','much'], a:0, why:'Вопросы можно посчитать: a few.', whyKk:'Сұрақты санауға болады: a few.'},
      {t:'choice', q:'Is there ___ water for the picnic?', opts:['a few','any','many'], a:1, why:'В вопросе any. Воду не считают, a few и many не подходят.', whyKk:'Сұрақта any тұрады. Су саналмайды, a few мен many келмейді.'},
      {t:'order', ru:'Нам нужно несколько яиц.', kk:'Бізге бірнеше жұмыртқа керек.', words:['We','need','a','few','eggs'], a:'We need a few eggs'},
      {t:'order', ru:'У меня нет вопросов.', kk:'Менің сұрағым жоқ.', words:['I','don’t','have','any','questions'], a:'I don’t have any questions'}
    ]
  },
  b7: {
    words: [
      {en:'brother', ru:'брат', kk:'аға, іні', ex:'My brother likes football.', g:'thing'},
      {en:'sister', ru:'сестра', kk:'әпке, қарындас, сіңлі', ex:'She is my little sister.', g:'thing'},
      {en:'photo', ru:'фотография', kk:'сурет', ex:'Look at this photo.', g:'thing'},
      {en:'cat', ru:'кошка', kk:'мысық', ex:'It is a white cat.', g:'thing'},
      {en:'dog', ru:'собака', kk:'ит', ex:'Our dog is very big.', g:'thing'},
      {en:'doctor', ru:'врач', kk:'дәрігер', ex:'The doctor is kind.', g:'thing'},
      {en:'happy', ru:'счастливый, радостный', kk:'бақытты, қуанышты', ex:'They are very happy.', g:'sign'}
    ],
    more: [
      {t:'fix', opts:['Look at my sister. He is happy.','Look at my sister. She is happy.','Look at my sister. It is happy.'], a:1, why:'Сестра — женщина, о ней говорим she.', whyKk:'Әпке — әйел адам, ол туралы she дейміз.'},
      {t:'fix', opts:['My brother and I like football. We play every day.','My brother and I like football. They play every day.','My brother and I like football. Us play every day.'], a:0, why:'«Брат и я» — это «мы»: we. us перед действием не ставят.', whyKk:'«Ағам мен мен» — «біз»: we. Әрекеттің алдына us қойылмайды.'},
      {t:'fix', opts:['Our cat is in the garden. Is sleeping.','Our cat is in the garden. They are sleeping.','Our cat is in the garden. It is sleeping.'], a:2, why:'Без местоимения предложение не начинается. Кошка одна: it.', whyKk:'Есімдіксіз сөйлем басталмайды. Мысық біреу: it.'},
      {t:'fix', opts:['It is raining today.','Is raining today.','They are raining today.'], a:0, why:'О погоде говорят it, и без него предложение не начинается.', whyKk:'Ауа райы туралы it дейді, онсыз сөйлем басталмайды.'},
      {t:'fix', opts:['My parents are doctors. Them work in a hospital.','My parents are doctors. They work in a hospital.','My parents are doctors. He works in a hospital.'], a:1, why:'Родителей двое, в начале ставим they. them перед действием не стоит.', whyKk:'Ата-ана екеу, басына they қоямыз. them әрекеттің алдында тұрмайды.'},
      {t:'tr', ru:'Это мой брат. Он врач.', kk:'Бұл менің ағам. Ол дәрігер.', opts:['This is my brother. She is a doctor.','This is my brother. He is a doctor.','This is my brother. It is a doctor.'], a:1, why:'Брат — мужчина: he.', whyKk:'Аға — ер адам: he.'},
      {t:'tr', ru:'Это моя сумка. Она новая.', kk:'Бұл менің сөмкем. Ол жаңа.', opts:['This is my bag. She is new.','This is my bag. He is new.','This is my bag. It is new.'], a:2, why:'По-русски сумка «она», а по-английски любой предмет — it.', whyKk:'Ағылшынша кез келген зат туралы it дейді.'},
      {t:'tr', ru:'Мы счастливы.', kk:'Біз бақыттымыз.', opts:['We are happy.','They are happy.','Us are happy.'], a:0, why:'«Мы» — we. us перед действием не ставят.', whyKk:'«Біз» — we. Әрекеттің алдына us қойылмайды.'},
      {t:'tr', ru:'Они в парке.', kk:'Олар саябақта.', opts:['He is in the park.','They are in the park.','Them are in the park.'], a:1, why:'«Они» — they, и рядом стоит are.', whyKk:'«Олар» — they, қасында are тұрады.'},
      {t:'tr', ru:'Она моя сестра.', kk:'Ол менің әпкем.', opts:['He is my sister.','Her is my sister.','She is my sister.'], a:2, why:'В начале предложения о женщине говорим she, а не her.', whyKk:'Сөйлем басында әйел адам туралы her емес, she дейміз.'},
      {t:'choice', q:'Dana and Aliya are in the photo. ___ are happy.', opts:['She','They','We'], a:1, why:'Девочек две, поэтому they.', whyKk:'Қыз екеу, сондықтан they.'},
      {t:'choice', q:'My uncle is a doctor. ___ works in a big hospital.', opts:['He','She','It'], a:0, why:'Дядя — мужчина: he.', whyKk:'Нағашы — ер адам: he.'},
      {t:'choice', q:'My brother and I are at home. ___ are watching TV.', opts:['They','He','We'], a:2, why:'«Брат и я» вместе — «мы»: we.', whyKk:'«Ағам мен мен» бірге — «біз»: we.'},
      {t:'order', ru:'Это мой кот, и он белый.', kk:'Бұл менің мысығым, ол ақ.', words:['This','is','my','cat','and','it','is','white'], a:'This is my cat and it is white'},
      {t:'order', ru:'Они играют с собакой.', kk:'Олар итпен ойнап жүр.', words:['They','are','playing','with','the','dog'], a:'They are playing with the dog'}
    ]
  },
  b8: {
    words: [
      {en:'call', ru:'звонить, звать', kk:'қоңырау шалу', ex:'Please call me tomorrow.', g:'act'},
      {en:'help', ru:'помогать', kk:'көмектесу', ex:'Can you help us?', g:'act'},
      {en:'know', ru:'знать', kk:'білу', ex:'I know them very well.', g:'act'},
      {en:'love', ru:'любить', kk:'жақсы көру', ex:'My grandparents love us.', g:'act'},
      {en:'visit', ru:'навещать', kk:'қонаққа бару', ex:'I visit my grandmother every week.', g:'act'},
      {en:'invite', ru:'приглашать', kk:'шақыру', ex:'I invite her to my party.', g:'act'},
      {en:'wait', ru:'ждать', kk:'күту', ex:'Wait for me, please.', g:'act'}
    ],
    more: [
      {t:'fix', opts:['I call she every day.','I call her every day.','I call hers every day.'], a:1, why:'После call вместо she ставим her.', whyKk:'call етістігінен кейін she орнына her тұрады.'},
      {t:'fix', opts:['Can you help me?','Can you help I?','Can you help my?'], a:0, why:'После help вместо I ставим me.', whyKk:'help етістігінен кейін I орнына me тұрады.'},
      {t:'fix', opts:['We visit they on Sundays.','We visit their on Sundays.','We visit them on Sundays.'], a:2, why:'После visit вместо they ставим them.', whyKk:'visit етістігінен кейін they орнына them тұрады.'},
      {t:'fix', opts:['My friends invite we to dinner.','My friends invite us to dinner.','My friends invite our to dinner.'], a:1, why:'После invite вместо we ставим us.', whyKk:'invite етістігінен кейін we орнына us тұрады.'},
      {t:'fix', opts:['Wait for him, please.','Wait for he, please.','Wait for his, please.'], a:0, why:'После for тоже ставим him, а не he.', whyKk:'for сөзінен кейін де he емес, him тұрады.'},
      {t:'tr', ru:'Я очень их люблю.', kk:'Мен оларды қатты жақсы көремін.', opts:['I love they very much.','I love them very much.','I love their very much.'], a:1, why:'После love вместо they ставим them.', whyKk:'love етістігінен кейін they орнына them тұрады.'},
      {t:'tr', ru:'Она знает нас.', kk:'Ол бізді біледі.', opts:['She knows we.','She knows our.','She knows us.'], a:2, why:'«Нас» после действия — us.', whyKk:'Әрекеттен кейінгі «бізді» — us.'},
      {t:'tr', ru:'Позвони ему вечером.', kk:'Оған кешке қоңырау шал.', opts:['Call him in the evening.','Call he in the evening.','Call his in the evening.'], a:0, why:'После call «ему» — him.', whyKk:'call етістігінен кейін «оған» — him.'},
      {t:'tr', ru:'Мама помогает мне.', kk:'Анам маған көмектеседі.', opts:['Mom helps I.','Mom helps me.','Mom helps my.'], a:1, why:'После helps «мне» — me.', whyKk:'helps етістігінен кейін «маған» — me.'},
      {t:'tr', ru:'Я приглашаю её на ужин.', kk:'Мен оны кешкі асқа шақырамын.', opts:['I invite she to dinner.','I invite hers to dinner.','I invite her to dinner.'], a:2, why:'После invite вместо she ставим her.', whyKk:'invite етістігінен кейін she орнына her тұрады.'},
      {t:'choice', q:'Our teacher is great. We love ___.', opts:['her','she','hers'], a:0, why:'После love вместо she стоит her.', whyKk:'love етістігінен кейін she орнына her тұрады.'},
      {t:'choice', q:'This is my new bike. Do you like ___?', opts:['them','it','its'], a:1, why:'Велосипед один, это предмет: it.', whyKk:'Велосипед біреу, ол зат: it.'},
      {t:'choice', q:'My cousins are here. Please wait for ___.', opts:['they','their','them'], a:2, why:'Двоюродных несколько, после for ставим them.', whyKk:'Немере бауырлар бірнешеу, for-дан кейін them қоямыз.'},
      {t:'order', ru:'Мы навещаем её в субботу.', kk:'Біз оған сенбіде барамыз.', words:['We','visit','her','on','Saturday'], a:'We visit her on Saturday'},
      {t:'order', ru:'Ты знаешь его?', kk:'Сен оны білесің бе?', words:['Do','you','know','him'], a:'Do you know him'}
    ]
  },
  b9: {
    words: [
      {en:'smaller', ru:'меньше', kk:'кішірек', ex:'The new phone is smaller.', g:'sign'},
      {en:'faster', ru:'быстрее', kk:'жылдамырақ', ex:'My new laptop is faster.', g:'sign'},
      {en:'older', ru:'старше, старее', kk:'үлкенірек, ескірек', ex:'My brother is older than me.', g:'sign'},
      {en:'younger', ru:'младше', kk:'жасырақ, кішірек', ex:'My cousin is younger.', g:'sign'},
      {en:'heavier', ru:'тяжелее', kk:'ауырырақ', ex:'This bag is heavier.', g:'sign'},
      {en:'more interesting', ru:'интереснее', kk:'қызықтырақ', ex:'This game is more interesting.', g:'sign'},
      {en:'worse', ru:'хуже', kk:'нашарырақ', ex:'The weather is worse today.', g:'sign'}
    ],
    more: [
      {t:'fix', opts:['A car is more fast than a bike.','A car is faster than a bike.','A car is faster then a bike.'], a:1, why:'fast короткое, добавляем -er. Второй предмет идёт после than.', whyKk:'fast қысқа, -er жалғаймыз. Екінші зат than-нан кейін тұрады.'},
      {t:'fix', opts:['This film is more interesting than that one.','This film is interestinger than that one.','This film is more interesting that that one.'], a:0, why:'interesting длинное, перед ним more. Сравниваем через than.', whyKk:'interesting ұзын, алдына more қоямыз. Салыстыру than арқылы жасалады.'},
      {t:'fix', opts:['My bag is heavyer than yours.','My bag is more heavy than yours.','My bag is heavier than yours.'], a:2, why:'heavy короткое, y меняется на i: heavier.', whyKk:'heavy қысқа, y i-ге ауысады: heavier.'},
      {t:'fix', opts:['Dana is young than her brother.','Dana is younger than her brother.','Dana is more young than her brother.'], a:1, why:'young короткое, при сравнении добавляем -er.', whyKk:'young қысқа, салыстырғанда -er жалғаймыз.'},
      {t:'fix', opts:['The bus is cheaper than the taxi.','The bus is more cheap than the taxi.','The bus is cheaper that the taxi.'], a:0, why:'cheap короткое: cheaper. Второй предмет вводит than.', whyKk:'cheap қысқа: cheaper. Екінші затты than енгізеді.'},
      {t:'tr', ru:'Моя комната меньше твоей.', kk:'Менің бөлмем сенікінен кішірек.', opts:['My room is smaller than yours.','My room is more small than yours.','My room is small than yours.'], a:0, why:'small короткое, добавляем -er: smaller.', whyKk:'small қысқа, -er жалғаймыз: smaller.'},
      {t:'tr', ru:'Мой папа старше мамы.', kk:'Әкем анамнан үлкен.', opts:['My father is more old than my mother.','My father is older my mother.','My father is older than my mother.'], a:2, why:'old короткое: older. И без than сравнение не работает.', whyKk:'old қысқа: older. than болмаса, салыстыру шықпайды.'},
      {t:'tr', ru:'Эта книга интереснее.', kk:'Бұл кітап қызықтырақ.', opts:['This book is interestinger.','This book is more interesting.','This book is the most interesting.'], a:1, why:'interesting длинное, поэтому more. the most — это уже «самый».', whyKk:'interesting ұзын, сондықтан more. the most — «ең» деген мағына.'},
      {t:'tr', ru:'Поезд быстрее автобуса.', kk:'Пойыз автобустан жылдамырақ.', opts:['A train is more fast than a bus.','A train is faster than a bus.','A train is fast than a bus.'], a:1, why:'fast короткое: faster than.', whyKk:'fast қысқа: faster than.'},
      {t:'tr', ru:'Его английский хуже моего.', kk:'Оның ағылшыны менікінен нашарырақ.', opts:['His English is badder than mine.','His English is more bad than mine.','His English is worse than mine.'], a:2, why:'У bad своя форма: worse.', whyKk:'bad сөзінің өз түрі бар: worse.'},
      {t:'choice', q:'Ali is ten. Dana is twelve. Ali is ___ than Dana.', opts:['younger','older','more young'], a:0, why:'Али десять, он младше: younger.', whyKk:'Әли он жаста, ол кішірек: younger.'},
      {t:'choice', q:'The red line is ___ than the blue line.', opts:['long','longer','more long'], a:1, why:'long короткое, добавляем -er.', whyKk:'long қысқа, -er жалғаймыз.'},
      {t:'choice', q:'A plane is faster ___ a train.', opts:['that','then','than'], a:2, why:'Второй предмет идёт после than.', whyKk:'Екінші зат than-нан кейін тұрады.'},
      {t:'order', ru:'Математика интереснее, чем история.', kk:'Математика тарихтан қызықтырақ.', words:['Maths','is','more','interesting','than','history'], a:'Maths is more interesting than history'},
      {t:'order', ru:'Моя сестра младше меня.', kk:'Менің сіңлім менен кіші.', words:['My','sister','is','younger','than','me'], a:'My sister is younger than me'}
    ]
  },
  b10: {
    words: [
      {en:'biggest', ru:'самый большой', kk:'ең үлкен', ex:'Our kitchen is the biggest room.', g:'sign'},
      {en:'smallest', ru:'самый маленький', kk:'ең кішкентай', ex:'My room is the smallest.', g:'sign'},
      {en:'oldest', ru:'самый старый, самый старший', kk:'ең ескі, ең үлкен', ex:'This is the oldest tree in the park.', g:'sign'},
      {en:'youngest', ru:'самый младший', kk:'ең кіші', ex:'Ali is the youngest in the class.', g:'sign'},
      {en:'fastest', ru:'самый быстрый', kk:'ең жылдам', ex:'Who is the fastest in your class?', g:'sign'},
      {en:'worst', ru:'самый плохой', kk:'ең нашар', ex:'This is the worst film.', g:'sign'},
      {en:'most beautiful', ru:'самый красивый', kk:'ең әдемі', ex:'This is the most beautiful park.', g:'sign'}
    ],
    more: [
      {t:'fix', opts:['This is the biggest room in the house.','This is biggest room in the house.','This is the most big room in the house.'], a:0, why:'big короткое: the biggest. И перед ним обязательно the.', whyKk:'big қысқа: the biggest. Алдында міндетті түрде the тұрады.'},
      {t:'fix', opts:['Dana is the most young in our class.','Dana is the youngest in our class.','Dana is the young in our class.'], a:1, why:'young короткое, для «самый» добавляем -est.', whyKk:'young қысқа, «ең» деу үшін -est жалғаймыз.'},
      {t:'fix', opts:['Aigerim has the beautifulest dress.','Aigerim has most beautiful dress.','Aigerim has the most beautiful dress.'], a:2, why:'beautiful длинное, поэтому the most, и the не пропускаем.', whyKk:'beautiful ұзын, сондықтан the most, the түсіп қалмайды.'},
      {t:'fix', opts:['This is the worst film of the year.','This is the baddest film of the year.','This is the most bad film of the year.'], a:0, why:'У bad своя форма: the worst.', whyKk:'bad сөзінің өз түрі бар: the worst.'},
      {t:'fix', opts:['This is the most old house on our street.','This is the oldest house on our street.','This is oldest house on our street.'], a:1, why:'old короткое: the oldest, и the не пропускаем.', whyKk:'old қысқа: the oldest, the түсіп қалмайды.'},
      {t:'tr', ru:'Это самый маленький телефон в магазине.', kk:'Бұл дүкендегі ең кішкентай телефон.', opts:['This is the smaller phone in the shop.','This is the smallest phone in the shop.','This is the most small phone in the shop.'], a:1, why:'Выделяем один из всех: small короткое, берёт -est.', whyKk:'Бәрінің ішінен біреуін бөлеміз: small қысқа, -est алады.'},
      {t:'tr', ru:'Это самая быстрая машина.', kk:'Бұл ең жылдам көлік.', opts:['This is the most fast car.','This is the faster car.','This is the fastest car.'], a:2, why:'«Самая» — the и -est: the fastest.', whyKk:'«Ең» — the және -est: the fastest.'},
      {t:'tr', ru:'Мой папа самый высокий в семье.', kk:'Әкем отбасымыздағы ең ұзын бойлы.', opts:['My dad is the tallest in our family.','My dad is the more tall in our family.','My dad is the most tall in our family.'], a:0, why:'tall короткое: the tallest.', whyKk:'tall қысқа: the tallest.'},
      {t:'tr', ru:'Кто самый младший в твоей семье?', kk:'Отбасыңда кім ең кішісі?', opts:['Who is the young in your family?','Who is the most young in your family?','Who is the youngest in your family?'], a:2, why:'young короткое: the youngest.', whyKk:'young қысқа: the youngest.'},
      {t:'tr', ru:'Это самый большой город в стране.', kk:'Бұл елдегі ең үлкен қала.', opts:['This is the most big city in the country.','This is the biggest city in the country.','This is biggest city in the country.'], a:1, why:'big короткое: the biggest, и the перед ним нужен.', whyKk:'big қысқа: the biggest, алдында the керек.'},
      {t:'choice', q:'Who is the ___ in your class?', opts:['fastest','faster','fast'], a:0, why:'Выделяем одного из всего класса: -est.', whyKk:'Бүкіл сыныптан біреуін бөлеміз: -est.'},
      {t:'choice', q:'It is the ___ beautiful flower in the garden.', opts:['more','most','very'], a:1, why:'beautiful длинное, после the ставим most.', whyKk:'beautiful ұзын, the-дан кейін most қоямыз.'},
      {t:'choice', q:'This is the ___ hotel in the city. Nobody likes it.', opts:['best','better','worst'], a:2, why:'Его никто не любит, значит, он самый плохой: worst.', whyKk:'Оны ешкім ұнатпайды, демек ол ең нашар: worst.'},
      {t:'order', ru:'Мой дедушка самый старший в семье.', kk:'Атам отбасымыздағы ең үлкен адам.', words:['My','grandfather','is','the','oldest','in','the','family'], a:'My grandfather is the oldest in the family'},
      {t:'order', ru:'Это самая красивая улица в городе.', kk:'Бұл қаладағы ең әдемі көше.', words:['This','is','the','most','beautiful','street','in','the','city'], a:'This is the most beautiful street in the city'}
    ]
  },
  b11: {
    words: [
      {en:'house', ru:'дом', kk:'үй', ex:'Our house is small.', g:'thing'},
      {en:'bed', ru:'кровать', kk:'кереует', ex:'I sleep in a big bed.', g:'thing'},
      {en:'table', ru:'стол', kk:'үстел', ex:'There is a table in the kitchen.', g:'thing'},
      {en:'fridge', ru:'холодильник', kk:'тоңазытқыш', ex:'Our fridge is white.', g:'thing'},
      {en:'mirror', ru:'зеркало', kk:'айна', ex:'The mirror is on the wall.', g:'thing'},
      {en:'lamp', ru:'лампа', kk:'шам', ex:'There is a lamp on my desk.', g:'thing'},
      {en:'bright', ru:'светлый', kk:'жарық', ex:'The living room is bright.', g:'sign'}
    ],
    more: [
      {t:'fix', opts:['There is two beds in the room.','There are two beds in the room.','There are two bed in the room.'], a:1, why:'Кроватей две: there are и beds с -s.', whyKk:'Кереует екеу: there are және beds соңында -s.'},
      {t:'fix', opts:['There is a lamp on the table.','There are a lamp on the table.','Is a lamp on the table.'], a:0, why:'Лампа одна: there is. Без there предложение не начинается.', whyKk:'Шам біреу: there is. there болмаса, сөйлем басталмайды.'},
      {t:'fix', opts:['My bedroom small but bright.','There is my bedroom small but bright.','My bedroom is small but bright.'], a:2, why:'Какая комната, говорим прямо: My bedroom is small. There is тут не нужен.', whyKk:'Бөлменің қандай екенін тура айтамыз: My bedroom is small. Мұнда there is керек емес.'},
      {t:'fix', opts:['There are many plates in the kitchen.','There is many plates in the kitchen.','There are many plate in the kitchen.'], a:0, why:'Тарелок много: there are и plates с -s.', whyKk:'Тәрелке көп: there are және plates соңында -s.'},
      {t:'fix', opts:['There are milk in the fridge.','There is milk in the fridge.','There is milks in the fridge.'], a:1, why:'Молоко не считают, с ним there is и без -s.', whyKk:'Сүт саналмайды, онымен there is тұрады, -s жалғанбайды.'},
      {t:'tr', ru:'В гостиной есть лампа.', kk:'Қонақ бөлмеде шам бар.', opts:['There are lamps in the living room.','There is a lamp in the living room.','There are a lamp in the living room.'], a:1, why:'Лампа одна: there is a lamp.', whyKk:'Шам біреу: there is a lamp.'},
      {t:'tr', ru:'Наш дом большой и светлый.', kk:'Біздің үйіміз үлкен әрі жарық.', opts:['There is our house big and bright.','Our house big and bright.','Our house is big and bright.'], a:2, why:'Какой дом, говорим прямо, и без is нельзя: Our house is big.', whyKk:'Үйдің қандай екенін тура айтамыз, is міндетті: Our house is big.'},
      {t:'tr', ru:'В ванной две лампы.', kk:'Жуынатын бөлмеде екі шам бар.', opts:['There are two lamps in the bathroom.','There is two lamps in the bathroom.','There are two lamp in the bathroom.'], a:0, why:'Ламп две: there are и lamps с -s.', whyKk:'Шам екеу: there are және lamps соңында -s.'},
      {t:'tr', ru:'В саду есть стол.', kk:'Бақта үстел бар.', opts:['There are a table in the garden.','There is a table in the garden.','In the garden is table.'], a:1, why:'Стол один: there is a table.', whyKk:'Үстел біреу: there is a table.'},
      {t:'tr', ru:'Гостиная тихая и удобная.', kk:'Қонақ бөлме тыныш әрі жайлы.', opts:['There is the living room quiet and comfortable.','The living room quiet and comfortable.','The living room is quiet and comfortable.'], a:2, why:'Какая комната, говорим прямо, с is: The living room is quiet.', whyKk:'Бөлменің қандай екенін is арқылы тура айтамыз: The living room is quiet.'},
      {t:'choice', q:'There ___ two beds in my bedroom.', opts:['is','are','am'], a:1, why:'Кроватей две, поэтому are.', whyKk:'Кереует екеу, сондықтан are.'},
      {t:'choice', q:'Our living room is very ___.', opts:['bright','fridge','lamps'], a:0, why:'После very нужно слово «какой»: bright.', whyKk:'very-ден кейін «қандай» деген сөз керек: bright.'},
      {t:'choice', q:'There ___ some juice in the fridge.', opts:['are','am','is'], a:2, why:'Сок не считают, с ним is.', whyKk:'Шырын саналмайды, онымен is тұрады.'},
      {t:'order', ru:'В моей спальне большая кровать.', kk:'Менің жатын бөлмемде үлкен кереует бар.', words:['There','is','a','big','bed','in','my','bedroom'], a:'There is a big bed in my bedroom'},
      {t:'order', ru:'Наша кухня маленькая, но светлая.', kk:'Біздің ас үйіміз кішкентай, бірақ жарық.', words:['Our','kitchen','is','small','but','bright'], a:'Our kitchen is small but bright'}
    ]
  },
  b12: {
    words: [
      {en:'how often', ru:'как часто', kk:'қаншалықты жиі', ex:'How often do you swim?', g:'word'},
      {en:'summer', ru:'лето', kk:'жаз', ex:'It is hot in summer.', g:'time'},
      {en:'sunny', ru:'солнечный', kk:'күн ашық, шуақты', ex:'Is it sunny today?', g:'sign'},
      {en:'travel', ru:'путешествовать', kk:'саяхаттау', ex:'We travel in summer.', g:'act'},
      {en:'mountain', ru:'гора', kk:'тау', ex:'The mountains are beautiful in summer.', g:'thing'},
      {en:'lake', ru:'озеро', kk:'көл', ex:'Where is the lake?', g:'thing'},
      {en:'hotel', ru:'гостиница', kk:'қонақүй', ex:'What is the name of the hotel?', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['Where your grandparents live?','Where do your grandparents live?','Where live your grandparents?'], a:1, why:'После where идёт do, потом кто и действие.', whyKk:'where-ден кейін do тұрады, содан соң кім және әрекет.'},
      {t:'fix', opts:['When do you go to the lake?','When you go to the lake?','You go when to the lake?'], a:0, why:'Вопросительное слово в начале, сразу за ним do.', whyKk:'Сұрау сөзі басында, одан кейін бірден do тұрады.'},
      {t:'fix', opts:['Why you like the mountains?','Why do like you the mountains?','Why do you like the mountains?'], a:2, why:'Порядок: why, do, you, действие.', whyKk:'Реті: why, do, you, әрекет.'},
      {t:'fix', opts:['How often do you travel?','How often you travel?','How often travel you?'], a:0, why:'После how often нужен do, потом you и действие.', whyKk:'how often-нан кейін do керек, содан соң you және әрекет.'},
      {t:'fix', opts:['How long you will stay at the hotel?','How long will you stay at the hotel?','How long will stay you at the hotel?'], a:1, why:'В вопросе will стоит перед you.', whyKk:'Сұрақта will you-дың алдында тұрады.'},
      {t:'tr', ru:'Где наша гостиница?', kk:'Біздің қонақүйіміз қайда?', opts:['Where is our hotel?','Where our hotel is?','When is our hotel?'], a:0, why:'Спрашиваем про место: where, и is сразу за ним.', whyKk:'Орынды сұраймыз: where, одан кейін бірден is.'},
      {t:'tr', ru:'Когда мы едем в горы?', kk:'Тауға қашан барамыз?', opts:['Where are we going to the mountains?','When we are going to the mountains?','When are we going to the mountains?'], a:2, why:'Спрашиваем про время: when. За ним сразу are.', whyKk:'Уақытты сұраймыз: when. Одан кейін бірден are.'},
      {t:'tr', ru:'С кем ты путешествуешь?', kk:'Сен кіммен саяхаттайсың?', opts:['Who do you travel with?','Who you travel with?','What do you travel with?'], a:0, why:'Спрашиваем про человека: who, за ним do.', whyKk:'Адамды сұраймыз: who, одан кейін do.'},
      {t:'tr', ru:'Почему озеро такое холодное?', kk:'Көл неге сонша суық?', opts:['Why the lake is so cold?','Why is the lake so cold?','Where is the lake so cold?'], a:1, why:'Спрашиваем причину: why, за ним сразу is.', whyKk:'Себебін сұраймыз: why, одан кейін бірден is.'},
      {t:'tr', ru:'Как часто вы ездите на озеро?', kk:'Сендер көлге қаншалықты жиі барасыңдар?', opts:['How long do you go to the lake?','How often you go to the lake?','How often do you go to the lake?'], a:2, why:'«Как часто» — how often, и за ним do.', whyKk:'«Қаншалықты жиі» — how often, одан кейін do.'},
      {t:'choice', q:'___ is the hotel? Near the lake.', opts:['Where','When','Who'], a:0, why:'Ответ называет место: where.', whyKk:'Жауап орынды айтып тұр: where.'},
      {t:'choice', q:'When ___ we go to the mountains?', opts:['are','will','is'], a:1, why:'Перед we go нужен will: when will we go.', whyKk:'we go алдында will керек: when will we go.'},
      {t:'choice', q:'___ is it sunny here? In July and August.', opts:['Where','Why','When'], a:2, why:'Ответ называет время: when.', whyKk:'Жауап уақытты айтып тұр: when.'},
      {t:'order', ru:'Куда ты ездишь летом?', kk:'Жазда қайда барасың?', words:['Where','do','you','go','in','summer'], a:'Where do you go in summer'},
      {t:'order', ru:'Какая погода в горах?', kk:'Тауда ауа райы қандай?', words:['What','is','the','weather','like','in','the','mountains'], a:'What is the weather like in the mountains'}
    ]
  },
  b13: {
    words: [
      {en:'family', ru:'семья', kk:'отбасы', ex:'This is my family.', g:'thing'},
      {en:'grandmother', ru:'бабушка', kk:'әже', ex:'My grandmother bakes bread.', g:'thing'},
      {en:'grandfather', ru:'дедушка', kk:'ата', ex:'My grandfather has a big garden.', g:'thing'},
      {en:'parents', ru:'родители', kk:'ата-ана', ex:'My parents work at a school.', g:'thing'},
      {en:'son', ru:'сын', kk:'ұл', ex:'Their son is five.', g:'thing'},
      {en:'daughter', ru:'дочь', kk:'қыз', ex:'This is my aunt’s daughter.', g:'thing'},
      {en:'neighbour', ru:'сосед', kk:'көрші', ex:'Our neighbour is very kind.', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['These is my best friends.','These are my best friends.','This are my best friends.'], a:1, why:'Друзей несколько: these are.', whyKk:'Дос бірнешеу: these are.'},
      {t:'fix', opts:['This is my grandfather.','These is my grandfather.','This are my grandfather.'], a:0, why:'Дедушка один: this is.', whyKk:'Ата біреу: this is.'},
      {t:'fix', opts:['This are my neighbours.','These is my neighbours.','These are my neighbours.'], a:2, why:'Соседей несколько: these are.', whyKk:'Көрші бірнешеу: these are.'},
      {t:'fix', opts:['This is my uncle’s son.','These are my uncle’s son.','This are my uncle’s son.'], a:0, why:'Сын один: this is.', whyKk:'Ұл біреу: this is.'},
      {t:'fix', opts:['This is my daughters.','These are my daughters.','These is my daughters.'], a:1, why:'Дочерей несколько: these are.', whyKk:'Қыз бірнешеу: these are.'},
      {t:'tr', ru:'Это мой сосед.', kk:'Бұл — менің көршім.', opts:['These are my neighbour.','This are my neighbour.','This is my neighbour.'], a:2, why:'Сосед один: this is.', whyKk:'Көрші біреу: this is.'},
      {t:'tr', ru:'Это мои родители.', kk:'Бұл — менің ата-анам.', opts:['These are my parents.','This is my parents.','These is my parents.'], a:0, why:'Родителей двое: these are.', whyKk:'Ата-ана екеу: these are.'},
      {t:'tr', ru:'Это моя бабушка.', kk:'Бұл — менің әжем.', opts:['This are my grandmother.','This is my grandmother.','These are my grandmother.'], a:1, why:'Бабушка одна: this is.', whyKk:'Әже біреу: this is.'},
      {t:'tr', ru:'Это его сыновья.', kk:'Бұл — оның ұлдары.', opts:['This is his sons.','These is his sons.','These are his sons.'], a:2, why:'Сыновей несколько: these are.', whyKk:'Ұлдар бірнешеу: these are.'},
      {t:'tr', ru:'Это моя дочь.', kk:'Бұл — менің қызым.', opts:['This is my daughter.','These are my daughter.','This are my daughter.'], a:0, why:'Дочь одна: this is.', whyKk:'Қыз біреу: this is.'},
      {t:'choice', q:'___ are my grandmother and grandfather.', opts:['This','These','It'], a:1, why:'Людей двое, поэтому these.', whyKk:'Адам екеу, сондықтан these.'},
      {t:'choice', q:'This ___ my family.', opts:['is','are','am'], a:0, why:'После this ставим is.', whyKk:'this-тен кейін is тұрады.'},
      {t:'choice', q:'My father and mother are my ___.', opts:['cousins','grandparents','parents'], a:2, why:'Папа и мама вместе — parents.', whyKk:'Әке мен ана бірге — parents.'},
      {t:'order', ru:'Это мои родители, они учителя.', kk:'Бұл — менің ата-анам, олар мұғалім.', words:['These','are','my','parents','and','they','are','teachers'], a:'These are my parents and they are teachers'},
      {t:'order', ru:'Это мой дедушка, ему семьдесят лет.', kk:'Бұл — менің атам, ол жетпіс жаста.', words:['This','is','my','grandfather','and','he','is','seventy'], a:'This is my grandfather and he is seventy'}
    ]
  },
  b14: {
    words: [
      {en:'orange', ru:'апельсин', kk:'апельсин', ex:'I eat an orange every day.', g:'thing'},
      {en:'potato', ru:'картофель', kk:'картоп', ex:'We need five potatoes.', g:'thing'},
      {en:'meat', ru:'мясо', kk:'ет', ex:'I don’t eat much meat.', g:'thing'},
      {en:'butter', ru:'сливочное масло', kk:'сары май', ex:'There is some butter in the fridge.', g:'thing'},
      {en:'lesson', ru:'урок', kk:'сабақ', ex:'Our English lesson is at nine.', g:'thing'},
      {en:'shop', ru:'магазин', kk:'дүкен', ex:'The shop is near my house.', g:'thing'},
      {en:'kilo', ru:'килограмм', kk:'килограмм', ex:'I need two kilos of apples.', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['How much eggs do you want?','How many eggs do you want?','How many egg do you want?'], a:1, why:'Яйца считают по штукам: how many и eggs с -s.', whyKk:'Жұмыртқа даналап саналады: how many және eggs соңында -s.'},
      {t:'fix', opts:['How much bread do we need?','How many bread do we need?','How many breads do we need?'], a:0, why:'Хлеб по штукам не считают: how much.', whyKk:'Нан даналап саналмайды: how much.'},
      {t:'fix', opts:['How many lesson do you have today?','How much lessons do you have today?','How many lessons do you have today?'], a:2, why:'Уроки можно пересчитать: how many и lessons с -s.', whyKk:'Сабақты санап шығуға болады: how many және lessons соңында -s.'},
      {t:'fix', opts:['How much cheese is in the fridge?','How many cheese is in the fridge?','How much cheeses are in the fridge?'], a:0, why:'Сыр не считают: how much, и с ним is.', whyKk:'Ірімшік саналмайды: how much, онымен is тұрады.'},
      {t:'fix', opts:['How much potatoes do we need?','How many potatoes do we need?','How many potato do we need?'], a:1, why:'Картошку считаем штуками: how many и potatoes.', whyKk:'Картопты даналап санаймыз: how many және potatoes.'},
      {t:'tr', ru:'Сколько магазинов на твоей улице?', kk:'Сенің көшеңде неше дүкен бар?', opts:['How much shops are on your street?','How many shop are on your street?','How many shops are on your street?'], a:2, why:'Магазины считают: how many и shops с -s.', whyKk:'Дүкен саналады: how many және shops соңында -s.'},
      {t:'tr', ru:'Сколько масла в холодильнике?', kk:'Тоңазытқышта қанша сары май бар?', opts:['How much butter is in the fridge?','How many butter is in the fridge?','How much butter are in the fridge?'], a:0, why:'Масло не считают: how much, и с ним is.', whyKk:'Сары май саналмайды: how much, онымен is тұрады.'},
      {t:'tr', ru:'Сколько апельсинов в сумке?', kk:'Сөмкеде неше апельсин бар?', opts:['How much oranges are in the bag?','How many oranges are in the bag?','How many oranges is in the bag?'], a:1, why:'Апельсины считают: how many, и их несколько — are.', whyKk:'Апельсин саналады: how many, бірнешеу болғандықтан are.'},
      {t:'tr', ru:'Сколько мяса тебе нужно?', kk:'Саған қанша ет керек?', opts:['How many meat do you need?','How many meats do you need?','How much meat do you need?'], a:2, why:'Мясо не считают по штукам: how much.', whyKk:'Ет даналап саналмайды: how much.'},
      {t:'tr', ru:'Сколько килограммов картошки нам купить?', kk:'Бізге неше килограмм картоп алу керек?', opts:['How many kilos of potatoes should we buy?','How much kilos of potatoes should we buy?','How many kilo of potatoes should we buy?'], a:0, why:'Килограммы считают: how many и kilos с -s.', whyKk:'Килограмм саналады: how many және kilos соңында -s.'},
      {t:'choice', q:'How ___ juice is in the bottle?', opts:['many','much','long'], a:1, why:'Сок не считают по штукам: how much.', whyKk:'Шырын даналап саналмайды: how much.'},
      {t:'choice', q:'How many ___ do you eat a day?', opts:['oranges','butter','meat'], a:0, why:'После how many идёт то, что считают: oranges.', whyKk:'how many-ден кейін саналатын зат тұрады: oranges.'},
      {t:'choice', q:'I need two ___ of potatoes.', opts:['kilo','meat','kilos'], a:2, why:'Килограммов два, поэтому kilos с -s.', whyKk:'Килограмм екеу, сондықтан kilos, соңында -s.'},
      {t:'order', ru:'Сколько у нас сегодня уроков?', kk:'Бүгін бізде неше сабақ бар?', words:['How','many','lessons','do','we','have','today'], a:'How many lessons do we have today'},
      {t:'order', ru:'Сколько масла нам нужно?', kk:'Бізге қанша сары май керек?', words:['How','much','butter','do','we','need'], a:'How much butter do we need'}
    ]
  }
});

window.MORE = window.MORE || {};
Object.assign(window.MORE, {
  e1: {
    words: [
      {en:"tired", ru:"усталый", kk:"шаршаған", ex:"I am tired after school.", g:"sign"},
      {en:"happy", ru:"счастливый, радостный", kk:"бақытты, қуанышты", ex:"We are happy today.", g:"sign"},
      {en:"busy", ru:"занятой", kk:"бос емес", ex:"My dad is busy now.", g:"sign"},
      {en:"angry", ru:"сердитый", kk:"ашулы", ex:"Is your teacher angry?", g:"sign"},
      {en:"student", ru:"ученик, студент", kk:"оқушы, студент", ex:"They are students.", g:"thing"},
      {en:"teacher", ru:"учитель", kk:"мұғалім", ex:"She is not a teacher.", g:"thing"},
      {en:"at home", ru:"дома", kk:"үйде", ex:"Are you at home?", g:"word"}
    ],
    more: [
      {t:"fix", opts:["She are tired today.", "She is tired today.", "She am tired today."], a:1, why:"С she всегда is. are идёт с we, you, they, а am — только с I.", whyKk:"she-мен әрқашан is келеді. are — we, you, they-мен, ал am тек I-мен."},
      {t:"fix", opts:["We is students.", "We students.", "We are students."], a:2, why:"По-русски «мы студенты» без глагола, а по-английски нужен are: We are students.", whyKk:"Қазақша «біз студентпіз» дейміз, ал ағылшынша are керек: We are students."},
      {t:"fix", opts:["I am not busy now.", "I not busy now.", "I is not busy now."], a:0, why:"not ставим после am, а сам am не выбрасываем: I am not busy.", whyKk:"not am-нан кейін тұрады, ал am-ның өзі түсіп қалмайды: I am not busy."},
      {t:"fix", opts:["Are your teacher angry?", "Your teacher angry?", "Is your teacher angry?"], a:2, why:"your teacher — это один человек, he или she, поэтому is. В вопросе is встаёт первым.", whyKk:"your teacher — бір адам, he не she, сондықтан is. Сұрақта is бірінші тұрады."},
      {t:"fix", opts:["They is not at home.", "They are not at home.", "They not are at home."], a:1, why:"С they нужен are, а not идёт сразу после него: they are not.", whyKk:"they-мен are келеді, ал not одан кейін тұрады: they are not."},
      {t:"tr", ru:"Мой брат дома.", kk:"Ағам үйде.", opts:["My brother is at home.", "My brother at home.", "My brother are at home."], a:0, why:"По-русски глагола нет, а по-английски нужен is: брат — это he.", whyKk:"Қазақшада етістік жоқ, ал ағылшынша is керек: ағам — he."},
      {t:"tr", ru:"Ты счастлив?", kk:"Сен бақыттысың ба?", opts:["Is you happy?", "You happy?", "Are you happy?"], a:2, why:"С you всегда are, и в вопросе are встаёт перед you.", whyKk:"you-мен әрқашан are келеді, сұрақта are you-дың алдына шығады."},
      {t:"tr", ru:"Мне 10 лет.", kk:"Мен 10 жастамын.", opts:["I have 10 years.", "I am 10 years old.", "I is 10 years old."], a:1, why:"Возраст говорим через am: I am 10 years old. have для возраста не берут.", whyKk:"Жасты am арқылы айтамыз: I am 10 years old. Жас туралы have қолданылмайды."},
      {t:"tr", ru:"Они не мои одноклассники.", kk:"Олар менің сыныптастарым емес.", opts:["They are not my classmates.", "They not my classmates.", "They is not my classmates."], a:0, why:"С they нужен are, а not ставим после него: they are not.", whyKk:"they-мен are келеді, not одан кейін тұрады: they are not."},
      {t:"tr", ru:"Учительница сейчас занята.", kk:"Мұғалім қазір бос емес.", opts:["The teacher are busy now.", "The teacher busy now.", "The teacher is busy now."], a:2, why:"Учительница одна, это she, значит is. Без is предложение не работает.", whyKk:"Мұғалім біреу, ол — she, демек is. is-сіз сөйлем құралмайды."},
      {t:"choice", q:"The students ___ tired after the test.", opts:["is", "are", "am"], a:1, why:"Студентов несколько, это they, поэтому are.", whyKk:"Студенттер бірнешеу, олар — they, сондықтан are."},
      {t:"choice", q:"___ I late for the lesson?", opts:["Am", "Is", "Are"], a:0, why:"В вопросе про себя первым идёт Am: Am I late?", whyKk:"Өзің туралы сұрақта алдымен Am тұрады: Am I late?"},
      {t:"choice", q:"— Is Arman at home? — No, he ___.", opts:["aren’t", "not", "isn’t"], a:2, why:"Arman — это he, с he отрицание isn’t. Одно not без is не ставят.", whyKk:"Arman — he, ал he-мен болымсыз түрі isn’t. is-сіз жалғыз not қойылмайды."},
      {t:"order", ru:"Мой папа не учитель.", kk:"Әкем мұғалім емес.", words:["My", "dad", "is", "not", "a", "teacher"], a:"My dad is not a teacher"},
      {t:"order", ru:"Твои друзья дома?", kk:"Достарың үйде ме?", words:["Are", "your", "friends", "at", "home"], a:"Are your friends at home"}
    ]
  },
  e2: {
    words: [
      {en:"parents", ru:"родители", kk:"ата-ана", ex:"Their parents are doctors.", g:"thing"},
      {en:"aunt", ru:"тётя", kk:"апай, тәте", ex:"My aunt is a teacher.", g:"thing"},
      {en:"cousin", ru:"двоюродный брат, двоюродная сестра", kk:"немере бауыр, бөле", ex:"Her cousin is funny.", g:"thing"},
      {en:"hair", ru:"волосы", kk:"шаш", ex:"His hair is black.", g:"thing"},
      {en:"name", ru:"имя", kk:"есім, ат", ex:"What is your name?", g:"thing"},
      {en:"clever", ru:"умный", kk:"ақылды", ex:"Our teacher is clever.", g:"sign"},
      {en:"pet", ru:"домашнее животное", kk:"үй жануары", ex:"Their pet is a small dog.", g:"thing"}
    ],
    more: [
      {t:"fix", opts:["This is aunt my.", "This is me aunt.", "This is my aunt."], a:2, why:"«Мой» стоит перед предметом: my aunt. me значит «меня, мне», перед предметом его не ставят.", whyKk:"«Менің» сөзі заттың алдында тұрады: my aunt. me — «мені, маған», ол заттың алдында тұрмайды."},
      {t:"fix", opts:["Their parents are kind.", "They parents are kind.", "Them parents are kind."], a:0, why:"Чьи родители — их, а перед предметом это their. they и them так не ставят.", whyKk:"Ата-ана олардікі, заттың алдында their тұрады. they мен them бұлай қойылмайды."},
      {t:"fix", opts:["The dog is eating it’s food.", "The dog is eating its food.", "The dog is eating it food."], a:1, why:"Еда собаки, про животное говорим its. it’s с апострофом значит it is.", whyKk:"Тамақ иттікі, жануар туралы its дейміз. Апострофы бар it’s — бұл it is."},
      {t:"fix", opts:["What is your name?", "What is you name?", "What is yours name?"], a:0, why:"Перед name нужен your. you — просто «ты», а yours ставят без предмета.", whyKk:"name сөзінің алдында your керек. you — жай ғана «сен», ал yours заттың алдында тұрмайды."},
      {t:"fix", opts:["Is this us classroom?", "Is this we classroom?", "Is this our classroom?"], a:2, why:"«Наш» перед предметом — это our. us и we перед предметом не ставят.", whyKk:"Заттың алдында «біздің» — our. us пен we заттың алдында тұрмайды."},
      {t:"tr", ru:"Его сестра очень умная.", kk:"Оның әпкесі өте ақылды.", opts:["He sister is very clever.", "His sister is very clever.", "Him sister is very clever."], a:1, why:"Сестра мальчика, и перед предметом ставим his. he и him так не ставят.", whyKk:"Әпке ұл баланікі, заттың алдына his қоямыз. he мен him бұлай тұрмайды."},
      {t:"tr", ru:"Как зовут вашу тётю?", kk:"Апайыңыздың аты кім?", opts:["What is your aunt’s name?", "What is you aunt’s name?", "What is yours aunt’s name?"], a:0, why:"Перед aunt нужен your. yours ставят, только когда предмета после нет.", whyKk:"aunt сөзінің алдында your керек. yours одан кейін зат жоқ кезде ғана қойылады."},
      {t:"tr", ru:"Их собака большая.", kk:"Олардың иті үлкен.", opts:["They dog is big.", "Theirs dog is big.", "Their dog is big."], a:2, why:"Перед предметом «их» — это their. theirs ставят без предмета.", whyKk:"Заттың алдында «олардың» — their. theirs затсыз айтылады."},
      {t:"tr", ru:"Мои родители — врачи.", kk:"Менің ата-анам — дәрігер.", opts:["Me parents are doctors.", "My parents are doctors.", "Mine parents are doctors."], a:1, why:"Перед предметом «мой» — это my. mine ставят без предмета, а me значит «меня».", whyKk:"Заттың алдында «менің» — my. mine затсыз айтылады, ал me — «мені»."},
      {t:"tr", ru:"Это наш питомец.", kk:"Бұл — біздің үй жануарымыз.", opts:["This is our pet.", "This is us pet.", "This is ours pet."], a:0, why:"Перед pet ставим our. ours говорят, когда предмета после нет.", whyKk:"pet сөзінің алдына our қоямыз. ours одан кейін зат болмағанда айтылады."},
      {t:"choice", q:"Aunt Saule has a son. ___ son is my cousin.", opts:["His", "She", "Her"], a:2, why:"Сын тёти Сауле, а она женщина: her.", whyKk:"Ұл Сәуле апайдікі, ол әйел: her."},
      {t:"choice", q:"Arman, is this ___ bag?", opts:["you", "your", "yours"], a:1, why:"Говоришь с Арманом, а перед bag ставим your.", whyKk:"Арманмен сөйлесіп тұрсың, bag сөзінің алдына your қоямыз."},
      {t:"choice", q:"My brother and I love ___ grandparents.", opts:["our", "us", "we"], a:0, why:"Я и брат — это мы, а перед предметом «наш» — our.", whyKk:"Мен және ағам — біз, заттың алдында «біздің» — our."},
      {t:"order", ru:"Её волосы очень длинные.", kk:"Оның шашы өте ұзын.", words:["Her", "hair", "is", "very", "long"], a:"Her hair is very long"},
      {t:"order", ru:"Это их питомец?", kk:"Бұл олардың үй жануары ма?", words:["Is", "this", "their", "pet"], a:"Is this their pet"}
    ]
  },
  e3: {
    words: [
      {en:"ours", ru:"наш (без вещи после)", kk:"біздікі", ex:"This classroom is ours.", g:"word"},
      {en:"whose", ru:"чей", kk:"кімдікі, кімнің", ex:"Whose umbrella is this?", g:"word"},
      {en:"umbrella", ru:"зонт", kk:"қолшатыр", ex:"The umbrella is mine.", g:"thing"},
      {en:"key", ru:"ключ", kk:"кілт", ex:"Is this key yours?", g:"thing"},
      {en:"glove", ru:"перчатка", kk:"қолғап", ex:"These gloves are hers.", g:"thing"},
      {en:"ruler", ru:"линейка", kk:"сызғыш", ex:"The ruler is not mine.", g:"thing"},
      {en:"bottle", ru:"бутылка", kk:"бөтелке", ex:"That water bottle is his.", g:"thing"}
    ],
    more: [
      {t:"fix", opts:["The umbrella is mine.", "The umbrella is my.", "The umbrella is me."], a:0, why:"После is вещь уже не называют, поэтому mine. my ставят только перед вещью.", whyKk:"is-тен кейін зат аталмайды, сондықтан mine. my тек заттың алдында тұрады."},
      {t:"fix", opts:["These gloves are her.", "These gloves are hers.", "These gloves are she."], a:1, why:"После are вещи нет, значит hers. her ставят перед вещью: her gloves.", whyKk:"are-дан кейін зат жоқ, демек hers. her заттың алдында келеді: her gloves."},
      {t:"fix", opts:["Is this key your?", "Is this key you?", "Is this key yours?"], a:2, why:"Ключ уже назван, после него вещи нет: yours.", whyKk:"Кілт аталып қойды, одан кейін зат жоқ: yours."},
      {t:"fix", opts:["This ruler is him.", "This ruler is his.", "This ruler is he."], a:1, why:"his одинаковый и с вещью, и без неё. him значит «его, ему», а he — «он».", whyKk:"his затпен де, затсыз да бірдей. him — «оны, оған», ал he — «ол»."},
      {t:"fix", opts:["The red bottle is theirs.", "The red bottle is their.", "The red bottle is they."], a:0, why:"Вещь уже названа, второй раз её нет: theirs. their ставят перед вещью.", whyKk:"Зат аталды, екінші рет айтылмайды: theirs. their заттың алдында тұрады."},
      {t:"tr", ru:"Чей это ключ?", kk:"Бұл кімнің кілті?", opts:["Who key is this?", "Whom key is this?", "Whose key is this?"], a:2, why:"«Чей» по-английски whose, и вещь идёт сразу после него: whose key.", whyKk:"«Кімнің» ағылшынша whose, зат одан кейін бірден келеді: whose key."},
      {t:"tr", ru:"Эти перчатки не мои.", kk:"Бұл қолғаптар менікі емес.", opts:["These gloves are not my.", "These gloves are not mine.", "These gloves are not me."], a:1, why:"После not вещи нет, поэтому mine.", whyKk:"not-тан кейін зат жоқ, сондықтан mine."},
      {t:"tr", ru:"Её бутылка синяя, а моя красная.", kk:"Оның бөтелкесі көк, ал менікі қызыл.", opts:["Her bottle is blue, and mine is red.", "Hers bottle is blue, and mine is red.", "Her bottle is blue, and my is red."], a:0, why:"Перед bottle ставим her, а второй раз вещь не называем, поэтому mine.", whyKk:"bottle алдына her қоямыз, ал затты екінші рет атамаймыз, сондықтан mine."},
      {t:"tr", ru:"Зонт наш, а не их.", kk:"Қолшатыр біздікі, олардікі емес.", opts:["The umbrella is our, not their.", "The umbrella is ours, not their.", "The umbrella is ours, not theirs."], a:2, why:"Зонт назван один раз, дальше без вещи: ours и theirs.", whyKk:"Қолшатыр бір рет аталды, ары қарай затсыз: ours және theirs."},
      {t:"tr", ru:"Это моя линейка, а не твоя.", kk:"Бұл менің сызғышым, сенікі емес.", opts:["This is mine ruler, not yours.", "This is my ruler, not yours.", "This is my ruler, not your."], a:1, why:"Перед ruler ставим my, а в конце вещи нет, поэтому yours.", whyKk:"ruler алдына my қоямыз, ал соңында зат жоқ, сондықтан yours."},
      {t:"choice", q:"— ___ gloves are these? — They are Dana’s.", opts:["Whose", "Who", "Who’s"], a:0, why:"Спрашиваем, чьи перчатки: whose. who’s значит who is.", whyKk:"Қолғаптың кімдікі екенін сұраймыз: whose. who’s дегені — who is."},
      {t:"choice", q:"This is not your key. ___ is on the table.", opts:["Your", "You", "Yours"], a:2, why:"Ключ второй раз не называем: yours.", whyKk:"Кілтті екінші рет атамаймыз: yours."},
      {t:"choice", q:"We have a new classroom. This big room is ___.", opts:["our", "ours", "us"], a:1, why:"После is вещи нет, значит ours.", whyKk:"is-тен кейін зат жоқ, демек ours."},
      {t:"order", ru:"Ключи не наши.", kk:"Кілттер біздікі емес.", words:["The", "keys", "are", "not", "ours"], a:"The keys are not ours"},
      {t:"order", ru:"Чьи это перчатки?", kk:"Бұл кімнің қолғаптары?", words:["Whose", "gloves", "are", "these"], a:"Whose gloves are these"}
    ]
  },
  e4: {
    words: [
      {en:"apple", ru:"яблоко", kk:"алма", ex:"There is an apple in my bag.", g:"thing"},
      {en:"egg", ru:"яйцо", kk:"жұмыртқа", ex:"I want an egg for breakfast.", g:"thing"},
      {en:"kitchen", ru:"кухня", kk:"ас үй", ex:"Grandma is in the kitchen.", g:"thing"},
      {en:"cup", ru:"чашка", kk:"кесе", ex:"The cup is on the table.", g:"thing"},
      {en:"plate", ru:"тарелка", kk:"тәрелке", ex:"Put the cookies on a plate.", g:"thing"},
      {en:"milk", ru:"молоко", kk:"сүт", ex:"We need milk.", g:"thing"},
      {en:"bread", ru:"хлеб", kk:"нан", ex:"I buy bread every morning.", g:"thing"}
    ],
    more: [
      {t:"fix", opts:["Can I have cup of tea?", "Can I have a cup of tea?", "Can I have an cup of tea?"], a:1, why:"Чашка одна, и cup начинается с согласного: a cup.", whyKk:"Кесе біреу, cup дауыссыздан басталады: a cup."},
      {t:"fix", opts:["We need a bread and a milk.", "We need a bread and milk.", "We need bread and milk."], a:2, why:"Хлеб и молоко штуками не считают, поэтому a не ставим.", whyKk:"Нан мен сүтті данамен санамаймыз, сондықтан a қойылмайды."},
      {t:"fix", opts:["I saw a dog. The dog was big.", "I saw the dog. A dog was big.", "I saw dog. The dog was big."], a:0, why:"Собаку называем впервые — a dog, потом уже ясно, какую, — the dog.", whyKk:"Итті алғаш атағанда a dog, кейін қай ит екені белгілі — the dog."},
      {t:"fix", opts:["She is doctor.", "She is an doctor.", "She is a doctor."], a:2, why:"Профессию называем с a. doctor начинается с согласного, поэтому a, без an.", whyKk:"Мамандықты a-мен айтамыз. doctor дауыссыздан басталады, сондықтан an емес, a."},
      {t:"fix", opts:["There is a apple on the plate.", "There is an apple on the plate.", "There is apple on the plate."], a:1, why:"apple начинается с гласного звука: an apple. Одно яблоко без артикля не называют.", whyKk:"apple дауысты дыбыстан басталады: an apple. Бір алманы артиклсіз айтпаймыз."},
      {t:"tr", ru:"Я съел яйцо. Яйцо было вкусное.", kk:"Мен жұмыртқа жедім. Жұмыртқа дәмді екен.", opts:["I ate an egg. The egg was tasty.", "I ate a egg. The egg was tasty.", "I ate an egg. An egg was tasty."], a:0, why:"Яйцо называем впервые — an egg, потом оно уже известно — the egg.", whyKk:"Жұмыртқаны алғаш атағанда an egg, кейін ол белгілі — the egg."},
      {t:"tr", ru:"Хлеб на кухне.", kk:"Нан ас үйде.", opts:["A bread is in the kitchen.", "Bread is in a kitchen.", "The bread is in the kitchen."], a:2, why:"Речь о нашем хлебе и нашей кухне, обе понятны, поэтому the.", whyKk:"Біздің нан мен біздің ас үй туралы айтып тұрмыз, екеуі де белгілі, сондықтан the."},
      {t:"tr", ru:"Мне нужна тарелка.", kk:"Маған тәрелке керек.", opts:["I need plate.", "I need a plate.", "I need an plate."], a:1, why:"Нужна одна любая тарелка: a plate. plate начинается с согласного.", whyKk:"Кез келген бір тәрелке керек: a plate. plate дауыссыздан басталады."},
      {t:"tr", ru:"Мой дядя пьёт молоко.", kk:"Нағашым сүт ішеді.", opts:["My uncle drinks milk.", "My uncle drinks a milk.", "My uncle drinks an milk."], a:0, why:"Молоко штуками не считают, поэтому без a.", whyKk:"Сүтті данамен санамаймыз, сондықтан a қойылмайды."},
      {t:"tr", ru:"У тебя есть яблоко?", kk:"Сенде алма бар ма?", opts:["Have you got a apple?", "Have you got apple?", "Have you got an apple?"], a:2, why:"Перед гласным звуком an: an apple.", whyKk:"Дауысты дыбыстың алдында an: an apple."},
      {t:"choice", q:"There is ___ orange in my bag.", opts:["a", "an", "the"], a:1, why:"Апельсин называем впервые, а orange начинается с гласного звука: an.", whyKk:"Апельсинді алғаш атап тұрмыз, orange дауысты дыбыстан басталады: an."},
      {t:"choice", q:"Where is ___ kettle? I want to make tea.", opts:["the", "a", "an"], a:0, why:"Чайник в доме один, и ясно, о каком речь: the kettle.", whyKk:"Үйде шәйнек біреу, қайсысы екені белгілі: the kettle."},
      {t:"choice", q:"Children need ___ for strong bones.", opts:["a milk", "milks", "milk"], a:2, why:"Молоко штуками не считают: просто milk.", whyKk:"Сүтті данамен санамайды: жай ғана milk."},
      {t:"order", ru:"Мама на кухне.", kk:"Анам ас үйде.", words:["Mom", "is", "in", "the", "kitchen"], a:"Mom is in the kitchen"},
      {t:"order", ru:"Мне нужно яйцо и стакан молока.", kk:"Маған бір жұмыртқа мен бір стақан сүт керек.", words:["I", "need", "an", "egg", "and", "a", "glass", "of", "milk"], a:"I need an egg and a glass of milk"}
    ]
  },
  e5: {
    words: [
      {en:"market", ru:"рынок, базар", kk:"базар", ex:"This market is very big.", g:"thing"},
      {en:"bag", ru:"сумка", kk:"сөмке", ex:"That bag is new.", g:"thing"},
      {en:"heavy", ru:"тяжёлый", kk:"ауыр", ex:"This box is heavy.", g:"sign"},
      {en:"cheap", ru:"дешёвый", kk:"арзан", ex:"Those apples are cheap.", g:"sign"},
      {en:"expensive", ru:"дорогой", kk:"қымбат", ex:"This phone is expensive.", g:"sign"},
      {en:"flower", ru:"цветок", kk:"гүл", ex:"These flowers are for you.", g:"thing"},
      {en:"buy", ru:"покупать", kk:"сатып алу", ex:"I want to buy that bag.", g:"act"}
    ],
    more: [
      {t:"fix", opts:["This flowers are beautiful.", "These flowers is beautiful.", "These flowers are beautiful."], a:2, why:"Цветов много, поэтому these, а после него are.", whyKk:"Гүл көп, сондықтан these, одан кейін are келеді."},
      {t:"fix", opts:["That bag is heavy.", "Those bag is heavy.", "That bag are heavy."], a:0, why:"Сумка одна, значит that и is. those — для нескольких предметов.", whyKk:"Сөмке біреу, демек that және is. those бірнеше затқа айтылады."},
      {t:"fix", opts:["That houses are old.", "Those houses are old.", "Those houses is old."], a:1, why:"Домов много и они далеко: those, а после those — are.", whyKk:"Үй көп әрі алыста: those, ал those-тан кейін are келеді."},
      {t:"fix", opts:["Is this apple sweet?", "Is these apple sweet?", "Are this apple sweet?"], a:0, why:"Яблоко одно: this и is. В вопросе is встаёт первым.", whyKk:"Алма біреу: this және is. Сұрақта is бірінші тұрады."},
      {t:"fix", opts:["Is those your friends?", "Are that your friends?", "Are those your friends?"], a:2, why:"Друзей несколько, они далеко: those и are.", whyKk:"Достар бірнешеу әрі алыста: those және are."},
      {t:"tr", ru:"Эта сумка дорогая.", kk:"Мына сөмке қымбат.", opts:["These bag is expensive.", "This bag is expensive.", "This bag are expensive."], a:1, why:"Сумка одна и рядом: this, а после this — is.", whyKk:"Сөмке біреу әрі жақын: this, ал this-тен кейін is келеді."},
      {t:"tr", ru:"Вон те цветы дешёвые.", kk:"Анау гүлдер арзан.", opts:["Those flowers are cheap.", "These flowers are cheap.", "Those flowers is cheap."], a:0, why:"«Вон те» — далеко и много: those, а с ним are.", whyKk:"«Анау гүлдер» — алыста әрі көп: those, онымен are келеді."},
      {t:"tr", ru:"Вон тот рынок очень большой.", kk:"Анау базар өте үлкен.", opts:["This market is very big.", "Those market is very big.", "That market is very big."], a:2, why:"Рынок один и далеко: that.", whyKk:"Базар біреу әрі алыста: that."},
      {t:"tr", ru:"Эти сумки тяжёлые.", kk:"Мына сөмкелер ауыр.", opts:["These bags is heavy.", "These bags are heavy.", "This bags are heavy."], a:1, why:"Сумок несколько, они рядом: these и are.", whyKk:"Сөмке бірнешеу әрі жақын: these және are."},
      {t:"tr", ru:"Я хочу купить вон ту куртку.", kk:"Мен анау күртені сатып алғым келеді.", opts:["I want to buy that jacket.", "I want to buy this jacket.", "I want to buy those jacket."], a:0, why:"Куртка одна и далеко: that jacket.", whyKk:"Күрте біреу әрі алыста: that jacket."},
      {t:"choice", q:"Look at ___ flowers over there!", opts:["these", "that", "those"], a:2, why:"Цветы далеко, и их несколько: those.", whyKk:"Гүлдер алыста әрі бірнешеу: those."},
      {t:"choice", q:"This market ___ very cheap.", opts:["are", "is", "am"], a:1, why:"После this ставим is.", whyKk:"this-тен кейін is тұрады."},
      {t:"choice", q:"How much is ___ bag in my hand?", opts:["this", "that", "these"], a:0, why:"Сумка у меня в руке, и она одна: this.", whyKk:"Сөмке менің қолымда әрі біреу: this."},
      {t:"order", ru:"Те туфли очень дорогие.", kk:"Анау аяқ киім өте қымбат.", words:["Those", "shoes", "are", "very", "expensive"], a:"Those shoes are very expensive"},
      {t:"order", ru:"Эти цветы для моей мамы.", kk:"Мына гүлдер менің анама арналған.", words:["These", "flowers", "are", "for", "my", "mom"], a:"These flowers are for my mom"}
    ]
  },
  e6: {
    words: [
      {en:"desk", ru:"письменный стол, парта", kk:"жазу үстелі, парта", ex:"There is a desk near the window.", g:"thing"},
      {en:"window", ru:"окно", kk:"терезе", ex:"There are two windows in my room.", g:"thing"},
      {en:"chair", ru:"стул", kk:"орындық", ex:"There are four chairs in the kitchen.", g:"thing"},
      {en:"wall", ru:"стена", kk:"қабырға", ex:"There is a map on the wall.", g:"thing"},
      {en:"picture", ru:"картина, рисунок", kk:"сурет", ex:"There are some pictures in the book.", g:"thing"},
      {en:"bed", ru:"кровать", kk:"төсек", ex:"Is there a bed in the room?", g:"thing"},
      {en:"carpet", ru:"ковёр", kk:"кілем", ex:"There is a big carpet on the floor.", g:"thing"}
    ],
    more: [
      {t:"fix", opts:["There are two chairs in the room.", "There is two chairs in the room.", "In the room is two chairs."], a:0, why:"Стульев два, поэтому there are. Предложение начинаем с there.", whyKk:"Орындық екеу, сондықтан there are. Сөйлем there-ден басталады."},
      {t:"fix", opts:["There are a picture on the wall.", "There is a picture on the wall.", "There a picture is on the wall."], a:1, why:"Картина одна: there is, и is стоит сразу после there.", whyKk:"Сурет біреу: there is, ал is there-ден кейін бірден тұрады."},
      {t:"fix", opts:["Are there a bed in your room?", "Does there a bed in your room?", "Is there a bed in your room?"], a:2, why:"Кровать одна, в вопросе is встаёт перед there. do и does здесь не нужны.", whyKk:"Төсек біреу, сұрақта is there-дің алдына шығады. do, does мұнда керек емес."},
      {t:"fix", opts:["There aren’t a carpet in my room.", "There isn’t a carpet in my room.", "There not is a carpet in my room."], a:1, why:"Ковёр один: there isn’t. not прилипает к is.", whyKk:"Кілем біреу: there isn’t. not is-ке жалғанады."},
      {t:"fix", opts:["There is water in the bottle.", "There are water in the bottle.", "There is a water in the bottle."], a:0, why:"Воду не считают, поэтому there is и без a.", whyKk:"Су саналмайды, сондықтан there is, a қойылмайды."},
      {t:"tr", ru:"На стене две картины.", kk:"Қабырғада екі сурет бар.", opts:["There is two pictures on the wall.", "Two pictures is on the wall.", "There are two pictures on the wall."], a:2, why:"Картин две, поэтому there are.", whyKk:"Сурет екеу, сондықтан there are."},
      {t:"tr", ru:"В комнате нет окна.", kk:"Бөлмеде терезе жоқ.", opts:["There aren’t a window in the room.", "There isn’t a window in the room.", "There is no a window in the room."], a:1, why:"Окно одно: there isn’t a window. no и a вместе не ставят.", whyKk:"Терезе біреу: there isn’t a window. no мен a қатар тұрмайды."},
      {t:"tr", ru:"В классе есть стулья?", kk:"Сыныпта орындықтар бар ма?", opts:["Are there any chairs in the classroom?", "Is there any chairs in the classroom?", "There are any chairs in the classroom?"], a:0, why:"Стульев много, в вопросе are встаёт перед there, а дальше any.", whyKk:"Орындық көп, сұрақта are there-дің алдына шығады, одан кейін any."},
      {t:"tr", ru:"На полу есть ковёр.", kk:"Еденде кілем бар.", opts:["There are a carpet on the floor.", "There is carpets on the floor.", "There is a carpet on the floor."], a:2, why:"Ковёр один: there is a carpet.", whyKk:"Кілем біреу: there is a carpet."},
      {t:"tr", ru:"Около кровати нет игрушек.", kk:"Төсектің жанында ойыншықтар жоқ.", opts:["There isn’t any toys near the bed.", "There aren’t any toys near the bed.", "There aren’t some toys near the bed."], a:1, why:"Игрушек много: there aren’t. В отрицании ставим any, а не some.", whyKk:"Ойыншық көп: there aren’t. Болымсыз сөйлемде some емес, any қойылады."},
      {t:"choice", q:"There ___ five windows in our classroom.", opts:["are", "is", "be"], a:0, why:"Окон пять, поэтому there are.", whyKk:"Терезе бесеу, сондықтан there are."},
      {t:"choice", q:"___ there a picture on the wall?", opts:["Are", "Has", "Is"], a:2, why:"Картина одна, в вопросе первым стоит is.", whyKk:"Сурет біреу, сұрақта is бірінші тұрады."},
      {t:"choice", q:"— Are there any desks here? — Yes, there ___.", opts:["is", "are", "aren’t"], a:1, why:"В вопросе are, ответ «да»: Yes, there are.", whyKk:"Сұрақта are, жауап «иә»: Yes, there are."},
      {t:"order", ru:"На стене есть часы.", kk:"Қабырғада сағат бар.", words:["There", "is", "a", "clock", "on", "the", "wall"], a:"There is a clock on the wall"},
      {t:"order", ru:"В кухне нет стульев.", kk:"Ас үйде орындықтар жоқ.", words:["There", "aren’t", "any", "chairs", "in", "the", "kitchen"], a:"There aren’t any chairs in the kitchen"}
    ]
  },
  e7: {
    words: [
      {en:"twin", ru:"близнец", kk:"егіз", ex:"Have you got a twin?", g:"thing"},
      {en:"beard", ru:"борода", kk:"сақал", ex:"My grandfather has got a white beard.", g:"thing"},
      {en:"short", ru:"короткий, невысокий", kk:"қысқа, аласа", ex:"He has got short hair.", g:"sign"},
      {en:"curly", ru:"кудрявый", kk:"бұйра", ex:"She has got curly hair.", g:"sign"},
      {en:"bike", ru:"велосипед", kk:"велосипед", ex:"Timur has got a new bike.", g:"thing"},
      {en:"computer", ru:"компьютер", kk:"компьютер", ex:"My brother has got a new computer.", g:"thing"},
      {en:"nose", ru:"нос", kk:"мұрын", ex:"The baby has got a small nose.", g:"thing"}
    ],
    more: [
      {t:"fix", opts:["My cousin have got a bike.", "My cousin has got a bike.", "My cousin is got a bike."], a:1, why:"My cousin — это he или she, поэтому has got.", whyKk:"My cousin — he не she, сондықтан has got."},
      {t:"fix", opts:["They has got two computers.", "They have get two computers.", "They have got two computers."], a:2, why:"С they нужно have got, и got не меняется.", whyKk:"they-мен have got келеді, got өзгермейді."},
      {t:"fix", opts:["She hasn’t got curly hair.", "She haven’t got curly hair.", "She doesn’t got curly hair."], a:0, why:"С she отрицание hasn’t got. doesn’t с got не ставят.", whyKk:"she болса, болымсыз түрі hasn’t got. doesn’t got-пен қолданылмайды."},
      {t:"fix", opts:["Have your dad got a beard?", "Does your dad got a beard?", "Has your dad got a beard?"], a:2, why:"your dad — это he, поэтому в вопросе первым идёт has.", whyKk:"your dad — he, сондықтан сұрақта алдымен has тұрады."},
      {t:"fix", opts:["I has got a twin brother.", "I have got a twin brother.", "I am got a twin brother."], a:1, why:"С I всегда have got.", whyKk:"I-мен әрқашан have got келеді."},
      {t:"tr", ru:"У моей бабушки короткие волосы.", kk:"Әжемнің шашы қысқа.", opts:["My grandma has got short hair.", "My grandma have got short hair.", "My grandma is got short hair."], a:0, why:"Бабушка — это she, поэтому has got.", whyKk:"Әжем — she, сондықтан has got."},
      {t:"tr", ru:"У нас нет компьютера.", kk:"Бізде компьютер жоқ.", opts:["We hasn’t got a computer.", "We don’t got a computer.", "We haven’t got a computer."], a:2, why:"С we отрицание haven’t got.", whyKk:"we болса, болымсыз түрі haven’t got."},
      {t:"tr", ru:"У твоей сестры есть велосипед?", kk:"Әпкеңнің велосипеді бар ма?", opts:["Have your sister got a bike?", "Has your sister got a bike?", "Is your sister got a bike?"], a:1, why:"Сестра — это she, поэтому вопрос начинаем с has.", whyKk:"Әпке — she, сондықтан сұрақ has-тан басталады."},
      {t:"tr", ru:"У клоуна большой красный нос.", kk:"Клоунның үлкен қызыл мұрны бар.", opts:["The clown has got a big red nose.", "The clown have got a big red nose.", "The clown is got a big red nose."], a:0, why:"Клоун один, это he, поэтому has got.", whyKk:"Клоун біреу, ол — he, сондықтан has got."},
      {t:"tr", ru:"У Армана нет брата-близнеца.", kk:"Арманның егіз бауыры жоқ.", opts:["Arman haven’t got a twin brother.", "Arman not has got a twin brother.", "Arman hasn’t got a twin brother."], a:2, why:"Арман — это he: hasn’t got. not прилипает к has.", whyKk:"Арман — he: hasn’t got. not has-қа жалғанады."},
      {t:"choice", q:"My grandpa ___ a long white beard.", opts:["have got", "has got", "is got"], a:1, why:"Дедушка — это he, поэтому has got.", whyKk:"Атам — he, сондықтан has got."},
      {t:"choice", q:"___ your parents got a car?", opts:["Have", "Has", "Do"], a:0, why:"parents — это they, а с they в вопросе have.", whyKk:"parents — they, ал they-мен сұрақта have келеді."},
      {t:"choice", q:"— Have you got curly hair? — No, I ___.", opts:["hasn’t", "don’t", "haven’t"], a:2, why:"В вопросе have, в ответе про себя haven’t.", whyKk:"Сұрақта have, өзің туралы жауапта haven’t."},
      {t:"order", ru:"У неё есть сестра-близнец.", kk:"Оның егіз сіңлісі бар.", words:["She", "has", "got", "a", "twin", "sister"], a:"She has got a twin sister"},
      {t:"order", ru:"У моего папы нет бороды.", kk:"Әкемнің сақалы жоқ.", words:["My", "dad", "hasn’t", "got", "a", "beard"], a:"My dad hasn’t got a beard"}
    ]
  },
  e8: {
    words: [
      {en:"helmet", ru:"шлем", kk:"дулыға", ex:"Timur is wearing a red helmet.", g:"thing"},
      {en:"picnic", ru:"пикник", kk:"пикник", ex:"We are having a picnic in the park.", g:"thing"},
      {en:"kite", ru:"воздушный змей", kk:"батпырауық", ex:"The boys are flying a kite.", g:"thing"},
      {en:"talk", ru:"разговаривать", kk:"сөйлесу", ex:"Mom is talking to her friend.", g:"act"},
      {en:"wait", ru:"ждать", kk:"күту", ex:"I am waiting for my friend.", g:"act"},
      {en:"laugh", ru:"смеяться", kk:"күлу", ex:"The baby is laughing.", g:"act"},
      {en:"rain", ru:"идти (о дожде)", kk:"жаңбыр жауу", ex:"It is raining now.", g:"act"}
    ],
    more: [
      {t:"fix", opts:["Mom talking to Grandma.", "Mom is talk to Grandma.", "Mom is talking to Grandma."], a:2, why:"Нужны оба кусочка: is и глагол с -ing.", whyKk:"Екі бөлік те керек: is және -ing жалғанған етістік."},
      {t:"fix", opts:["It is raining outside.", "It is rain outside.", "It raining outside."], a:0, why:"Дождь идёт сейчас: is и raining вместе.", whyKk:"Жаңбыр қазір жауып тұр: is пен raining бірге тұрады."},
      {t:"fix", opts:["Is the boys flying a kite?", "Are the boys flying a kite?", "Do the boys flying a kite?"], a:1, why:"Мальчиков несколько, в вопросе первым идёт are. do с -ing не ставят.", whyKk:"Ұлдар бірнешеу, сұрақта алдымен are тұрады. do -ing-пен қолданылмайды."},
      {t:"fix", opts:["I am not laughing.", "I not laughing.", "I am not laugh."], a:0, why:"С I нужен am, после not глагол с -ing.", whyKk:"I-мен am керек, not-тан кейін етістік -ing-пен тұрады."},
      {t:"fix", opts:["Why you are sitting here?", "Why are you sit here?", "Why are you sitting here?"], a:2, why:"После why сразу идёт are, потом you и глагол с -ing.", whyKk:"why-дан кейін бірден are, сосын you және -ing жалғанған етістік."},
      {t:"tr", ru:"Дети смеются.", kk:"Балалар күліп жатыр.", opts:["The children is laughing.", "The children are laughing.", "The children laughing."], a:1, why:"Детей несколько: are laughing.", whyKk:"Балалар бірнешеу: are laughing."},
      {t:"tr", ru:"Мы сейчас на пикнике.", kk:"Біз қазір пикникте отырмыз.", opts:["We are having a picnic now.", "We have a picnic now.", "We are have a picnic now."], a:0, why:"Происходит сейчас: нужны are и -ing, are having.", whyKk:"Дәл қазір болып жатыр: are мен -ing керек, are having."},
      {t:"tr", ru:"Ты меня ждёшь?", kk:"Сен мені күтіп тұрсың ба?", opts:["Do you waiting for me?", "Are you wait for me?", "Are you waiting for me?"], a:2, why:"В вопросе вперёд встаёт are, а глагол с -ing: waiting.", whyKk:"Сұрақта алға are шығады, етістік -ing-пен: waiting."},
      {t:"tr", ru:"Папа не разговаривает по телефону.", kk:"Әкем телефонмен сөйлесіп жатқан жоқ.", opts:["Dad doesn’t talking on the phone.", "Dad isn’t talking on the phone.", "Dad isn’t talk on the phone."], a:1, why:"Отрицание сейчас — isn’t и глагол с -ing.", whyKk:"Қазіргі болымсыз әрекет — isn’t және -ing жалғанған етістік."},
      {t:"tr", ru:"Сейчас Тимур в синем шлеме.", kk:"Тимур қазір көк дулыға киіп тұр.", opts:["Timur is wearing a blue helmet now.", "Timur wears a blue helmet now.", "Timur wearing a blue helmet now."], a:0, why:"Слово now подсказывает: is wearing.", whyKk:"now сөзі айтып тұр: is wearing."},
      {t:"choice", q:"Look! The girls ___ a kite.", opts:["is flying", "fly", "are flying"], a:2, why:"Look! значит прямо сейчас, девочек несколько: are flying.", whyKk:"Look! — дәл қазір, қыздар бірнешеу: are flying."},
      {t:"choice", q:"It’s ___ again. Take your umbrella.", opts:["rain", "raining", "rains"], a:1, why:"It’s — это it is, после него глагол с -ing: raining.", whyKk:"It’s — бұл it is, одан кейін -ing жалғанған етістік: raining."},
      {t:"choice", q:"— Are you laughing at me? — No, I ___.", opts:["am not", "are not", "don’t"], a:0, why:"Отвечаешь про себя, с I идёт am: I am not.", whyKk:"Өзің туралы жауап бересің, I-мен am келеді: I am not."},
      {t:"order", ru:"Они ждут автобус.", kk:"Олар автобус күтіп тұр.", words:["They", "are", "waiting", "for", "the", "bus"], a:"They are waiting for the bus"},
      {t:"order", ru:"Почему ты смеёшься?", kk:"Неге күліп тұрсың?", words:["Why", "are", "you", "laughing"], a:"Why are you laughing"}
    ]
  },
  e9: {
    words: [
      {en:"wake up", ru:"просыпаться", kk:"ояну", ex:"I wake up at seven.", g:"act"},
      {en:"go to bed", ru:"ложиться спать", kk:"ұйықтауға жату", ex:"She goes to bed at ten.", g:"act"},
      {en:"usually", ru:"обычно", kk:"әдетте", ex:"We usually walk to school.", g:"word"},
      {en:"often", ru:"часто", kk:"жиі", ex:"Do you often read books?", g:"word"},
      {en:"lunch", ru:"обед", kk:"түскі ас", ex:"He has lunch at school.", g:"thing"},
      {en:"dinner", ru:"ужин", kk:"кешкі ас", ex:"What do you have for dinner?", g:"thing"},
      {en:"office", ru:"офис", kk:"кеңсе", ex:"Dad goes to the office every day.", g:"thing"}
    ],
    more: [
      {t:"fix", opts:["She goes to bed at nine.", "She go to bed at nine.", "She is go to bed at nine."], a:0, why:"С she глагол получает -es: goes. is здесь не нужен.", whyKk:"she болса, етістікке -es жалғанады: goes. Мұнда is керек емес."},
      {t:"fix", opts:["Does he has lunch at school?", "Does he have lunch at school?", "Do he have lunch at school?"], a:1, why:"С he в вопросе does, а глагол после него без -s: have.", whyKk:"he болса, сұрақта does, одан кейін етістік -s-сіз: have."},
      {t:"fix", opts:["My parents doesn’t watch TV.", "My parents not watch TV.", "My parents don’t watch TV."], a:2, why:"parents — это they, поэтому don’t. Одно not перед глаголом не ставят.", whyKk:"parents — they, сондықтан don’t. Етістіктің алдына жалғыз not қойылмайды."},
      {t:"fix", opts:["He often play chess after dinner.", "He often plays chess after dinner.", "He often playing chess after dinner."], a:1, why:"С he к глаголу добавляем -s: plays.", whyKk:"he болса, етістікке -s жалғаймыз: plays."},
      {t:"fix", opts:["My sister never wakes up late.", "My sister never wake up late.", "My sister doesn’t never wake up late."], a:0, why:"С she нужен -s: wakes. never уже значит «не», второе не не нужно.", whyKk:"she болса, -s керек: wakes. never-дің өзі «жоқ» дегенді білдіреді, екінші болымсыздық керек емес."},
      {t:"tr", ru:"Мой брат не завтракает.", kk:"Ағам таңғы ас ішпейді.", opts:["My brother don’t have breakfast.", "My brother doesn’t has breakfast.", "My brother doesn’t have breakfast."], a:2, why:"Брат — это he: doesn’t, а глагол после него без -s.", whyKk:"Ағам — he: doesn’t, одан кейін етістік -s-сіз."},
      {t:"tr", ru:"Ты часто ходишь в кино?", kk:"Сен киноға жиі барасың ба?", opts:["Does you often go to the cinema?", "Do you often go to the cinema?", "Are you often go to the cinema?"], a:1, why:"С you вопрос начинаем с do.", whyKk:"you-мен сұрақ do-дан басталады."},
      {t:"tr", ru:"Папа обычно работает в офисе.", kk:"Әкем әдетте кеңседе жұмыс істейді.", opts:["Dad usually works in an office.", "Dad usually work in an office.", "Dad is usually work in an office."], a:0, why:"Папа — это he, к глаголу добавляем -s: works.", whyKk:"Әкем — he, етістікке -s жалғаймыз: works."},
      {t:"tr", ru:"Мы ужинаем в семь.", kk:"Біз сағат жетіде кешкі ас ішеміз.", opts:["We has dinner at seven.", "We are have dinner at seven.", "We have dinner at seven."], a:2, why:"С we глагол без окончаний: have.", whyKk:"we болса, етістік жалғаусыз: have."},
      {t:"tr", ru:"Когда твоя сестра просыпается?", kk:"Әпкең қашан оянады?", opts:["When does your sister wakes up?", "When does your sister wake up?", "When your sister wakes up?"], a:1, why:"В вопросе нужен does, а глагол после него без -s.", whyKk:"Сұрақта does керек, одан кейін етістік -s-сіз."},
      {t:"choice", q:"Timur ___ goes to bed late. He is always tired in the morning.", opts:["often", "never", "doesn’t"], a:0, why:"Утром он всегда усталый, значит, часто ложится поздно: often. После doesn’t глагол без -s.", whyKk:"Ол таңертең әрқашан шаршаған, демек жиі кеш жатады: often. doesn’t-тан кейін етістік -s-сіз."},
      {t:"choice", q:"My mom ___ lunch at work.", opts:["have", "haves", "has"], a:2, why:"С she have превращается в has.", whyKk:"she болса, have сөзі has болады."},
      {t:"choice", q:"___ your dad work in an office?", opts:["Do", "Does", "Is"], a:1, why:"your dad — это he, вопрос начинаем с does.", whyKk:"your dad — he, сұрақ does-тан басталады."},
      {t:"order", ru:"Я обычно просыпаюсь в шесть.", kk:"Мен әдетте сағат алтыда оянамын.", words:["I", "usually", "wake", "up", "at", "six"], a:"I usually wake up at six"},
      {t:"order", ru:"Она не ложится спать поздно.", kk:"Ол кеш жатпайды.", words:["She", "doesn’t", "go", "to", "bed", "late"], a:"She doesn’t go to bed late"}
    ]
  },
  e10: {
    words: [
      {en:"waiter", ru:"официант", kk:"даяшы", ex:"The waiter asks: “Would you like a drink?”", g:"thing"},
      {en:"juice", ru:"сок", kk:"шырын", ex:"Would you like some orange juice?", g:"thing"},
      {en:"coffee", ru:"кофе", kk:"кофе", ex:"Would you like a cup of coffee?", g:"thing"},
      {en:"cake", ru:"торт, пирожное", kk:"торт", ex:"Do you want a piece of cake?", g:"thing"},
      {en:"tea", ru:"чай", kk:"шай", ex:"Would you like black tea or green tea?", g:"thing"},
      {en:"party", ru:"вечеринка, праздник", kk:"кеш, той", ex:"Would you like to come to my party?", g:"thing"},
      {en:"join", ru:"присоединиться", kk:"қосылу", ex:"Do you want to join us?", g:"act"}
    ],
    more: [
      {t:"fix", opts:["Would you like join us?", "Would you like to join us?", "Would you like joining us?"], a:1, why:"После would you like глагол идёт с to: to join.", whyKk:"would you like-тан кейін етістік to-мен келеді: to join."},
      {t:"fix", opts:["Do you want play chess?", "Do you want playing chess?", "Do you want to play chess?"], a:2, why:"После want глагол тоже идёт с to: want to play.", whyKk:"want-тан кейін де етістік to-мен келеді: want to play."},
      {t:"fix", opts:["Would you like some cake?", "Would you like to some cake?", "Do you like some cake?"], a:0, why:"Предлагаем торт: would you like и сразу предмет. Do you like спрашивает, нравится ли вообще.", whyKk:"Торт ұсынамыз: would you like және бірден зат. Do you like жалпы ұната ма деп сұрайды."},
      {t:"fix", opts:["Does she wants some juice?", "Do she want some juice?", "Does she want some juice?"], a:2, why:"С she вопрос через does, а want остаётся без -s.", whyKk:"she-мен сұрақ does арқылы, ал want -s-сіз қалады."},
      {t:"fix", opts:["I would like to a cup of coffee.", "I would like a cup of coffee.", "I would likes a cup of coffee."], a:1, why:"Перед предметом to не нужно. like после would всегда без -s.", whyKk:"Заттың алдына to қойылмайды, ал would-тан кейін like -s-сіз тұрады."},
      {t:"tr", ru:"Хотите чашку чая?", kk:"Бір кесе шай ішесіз бе?", opts:["Would you like a cup of tea?", "Do you like a cup of tea?", "Would you like to a cup of tea?"], a:0, why:"Вежливое предложение: Would you like и сразу предмет, без to.", whyKk:"Сыпайы ұсыныс: Would you like және бірден зат, to-сыз."},
      {t:"tr", ru:"Хочешь пойти на вечеринку?", kk:"Тойға барғың келе ме?", opts:["Do you want go to the party?", "Do you want going to the party?", "Do you want to go to the party?"], a:2, why:"Спрашиваем друга просто: do you want, а перед глаголом to.", whyKk:"Досқа қарапайым сұраймыз: do you want, етістіктің алдында to."},
      {t:"tr", ru:"Она хочет торт.", kk:"Ол торт жегісі келеді.", opts:["She want some cake.", "She wants some cake.", "She wants to some cake."], a:1, why:"С she добавляем -s: wants. Перед предметом to не нужно.", whyKk:"she болса, -s жалғаймыз: wants. Заттың алдына to керек емес."},
      {t:"tr", ru:"— Хотите кофе? — Нет, спасибо.", kk:"— Кофе ішесіз бе? — Жоқ, рахмет.", opts:["— Would you like some coffee? — No, thank you.", "— Would you like some coffee? — No, please.", "— Do you like some coffee? — No, thank you."], a:0, why:"Предлагают вежливо: would you like. Отказ — No, thank you.", whyKk:"Сыпайы ұсыныс: would you like. Бас тарту — No, thank you."},
      {t:"tr", ru:"Я хотел бы пойти в кино.", kk:"Мен киноға барғым келеді.", opts:["I would like go to the cinema.", "I would like going to the cinema.", "I would like to go to the cinema."], a:2, why:"После would like глагол идёт с to: to go.", whyKk:"would like-тан кейін етістік to-мен келеді: to go."},
      {t:"choice", q:"Mom, I’m hungry. I ___ a sandwich.", opts:["would", "want", "am want"], a:1, why:"С мамой говорим просто: I want. would без like не работает.", whyKk:"Анаңмен қарапайым сөйлесесің: I want. would like-сыз болмайды."},
      {t:"choice", q:"Would you like ___ us at the party tonight?", opts:["to join", "join", "joining"], a:0, why:"После would you like ставим to и глагол.", whyKk:"would you like-тан кейін to мен етістік тұрады."},
      {t:"choice", q:"Arman, ___ your sister want some cake?", opts:["do", "is", "does"], a:2, why:"your sister — это she, поэтому does.", whyKk:"your sister — she, сондықтан does."},
      {t:"order", ru:"Хотите кусочек торта?", kk:"Бір кесім торт жейсіз бе?", words:["Would", "you", "like", "a", "piece", "of", "cake"], a:"Would you like a piece of cake"},
      {t:"order", ru:"Мы хотим присоединиться к вам.", kk:"Біз сіздерге қосылғымыз келеді.", words:["We", "want", "to", "join", "you"], a:"We want to join you"}
    ]
  },
  e11: {
    words: [
      {en:"slowly", ru:"медленно", kk:"баяу", ex:"The old man walks slowly.", g:"sign"},
      {en:"loudly", ru:"громко", kk:"қатты, дауыстап", ex:"The baby cries loudly.", g:"sign"},
      {en:"badly", ru:"плохо", kk:"нашар", ex:"He plays chess badly.", g:"sign"},
      {en:"fast", ru:"быстро", kk:"тез", ex:"My dog runs fast.", g:"sign"},
      {en:"hard", ru:"усердно, много", kk:"ынтамен, аянбай", ex:"She works hard.", g:"sign"},
      {en:"late", ru:"поздно", kk:"кеш", ex:"He gets up late on Sundays.", g:"time"},
      {en:"early", ru:"рано", kk:"ерте", ex:"We go to bed early.", g:"time"}
    ],
    more: [
      {t:"fix", opts:["Dana plays the piano good.", "Dana plays well the piano.", "Dana plays the piano well."], a:2, why:"На «как?» от good отвечает well, и оно стоит после the piano.", whyKk:"«Қалай?» сұрағына good емес, well жауап береді, ол the piano-дан кейін тұрады."},
      {t:"fix", opts:["Timur can run very fast.", "Timur can run very fastly.", "Timur can very fast run."], a:0, why:"fast не меняется, -ly к нему не добавляют, и стоит оно после глагола.", whyKk:"fast өзгермейді, оған -ly жалғанбайды, ол етістіктен кейін тұрады."},
      {t:"fix", opts:["She played yesterday well in the park.", "She played well in the park yesterday.", "She played in the park well yesterday."], a:1, why:"Порядок такой: как → где → когда: well, in the park, yesterday.", whyKk:"Реті мынадай: қалай → қайда → қашан: well, in the park, yesterday."},
      {t:"fix", opts:["He is always late.", "He always is late.", "He is late always."], a:0, why:"always стоит после am, is, are: he is always late.", whyKk:"always am, is, are-дан кейін тұрады: he is always late."},
      {t:"fix", opts:["Our bus came lately today.", "Our bus came today late.", "Our bus came late today."], a:2, why:"late не меняется. lately значит «в последнее время». Сначала «как», потом «когда».", whyKk:"late өзгермейді. lately — «соңғы кезде» деген сөз. Алдымен «қалай», сосын «қашан»."},
      {t:"tr", ru:"Он хорошо плавает.", kk:"Ол жақсы жүзеді.", opts:["He swims good.", "He swims well.", "He well swims."], a:1, why:"На «как?» от good отвечает well, и оно идёт после глагола.", whyKk:"«Қалай?» сұрағына well жауап береді, ол етістіктен кейін тұрады."},
      {t:"tr", ru:"В прошлом году они усердно учились в школе.", kk:"Былтыр олар мектепте ынтамен оқыды.", opts:["They studied hard at school last year.", "They studied hardly at school last year.", "They studied at school hard last year."], a:0, why:"hard не меняется. Порядок: как → где → когда.", whyKk:"hard өзгермейді. Реті: қалай → қайда → қашан."},
      {t:"tr", ru:"Мы всегда встаём рано.", kk:"Біз әрқашан ерте тұрамыз.", opts:["We get always up early.", "We are always get up early.", "We always get up early."], a:2, why:"always стоит перед обычным глаголом: always get up.", whyKk:"always кәдімгі етістіктің алдында тұрады: always get up."},
      {t:"tr", ru:"Мама осторожно открыла коробку.", kk:"Анам қорапты абайлап ашты.", opts:["Mom opened the box careful.", "Mom opened the box carefully.", "Mom carefully the box opened."], a:1, why:"На «как?» отвечает слово с -ly: carefully, после того, что открыли.", whyKk:"«Қалай?» сұрағына -ly жалғанған сөз жауап береді: carefully, ашылған заттан кейін."},
      {t:"tr", ru:"Вчера она красиво танцевала на сцене.", kk:"Ол кеше сахнада әдемі биледі.", opts:["She danced beautifully on the stage yesterday.", "She danced beautiful on the stage yesterday.", "She danced yesterday on the stage beautifully."], a:0, why:"Нужно beautifully с -ly и порядок как → где → когда.", whyKk:"-ly жалғанған beautifully керек және реті: қалай → қайда → қашан."},
      {t:"choice", q:"He is a slow reader. He reads ___.", opts:["slowed", "slowness", "slowly"], a:2, why:"Отвечает на «как читает?», поэтому -ly: slowly.", whyKk:"«Қалай оқиды?» сұрағына жауап, сондықтан -ly: slowly."},
      {t:"choice", q:"We get up ___ on Sundays, at eleven.", opts:["lately", "late", "early"], a:1, why:"В одиннадцать — это поздно: late. lately значит «в последнее время».", whyKk:"Сағат он бір — кеш: late. lately — «соңғы кезде» деген сөз."},
      {t:"choice", q:"Aidar is a bad singer. He sings ___.", opts:["badly", "bad", "well"], a:0, why:"Отвечает на «как поёт?», от bad это badly.", whyKk:"«Қалай ән айтады?» сұрағына жауап, bad сөзінен badly болады."},
      {t:"order", ru:"Говори, пожалуйста, помедленнее.", kk:"Баяуырақ сөйлеші.", words:["Please", "speak", "more", "slowly"], a:"Please speak more slowly"},
      {t:"order", ru:"Вчера дети громко пели в зале.", kk:"Кеше балалар залда қатты ән айтты.", words:["The", "children", "sang", "loudly", "in", "the", "hall", "yesterday"], a:"The children sang loudly in the hall yesterday"}
    ]
  },
  e12: {
    words: [
      {en:"near", ru:"рядом, около", kk:"жанында, маңында", ex:"The shop is near my house.", g:"word"},
      {en:"lamp", ru:"лампа", kk:"шам", ex:"The lamp is on the desk.", g:"thing"},
      {en:"sofa", ru:"диван", kk:"диван", ex:"My dad is sleeping on the sofa.", g:"thing"},
      {en:"box", ru:"коробка", kk:"қорап", ex:"The toys are in the box.", g:"thing"},
      {en:"corner", ru:"угол", kk:"бұрыш", ex:"There is a chair in the corner.", g:"thing"},
      {en:"bank", ru:"банк", kk:"банк", ex:"There is a bank opposite my house.", g:"thing"},
      {en:"mirror", ru:"зеркало", kk:"айна", ex:"The mirror is on the wall.", g:"thing"}
    ],
    more: [
      {t:"fix", opts:["The dog is behind the sofa.", "The dog behind the sofa.", "The dog is behind of the sofa."], a:0, why:"Нужен is, а после behind сразу место, без of.", whyKk:"is керек, ал behind-тан кейін бірден орын тұрады, of-сыз."},
      {t:"fix", opts:["The lamp is next the bed.", "The lamp is next to the bed.", "The lamp is next of the bed."], a:1, why:"«Рядом с» — это next to, всегда с to.", whyKk:"«Қасында» — next to, әрқашан to-мен."},
      {t:"fix", opts:["There is a car in front the bank.", "There is a car front of the bank.", "There is a car in front of the bank."], a:2, why:"«Перед» — это in front of, все три слова.", whyKk:"«Алдында» — in front of, үш сөз де керек."},
      {t:"fix", opts:["The keys is in the box.", "The keys are in the box.", "The keys in the box."], a:1, why:"Ключей несколько, поэтому are, и без него нельзя.", whyKk:"Кілт бірнешеу, сондықтан are, онсыз болмайды."},
      {t:"fix", opts:["The sofa is between the lamp and the TV.", "The sofa is among the lamp and the TV.", "The sofa is between of the lamp and the TV."], a:0, why:"Между двумя вещами — between, без of.", whyKk:"Екі заттың ортасы — between, of-сыз."},
      {t:"tr", ru:"Телевизор стоит в углу.", kk:"Теледидар бұрышта тұр.", opts:["The TV is on the corner.", "The TV in the corner.", "The TV is in the corner."], a:2, why:"В углу комнаты — in the corner. И is пропускать нельзя.", whyKk:"Бөлменің бұрышында — in the corner. is-ті түсіруге болмайды."},
      {t:"tr", ru:"Над диваном висит зеркало.", kk:"Диванның жоғарысында айна ілулі тұр.", opts:["There is a mirror on the sofa.", "There is a mirror above the sofa.", "There is a mirror under the sofa."], a:1, why:"Зеркало выше и дивана не касается: above.", whyKk:"Айна жоғарыда, диванға тимейді: above."},
      {t:"tr", ru:"Банк рядом с парком.", kk:"Банк саябақтың қасында.", opts:["The bank is next to the park.", "The bank is next the park.", "The bank is opposite the park."], a:0, why:"«Рядом с» — next to, с to. opposite значит «напротив».", whyKk:"«Қасында» — next to, to-мен. opposite — «қарсысында»."},
      {t:"tr", ru:"Коробка за дверью.", kk:"Қорап есіктің артында.", opts:["The box is in front of the door.", "The box is between the door.", "The box is behind the door."], a:2, why:"«За», «позади» — behind. between нужны две вещи.", whyKk:"«Артында» — behind. between үшін екі зат керек."},
      {t:"tr", ru:"Моих книг нет на полке.", kk:"Кітаптарым сөреде жоқ.", opts:["My books isn’t on the shelf.", "My books aren’t on the shelf.", "My books aren’t above the shelf."], a:1, why:"Книг несколько: aren’t. Книги стоят на полке: on.", whyKk:"Кітап бірнешеу: aren’t. Кітап сөренің үстінде тұрады: on."},
      {t:"choice", q:"The picture is on the wall ___ the sofa.", opts:["above", "under", "between"], a:0, why:"Картина на стене выше дивана: above.", whyKk:"Сурет қабырғада, диваннан жоғары: above."},
      {t:"choice", q:"My house is ___ the school. I walk there in two minutes.", opts:["opposite of", "between", "near"], a:2, why:"Две минуты пешком — значит рядом: near. opposite идёт без of, between нужны две вещи.", whyKk:"Екі минуттық жер — жанында: near. opposite of-сыз айтылады, between үшін екі зат керек."},
      {t:"choice", q:"The mirror ___ on the wall.", opts:["are", "is", "be"], a:1, why:"Зеркало одно, поэтому is.", whyKk:"Айна біреу, сондықтан is."},
      {t:"order", ru:"Кошка спит под диваном.", kk:"Мысық диванның астында ұйықтап жатыр.", words:["The", "cat", "is", "sleeping", "under", "the", "sofa"], a:"The cat is sleeping under the sofa"},
      {t:"order", ru:"Кафе между банком и школой.", kk:"Кафе банк пен мектептің арасында.", words:["The", "café", "is", "between", "the", "bank", "and", "the", "school"], a:"The café is between the bank and the school"}
    ]
  },
  e13: {
    words: [
      {en:"sing", ru:"петь", kk:"ән айту", ex:"My sister can sing well.", g:"act"},
      {en:"dance", ru:"танцевать", kk:"билеу", ex:"Can you dance?", g:"act"},
      {en:"cook", ru:"готовить (еду)", kk:"тамақ пісіру", ex:"Can you cook soup?", g:"act"},
      {en:"jump", ru:"прыгать", kk:"секіру", ex:"A kangaroo can jump high.", g:"act"},
      {en:"climb", ru:"лазить, взбираться", kk:"өрмелеу", ex:"Can you climb a rope?", g:"act"},
      {en:"guitar", ru:"гитара", kk:"гитара", ex:"My uncle can play the guitar.", g:"thing"},
      {en:"ask", ru:"спрашивать, просить", kk:"сұрау", ex:"Can I ask you something?", g:"act"}
    ],
    more: [
      {t:"fix", opts:["She cans dance very well.", "She can dance very well.", "She can dances very well."], a:1, why:"can для всех одинаковый, а глагол после него без -s.", whyKk:"can бәріне бірдей, ал одан кейінгі етістік -s-сіз."},
      {t:"fix", opts:["Does your mom can cook plov?", "Can your mom cooks plov?", "Can your mom cook plov?"], a:2, why:"В вопросе can встаёт первым, does здесь лишний. cook остаётся без -s.", whyKk:"Сұрақта can бірінші тұрады, does керек емес, ал cook -s-сіз."},
      {t:"fix", opts:["I can’t climb this tree.", "I don’t can climb this tree.", "I can’t to climb this tree."], a:0, why:"«Не умею» — can’t, без don’t. После can’t глагол без to.", whyKk:"«Істей алмаймын» — can’t, don’t керек емес. can’t-тан кейін етістік to-сыз."},
      {t:"fix", opts:["We can to jump very high.", "We can jumping very high.", "We can jump very high."], a:2, why:"После can глагол в начальной форме, без to и без -ing.", whyKk:"can-нен кейін етістік бастапқы түрде, to-сыз және -ing-сіз."},
      {t:"fix", opts:["I can sit here, please?", "Can I sit here, please?", "Can I to sit here, please?"], a:1, why:"Просим разрешения — can встаёт в начало, а после него глагол без to.", whyKk:"Рұқсат сұрағанда can басына шығады, одан кейін етістік to-сыз."},
      {t:"tr", ru:"Мой брат не умеет петь.", kk:"Ағам ән айта алмайды.", opts:["My brother can’t sing.", "My brother doesn’t can sing.", "My brother can’t sings."], a:0, why:"«Не умеет» — can’t. Глагол после него без -s.", whyKk:"«Істей алмайды» — can’t, одан кейінгі етістік -s-сіз."},
      {t:"tr", ru:"Можно мне спросить учителя?", kk:"Мұғалімнен сұрасам бола ма?", opts:["Do I can ask the teacher?", "Can I to ask the teacher?", "Can I ask the teacher?"], a:2, why:"Разрешение просим через can в начале, глагол без to.", whyKk:"Рұқсатты басындағы can арқылы сұраймыз, етістік to-сыз."},
      {t:"tr", ru:"Кошки умеют лазить по деревьям.", kk:"Мысықтар ағашқа өрмелей алады.", opts:["Cats cans climb trees.", "Cats can climb trees.", "Cats can to climb trees."], a:1, why:"can не меняется и с they, после него глагол без to.", whyKk:"can they-мен де өзгермейді, одан кейін етістік to-сыз."},
      {t:"tr", ru:"Ты умеешь играть на гитаре?", kk:"Сен гитарада ойнай аласың ба?", opts:["Can you play the guitar?", "Do you can play the guitar?", "Can you to play the guitar?"], a:0, why:"В вопросе can встаёт первым, do не нужен.", whyKk:"Сұрақта can бірінші тұрады, do керек емес."},
      {t:"tr", ru:"Здесь нельзя танцевать.", kk:"Мұнда билеуге болмайды.", opts:["You don’t can dance here.", "You can’t dancing here.", "You can’t dance here."], a:2, why:"«Нельзя» — can’t, и глагол после него в начальной форме.", whyKk:"«Болмайды» — can’t, одан кейін етістік бастапқы түрде."},
      {t:"choice", q:"My grandma ___ cook very well. Her plov is the best.", opts:["cans", "can", "is"], a:1, why:"can одинаковый для всех, без -s.", whyKk:"can бәріне бірдей, -s жалғанбайды."},
      {t:"choice", q:"Penguins can swim, but they ___ fly.", opts:["can’t", "can", "aren’t"], a:0, why:"Пингвины не летают, значит can’t.", whyKk:"Пингвиндер ұша алмайды, демек can’t."},
      {t:"choice", q:"Can she ___ high?", opts:["jumps", "to jump", "jump"], a:2, why:"После can глагол без -s и без to.", whyKk:"can-нен кейін етістік -s-сіз және to-сыз."},
      {t:"order", ru:"Мой папа умеет готовить.", kk:"Әкем тамақ пісіре алады.", words:["My", "dad", "can", "cook"], a:"My dad can cook"},
      {t:"order", ru:"Моя сестра не умеет танцевать.", kk:"Әпкем билей алмайды.", words:["My", "sister", "can’t", "dance"], a:"My sister can’t dance"}
    ]
  },
  e14: {
    words: [
      {en:"stand up", ru:"встать", kk:"орнынан тұру", ex:"Stand up, please.", g:"act"},
      {en:"open", ru:"открыть", kk:"ашу", ex:"Open your books, please.", g:"act"},
      {en:"close", ru:"закрыть", kk:"жабу", ex:"Close the window, please.", g:"act"},
      {en:"listen", ru:"слушать", kk:"тыңдау", ex:"Listen to me!", g:"act"},
      {en:"wash", ru:"мыть", kk:"жуу", ex:"Wash your hands before dinner.", g:"act"},
      {en:"hurry up", ru:"поторопиться", kk:"асығу", ex:"Hurry up! We are late.", g:"act"},
      {en:"help", ru:"помогать", kk:"көмектесу", ex:"Help me with this bag, please.", g:"act"}
    ],
    more: [
      {t:"fix", opts:["Closes your eyes.", "To close your eyes.", "Close your eyes."], a:2, why:"Просьбу начинаем с глагола в начальной форме, без -s и без to.", whyKk:"Өтініш етістіктің бастапқы түрінен басталады, -s-сіз және to-сыз."},
      {t:"fix", opts:["Don’t open the window.", "Not open the window.", "Don’t to open the window."], a:0, why:"Запрет — don’t и глагол без to.", whyKk:"Тыйым — don’t және to-сыз етістік."},
      {t:"fix", opts:["Let’s to help Grandma.", "Let’s help Grandma.", "Let’s helping Grandma."], a:1, why:"После let’s глагол без to и без -ing.", whyKk:"let’s-тен кейін етістік to-сыз және -ing-сіз."},
      {t:"fix", opts:["Don’t be angry.", "Don’t angry.", "Not be angry."], a:0, why:"angry — не глагол, поэтому нужен be: Don’t be angry.", whyKk:"angry етістік емес, сондықтан be керек: Don’t be angry."},
      {t:"fix", opts:["Listening to the teacher, please.", "Please you listen to the teacher.", "Listen to the teacher, please."], a:2, why:"Просьбу начинаем с глагола, без you и без -ing.", whyKk:"Өтініш етістіктен басталады, you-сыз және -ing-сіз."},
      {t:"tr", ru:"Помой руки.", kk:"Қолыңды жу.", opts:["To wash your hands.", "Wash your hands.", "Washing your hands."], a:1, why:"Просьба начинается прямо с глагола: Wash.", whyKk:"Өтініш бірден етістіктен басталады: Wash."},
      {t:"tr", ru:"Не закрывай дверь.", kk:"Есікті жаппа.", opts:["Don’t close the door.", "Not close the door.", "Doesn’t close the door."], a:0, why:"Запрет строим через don’t, для всех одинаково.", whyKk:"Тыйым don’t арқылы жасалады, бәріне бірдей."},
      {t:"tr", ru:"Давай откроем окно.", kk:"Терезені ашайық.", opts:["Let’s to open the window.", "Let’s opening the window.", "Let’s open the window."], a:2, why:"Зовём с собой: let’s и глагол без to.", whyKk:"Бірге шақырамыз: let’s және to-сыз етістік."},
      {t:"tr", ru:"Поторопись! Автобус уходит.", kk:"Асық! Автобус кетіп барады.", opts:["Hurries up! The bus is leaving.", "Hurry up! The bus is leaving.", "To hurry up! The bus is leaving."], a:1, why:"Велим — начинаем с глагола без -s и без to.", whyKk:"Бұйырғанда -s-сіз және to-сыз етістіктен бастаймыз."},
      {t:"tr", ru:"Будь добр к своей сестре.", kk:"Әпкеңе мейірімді бол.", opts:["Be kind to your sister.", "Are kind to your sister.", "Being kind to your sister."], a:0, why:"Совет с прилагательным начинаем с be.", whyKk:"Сын есіммен берілетін кеңес be-дан басталады."},
      {t:"choice", q:"___ up, please. The teacher is here.", opts:["Stands", "Standing", "Stand"], a:2, why:"Просьба начинается с глагола в начальной форме: Stand up.", whyKk:"Өтініш бастапқы түрдегі етістіктен басталады: Stand up."},
      {t:"choice", q:"Don’t ___ the door! I’m in the shower.", opts:["opens", "open", "opening"], a:1, why:"После don’t глагол в начальной форме.", whyKk:"don’t-тан кейін етістік бастапқы түрде."},
      {t:"choice", q:"Let’s ___ watch TV now. Let’s go outside.", opts:["not", "don’t", "no"], a:0, why:"«Давай не будем» — let’s not.", whyKk:"Бірге бірдеңе істемейік дегенде let’s not айтамыз."},
      {t:"order", ru:"Помоги маме на кухне.", kk:"Анаңа ас үйде көмектес.", words:["Help", "your", "mom", "in", "the", "kitchen"], a:"Help your mom in the kitchen"},
      {t:"order", ru:"Давай не будем опаздывать.", kk:"Кешікпейік.", words:["Let’s", "not", "be", "late"], a:"Let’s not be late"}
    ]
  },
});

window.MORE = window.MORE || {};
Object.assign(window.MORE, {
  p1: {
    words: [
      {en:'see', ru:'видеть, увидеть', kk:'көру', ex:'I saw an old friend in the street yesterday.', g:'act'},
      {en:'find', ru:'найти', kk:'табу', ex:'I found my keys under the bed.', g:'act'},
      {en:'write', ru:'писать, написать', kk:'жазу', ex:'He wrote a story about his trip.', g:'act'},
      {en:'tell', ru:'рассказать, сказать', kk:'айту, әңгімелеп беру', ex:'She told me a funny story.', g:'act'},
      {en:'come back', ru:'вернуться', kk:'қайтып келу, оралу', ex:'We came back home late.', g:'act'},
      {en:'weekend', ru:'выходные', kk:'демалыс күндері', ex:'What did you do at the weekend?', g:'thing'},
      {en:'last night', ru:'вчера вечером, прошлой ночью', kk:'кеше кешке, кеше түнде', ex:'I didn’t sleep well last night.', g:'time'}
    ],
    more: [
      {t:'fix', opts:['I seen my cousin yesterday.','I saw my cousin yesterday.','I see my cousin yesterday.'], a:1, why:'Yesterday — прошлое, а see — неправильный глагол: see → saw. Seen — третья форма, без have она не стоит.', whyKk:'Yesterday — өткен шақ, ал see — ережесіз етістік: see → saw. Seen — үшінші форма, ол have-сіз жалғыз тұрмайды.'},
      {t:'fix', opts:['Did you find your keys?','Did you found your keys?','Do you found your keys?'], a:0, why:'В вопросе прошлое уже показывает did, поэтому find остаётся в начальной форме.', whyKk:'Сұрақта өткен шақты did көрсетіп тұр, сондықтан find бастапқы формада қалады.'},
      {t:'fix', opts:['She didn’t came back last night.','She doesn’t come back last night.','She didn’t come back last night.'], a:2, why:'Last night — прошлое, значит didn’t, а после него глагол в начальной форме: come back.', whyKk:'Last night — өткен шақ, сондықтан didn’t, одан кейін етістік бастапқы формада: come back.'},
      {t:'fix', opts:['We wrote to Grandma last week.','We writed to Grandma last week.','We write to Grandma last week.'], a:0, why:'Write — неправильный глагол: write → wrote. Writed не бывает. Write — настоящее время, а last week уже прошла.', whyKk:'Write — ережесіз етістік: write → wrote. Writed деген жоқ, ал write — осы шақ, бірақ last week өтіп кетті.'},
      {t:'fix', opts:['He tells me the news two days ago.','He told me the news two days ago.','He telled me the news two days ago.'], a:1, why:'Two days ago — прошлое. Tell неправильный: tell → told.', whyKk:'Two days ago — өткен шақ. Tell — ережесіз етістік: tell → told.'},
      {t:'tr', ru:'Вчера вечером я нашёл старое фото.', kk:'Кеше кешке ескі суретті таптым.', opts:['I find an old photo last night.','I did found an old photo last night.','I found an old photo last night.'], a:2, why:'Действие закончилось вчера, нужна вторая форма: find → found. В утвердительном предложении did не нужен.', whyKk:'Әрекет кеше бітті, екінші форма керек: find → found. Болымды сөйлемде did керек емес.'},
      {t:'tr', ru:'Ты видел её на выходных?', kk:'Демалыста оны көрдің бе?', opts:['Did you see her at the weekend?','Did you saw her at the weekend?','Do you see her at the weekend?'], a:0, why:'Вопрос о прошлом: did + see в начальной форме.', whyKk:'Өткен шақтағы сұрақ: did + бастапқы формадағы see.'},
      {t:'tr', ru:'Мы вернулись домой час назад.', kk:'Біз үйге бір сағат бұрын оралдық.', opts:['We come back home an hour ago.','We came back home an hour ago.','We were come back home an hour ago.'], a:1, why:'An hour ago — прошлое: come → came. Were тут лишнее.', whyKk:'An hour ago — өткен шақ: come → came. Мұнда were артық.'},
      {t:'tr', ru:'Она не написала мне вчера.', kk:'Ол кеше маған жазбады.', opts:['She didn’t wrote to me yesterday.','She wasn’t write to me yesterday.','She didn’t write to me yesterday.'], a:2, why:'Отрицание в прошлом — didn’t + глагол в начальной форме: didn’t write.', whyKk:'Өткен шақтың болымсызы — didn’t + бастапқы формадағы етістік: didn’t write.'},
      {t:'tr', ru:'Папа рассказал нам смешную историю.', kk:'Әкем бізге күлкілі оқиға айтып берді.', opts:['Dad told us a funny story.','Dad telled us a funny story.','Dad was tell us a funny story.'], a:0, why:'Рассказал — уже прошло, а tell неправильный: tell → told.', whyKk:'Айтып берді — өтіп кетті, ал tell — ережесіз етістік: tell → told.'},
      {t:'choice', q:'I ___ my phone in the car last night.', opts:['find','found','finded'], a:1, why:'Last night — прошлое. Find неправильный: find → found.', whyKk:'Last night — өткен шақ. Find — ережесіз етістік: find → found.'},
      {t:'choice', q:'What did you ___ at the weekend?', opts:['did','doing','do'], a:2, why:'После did в вопросе глагол в начальной форме: What did you do?', whyKk:'Сұрақтағы did-тен кейін етістік бастапқы формада: What did you do?'},
      {t:'choice', q:'We ___ back from the village last Sunday.', opts:['came','come','comed'], a:0, why:'Last Sunday уже прошло: come → came.', whyKk:'Last Sunday өтіп кетті: come → came.'},
      {t:'order', ru:'Я видел твоего брата вчера.', kk:'Кеше сенің ағаңды көрдім.', words:['I','saw','your','brother','yesterday'], a:'I saw your brother yesterday'},
      {t:'order', ru:'Что он тебе написал?', kk:'Ол саған не жазды?', words:['What','did','he','write','to','you'], a:'What did he write to you'}
    ]
  },
  p2: {
    words: [
      {en:'rain', ru:'идти (о дожде)', kk:'жаңбыр жауу', ex:'It was raining when I left home.', g:'act'},
      {en:'play', ru:'играть', kk:'ойнау', ex:'The kids were playing outside.', g:'act'},
      {en:'study', ru:'учиться, заниматься', kk:'оқу, сабақ оқу', ex:'I was studying in my room all evening.', g:'act'},
      {en:'call', ru:'звонить, позвонить', kk:'қоңырау шалу', ex:'She called me while I was cooking.', g:'act'},
      {en:'shower', ru:'душ', kk:'душ', ex:'I was taking a shower when the doorbell rang.', g:'thing'},
      {en:'at that moment', ru:'в тот момент', kk:'сол сәтте', ex:'At that moment I was talking to my mom.', g:'time'},
      {en:'happen', ru:'случиться, происходить', kk:'болу, орын алу', ex:'What happened while you were sleeping?', g:'act'}
    ],
    more: [
      {t:'fix', opts:['I was studying when you called.','I were studying when you called.','I studying when you called.'], a:0, why:'С I ставим was, а без was глагол с -ing не стоит.', whyKk:'I-мен was тұрады, ал was-сыз -ing формасы жалғыз тұрмайды.'},
      {t:'fix', opts:['The kids was playing outside.','The kids were playing outside.','The kids were play outside.'], a:1, why:'Kids — это they, с ними were. После were глагол с -ing: were playing.', whyKk:'Kids — олар (they), сондықтан were. were-ден кейін етістік -ing-пен: were playing.'},
      {t:'fix', opts:['It was rain when I left home.','It is raining when I left home.','It was raining when I left home.'], a:2, why:'Дождь шёл, когда ты вышел: долгое действие — was + -ing.', whyKk:'Сен шыққанда жаңбыр жауып тұрған: ұзақ әрекет — was + -ing.'},
      {t:'fix', opts:['What were you doing at that moment?','What did you doing at that moment?','What was you doing at that moment?'], a:0, why:'С you ставим were, а did рядом с -ing не ставят.', whyKk:'you-мен were тұрады, ал -ing формасының алдына did қойылмайды.'},
      {t:'fix', opts:['She was taking a shower when I call.','She was taking a shower when I called.','She taking a shower when I called.'], a:1, why:'Звонок — короткое действие, оно прервало душ, поэтому Past Simple: called. А в первой части нужен was.', whyKk:'Қоңырау — қысқа әрекет, ол душты бөліп жіберді, сондықтан Past Simple: called. Бірінші бөлікте was керек.'},
      {t:'tr', ru:'Пока я спал, шёл снег.', kk:'Мен ұйықтап жатқанда қар жауып тұрды.', opts:['It is snowing while I was sleeping.','It was snow while I was sleeping.','It was snowing while I was sleeping.'], a:2, why:'Оба действия шли одновременно в прошлом: was snowing и was sleeping.', whyKk:'Екі әрекет те өткенде қатар жүрді: was snowing және was sleeping.'},
      {t:'tr', ru:'Что случилось, пока вы играли?', kk:'Сендер ойнап жатқанда не болды?', opts:['What happened while you were playing?','What was happen while you were playing?','What happened while you was playing?'], a:0, why:'Короткое событие — Past Simple happened, долгое — were playing. С you ставим were.', whyKk:'Қысқа оқиға — Past Simple happened, ұзағы — were playing. you-мен were тұрады.'},
      {t:'tr', ru:'Он не занимался, он играл.', kk:'Ол сабақ оқып жатқан жоқ, ойнап жатты.', opts:['He wasn’t study, he was playing.','He wasn’t studying, he was playing.','He didn’t studying, he was playing.'], a:1, why:'Отрицание: wasn’t + глагол с -ing. Didn’t с -ing не сочетается.', whyKk:'Болымсызы: wasn’t + -ing. didn’t -ing формасымен келмейді.'},
      {t:'tr', ru:'В тот момент мы шли домой.', kk:'Сол сәтте біз үйге жаяу келе жатқанбыз.', opts:['At that moment we was walking home.','At that moment we are walking home.','At that moment we were walking home.'], a:2, why:'Процесс в момент прошлого, с we — were walking.', whyKk:'Өткендегі бір сәтте жүріп жатқан процесс, we-мен — were walking.'},
      {t:'tr', ru:'Ты звонил мне, пока я был в душе?', kk:'Мен душта тұрғанда маған қоңырау шалдың ба?', opts:['Did you call me while I was in the shower?','Were you call me while I was in the shower?','Did you called me while I was in the shower?'], a:0, why:'Звонок — короткое действие, вопрос через did + call в начальной форме.', whyKk:'Қоңырау — қысқа әрекет, сұрақ did + бастапқы формадағы call арқылы.'},
      {t:'choice', q:'At 8 PM yesterday Mom ___ in the kitchen.', opts:['is cooking','was cooking','were cooking'], a:1, why:'Вчера в восемь шёл процесс, а Mom — это she: was cooking.', whyKk:'Кеше сағат сегізде процесс жүріп жатқан, Mom — ол (she): was cooking.'},
      {t:'choice', q:'I was studying when my friend ___.', opts:['call','calls','called'], a:2, why:'Короткое действие прервало занятия — Past Simple: called.', whyKk:'Қысқа әрекет сабақты бөлді — Past Simple: called.'},
      {t:'choice', q:'What ___ happening when you arrived?', opts:['was','were','did'], a:0, why:'What здесь работает как it, поэтому was: What was happening?', whyKk:'Мұнда what — it сияқты, сондықтан was: What was happening?'},
      {t:'order', ru:'Дети играли на улице.', kk:'Балалар далада ойнап жүрді.', words:['The','kids','were','playing','outside'], a:'The kids were playing outside'},
      {t:'order', ru:'Что ты делал в тот момент?', kk:'Сол сәтте не істеп жатыр едің?', words:['What','were','you','doing','at','that','moment'], a:'What were you doing at that moment'}
    ]
  },
  p3: {
    words: [
      {en:'village', ru:'деревня', kk:'ауыл', ex:'My grandparents used to live in a village.', g:'thing'},
      {en:'toy', ru:'игрушка', kk:'ойыншық', ex:'I used to have a lot of toys.', g:'thing'},
      {en:'cartoon', ru:'мультфильм', kk:'мультфильм', ex:'I used to watch cartoons every morning.', g:'thing'},
      {en:'hair', ru:'волосы', kk:'шаш', ex:'He used to have short hair.', g:'thing'},
      {en:'shy', ru:'стеснительный', kk:'ұялшақ', ex:'He used to be very shy.', g:'sign'},
      {en:'anymore', ru:'больше не', kk:'енді (болымсыз сөйлемде)', ex:'I don’t eat fast food anymore.', g:'word'},
      {en:'neighbour', ru:'сосед', kk:'көрші', ex:'Our neighbour used to have a big dog.', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['I used to playing with toys.','I used to play with toys.','I use to played with toys.'], a:1, why:'После used to глагол в начальной форме: used to play.', whyKk:'used to-дан кейін етістік бастапқы формада: used to play.'},
      {t:'fix', opts:['Did you use to watch cartoons?','Did you used to watch cartoons?','Do you used to watch cartoons?'], a:0, why:'В вопросе есть did, поэтому use без -d.', whyKk:'Сұрақта did бар, сондықтан use -d-сыз.'},
      {t:'fix', opts:['She didn’t used to be shy.','She doesn’t use to be shy.','She didn’t use to be shy.'], a:2, why:'В отрицании прошлое показывает didn’t, и use теряет -d: didn’t use to.', whyKk:'Болымсыз сөйлемде өткен шақты didn’t көрсетеді, ал use -d әрпін жоғалтады: didn’t use to.'},
      {t:'fix', opts:['There used to be a cinema here.','There use to be a cinema here.','There used to was a cinema here.'], a:0, why:'Раньше было, теперь нет: used to + be в начальной форме.', whyKk:'Бұрын болған, қазір жоқ: used to + бастапқы формадағы be.'},
      {t:'fix', opts:['He used to go to Almaty last Friday.','He went to Almaty last Friday.','He use to go to Almaty last Friday.'], a:1, why:'Last Friday — одна поездка, а не привычка, поэтому просто went.', whyKk:'Last Friday — бір реттік сапар, әдет емес, сондықтан жай went.'},
      {t:'tr', ru:'Раньше у меня были длинные волосы.', kk:'Менің бұрын шашым ұзын болатын.', opts:['I use to have long hair.','I was used to have long hair.','I used to have long hair.'], a:2, why:'Раньше было, а теперь нет: used to + have.', whyKk:'Бұрын болған, қазір жоқ: used to + have.'},
      {t:'tr', ru:'Раньше у нашего соседа была большая собака.', kk:'Бұрын көршіміздің үлкен иті болатын.', opts:['Our neighbour used to have a big dog.','Our neighbour used to has a big dog.','Our neighbour uses to have a big dog.'], a:0, why:'После used to глагол в начальной форме, даже с he и she: used to have.', whyKk:'used to-дан кейін етістік бастапқы формада, he, she-мен де: used to have.'},
      {t:'tr', ru:'Ты раньше жил в деревне?', kk:'Сен бұрын ауылда тұратын ба едің?', opts:['Did you used to live in a village?','Did you use to live in a village?','Were you use to live in a village?'], a:1, why:'Вопрос через did, и use без -d.', whyKk:'Сұрақ did арқылы, use -d-сыз.'},
      {t:'tr', ru:'Раньше я не любил мультфильмы.', kk:'Бұрын мультфильмдерді ұнатпайтынмын.', opts:['I didn’t used to like cartoons.','I wasn’t use to like cartoons.','I didn’t use to like cartoons.'], a:2, why:'Отрицание: didn’t use to, без -d.', whyKk:'Болымсызы: didn’t use to, -d-сыз.'},
      {t:'tr', ru:'Раньше она была стеснительной, а теперь нет.', kk:'Ол бұрын ұялшақ болатын, қазір олай емес.', opts:['She used to be shy, but she isn’t anymore.','She used to being shy, but she isn’t anymore.','She use to be shy, but she isn’t anymore.'], a:0, why:'Used to + be в начальной форме: used to be shy.', whyKk:'Used to + бастапқы формадағы be: used to be shy.'},
      {t:'choice', q:'I ___ watch cartoons every morning, but now I don’t.', opts:['use to','used to','am used to'], a:1, why:'Привычка была раньше и закончилась: used to watch.', whyKk:'Әдет бұрын болып, қазір жоқ: used to watch.'},
      {t:'choice', q:'___ there use to be a park near your school?', opts:['Was','Does','Did'], a:2, why:'Вопрос с use to строится через did.', whyKk:'use to бар сұрақ did арқылы құрылады.'},
      {t:'choice', q:'He doesn’t play with toys ___. He is fifteen now.', opts:['anymore','ago','yet'], a:0, why:'Раньше играл, а теперь нет: anymore, «больше не».', whyKk:'Бұрын ойнайтын, қазір ойнамайды: anymore дәл осыны білдіреді.'},
      {t:'order', ru:'Раньше я был очень стеснительным.', kk:'Мен бұрын өте ұялшақ болатынмын.', words:['I','used','to','be','very','shy'], a:'I used to be very shy'},
      {t:'order', ru:'Раньше у тебя было много игрушек?', kk:'Бұрын сенің ойыншықтарың көп болатын ба?', words:['Did','you','use','to','have','many','toys'], a:'Did you use to have many toys'}
    ]
  },
  p4: {
    words: [
      {en:'help', ru:'помочь', kk:'көмектесу', ex:'Don’t worry, I will help you.', g:'act'},
      {en:'carry', ru:'нести', kk:'көтеріп апару, алып жүру', ex:'I will carry this box for you.', g:'act'},
      {en:'call back', ru:'перезвонить', kk:'қайта қоңырау шалу', ex:'I’m busy now. I will call you back.', g:'act'},
      {en:'later', ru:'позже', kk:'кейінірек', ex:'I will do it later.', g:'time'},
      {en:'tomorrow', ru:'завтра', kk:'ертең', ex:'I think it will be warm tomorrow.', g:'time'},
      {en:'win', ru:'выиграть, победить', kk:'жеңу, ұту', ex:'I think our team will win.', g:'act'},
      {en:'sure', ru:'уверенный', kk:'сенімді', ex:'I’m sure you will like it.', g:'sign'}
    ],
    more: [
      {t:'fix', opts:['I think our team will wins.','I think our team will win.','I think our team wills win.'], a:1, why:'Will одно для всех, и глагол после него без -s: will win.', whyKk:'Will барлық жақпен бірдей, одан кейінгі етістікке -s жалғанбайды: will win.'},
      {t:'fix', opts:['I’ll call you back when I get home.','I’ll call you back when I will get home.','I call you back when I will get home.'], a:0, why:'После when will не ставят: when I get home. А само обещание перезвонить — I’ll call.', whyKk:'when-нен кейін will қойылмайды: when I get home. Қайта хабарласуға берген уәде — I’ll call.'},
      {t:'fix', opts:['Don’t worry, I carry it for you.','Don’t worry, I am carry it for you.','Don’t worry, I’ll carry it for you.'], a:2, why:'Ты решил помочь прямо сейчас — will: I’ll carry.', whyKk:'Көмектесуді дәл қазір шештің — will: I’ll carry.'},
      {t:'fix', opts:['She won’t be late, I’m sure.','She won’t is late, I’m sure.','She doesn’t will be late, I’m sure.'], a:0, why:'Отрицание будущего — won’t + глагол в начальной форме: won’t be.', whyKk:'Болашақтың болымсызы — won’t + бастапқы формадағы етістік: won’t be.'},
      {t:'fix', opts:['Will you to help me later?','Will you help me later?','Do you will help me later?'], a:1, why:'В вопросе will встаёт перед you, а глагол идёт без to.', whyKk:'Сұрақта will you-дің алдына шығады, етістік to-сыз келеді.'},
      {t:'tr', ru:'Я перезвоню тебе позже.', kk:'Саған кейінірек қайта қоңырау шаламын.', opts:['I call you back later.','I will calling you back later.','I will call you back later.'], a:2, why:'Это обещание на будущее: will + call в начальной форме.', whyKk:'Бұл — болашаққа уәде: will + бастапқы формадағы call.'},
      {t:'tr', ru:'Думаю, завтра будет холодно.', kk:'Менің ойымша, ертең суық болады.', opts:['I think it will be cold tomorrow.','I think it will cold tomorrow.','I think it is be cold tomorrow.'], a:0, why:'Прогноз — will be. Без be фраза не работает: cold — не глагол.', whyKk:'Болжам — will be. be-сіз болмайды: cold — етістік емес.'},
      {t:'tr', ru:'Они не выиграют этот матч.', kk:'Олар бұл матчта жеңбейді.', opts:['They don’t win this match.','They won’t win this match.','They will don’t win this match.'], a:1, why:'Прогноз с отрицанием — won’t win.', whyKk:'Болымсыз болжам — won’t win.'},
      {t:'tr', ru:'Я уверен, тебе понравится этот фильм.', kk:'Бұл фильм саған ұнайтынына сенімдімін.', opts:['I’m sure you like this film.','I’m sure you will to like this film.','I’m sure you will like this film.'], a:2, why:'Это предсказание, понравится потом: will like, без to.', whyKk:'Бұл — болжам, кейін ұнайды: will like, to-сыз.'},
      {t:'tr', ru:'Если устанешь, я понесу сумку.', kk:'Шаршасаң, сөмкені мен көтеремін.', opts:['If you get tired, I will carry the bag.','If you will get tired, I will carry the bag.','If you get tired, I carry the bag.'], a:0, why:'После if will не ставят. Will нужен во второй части: will carry.', whyKk:'if-тен кейін will қойылмайды, ал екінші бөлікте will carry керек.'},
      {t:'choice', q:'— I can’t open this jar. — Give it to me. I ___ help you.', opts:['do','will','am'], a:1, why:'Решение принято прямо сейчас: I will help.', whyKk:'Шешім дәл қазір қабылданды: I will help.'},
      {t:'choice', q:'I’m busy now. I will call you ___.', opts:['ago','yesterday','later'], a:2, why:'Позвонишь в будущем: later, «позже». Ago и yesterday — о прошлом.', whyKk:'Болашақта хабарласасың: later, «кейінірек». Ago мен yesterday өткенді айтады.'},
      {t:'choice', q:'— Will it be sunny tomorrow? — Yes, it ___.', opts:['will','is','does'], a:0, why:'Короткий ответ на вопрос с will: Yes, it will.', whyKk:'will-мен қойылған сұраққа қысқа жауап: Yes, it will.'},
      {t:'order', ru:'Я понесу твою сумку.', kk:'Сөмкеңді мен көтеремін.', words:['I','will','carry','your','bag'], a:'I will carry your bag'},
      {t:'order', ru:'Думаешь, они выиграют?', kk:'Олар жеңеді деп ойлайсың ба?', words:['Do','you','think','they','will','win'], a:'Do you think they will win'}
    ]
  },
  p5: {
    words: [
      {en:'plan', ru:'план', kk:'жоспар', ex:'What are your plans for the summer?', g:'thing'},
      {en:'holiday', ru:'каникулы, отпуск', kk:'демалыс, каникул', ex:'We are going to spend our holiday by the sea.', g:'thing'},
      {en:'learn', ru:'учить, учиться', kk:'үйрену', ex:'I am going to learn to drive.', g:'act'},
      {en:'sell', ru:'продать', kk:'сату', ex:'They are going to sell their old car.', g:'act'},
      {en:'paint', ru:'красить', kk:'бояу', ex:'We are going to paint the kitchen.', g:'act'},
      {en:'careful', ru:'осторожный', kk:'абай, сақ', ex:'Be careful! You are going to fall.', g:'sign'},
      {en:'drop', ru:'уронить', kk:'түсіріп алу', ex:'Look out! He is going to drop the plates.', g:'act'}
    ],
    more: [
      {t:'fix', opts:['I going to learn Spanish.','I am going to learn Spanish.','I am going learn Spanish.'], a:1, why:'Нужны все части: am + going to + глагол. Без am или без to фраза ломается.', whyKk:'Барлық бөлігі керек: am + going to + етістік. am не to болмаса, сөйлем бұзылады.'},
      {t:'fix', opts:['They are going to sell their car.','They is going to sell their car.','They are going to sells their car.'], a:0, why:'С they — are, а после going to глагол в начальной форме.', whyKk:'they-мен — are, ал going to-дан кейін етістік бастапқы формада.'},
      {t:'fix', opts:['Do you going to paint the kitchen?','Are you going paint the kitchen?','Are you going to paint the kitchen?'], a:2, why:'В вопросе are встаёт перед you, а to не пропускают.', whyKk:'Сұрақта are you-дің алдына шығады, to түсіп қалмайды.'},
      {t:'fix', opts:['She isn’t going to sell her flat.','She doesn’t going to sell her flat.','She not going to sell her flat.'], a:0, why:'Not ставят после is: isn’t going to. Doesn’t с going to не бывает.', whyKk:'not is-тен кейін тұрады: isn’t going to. going to-мен doesn’t келмейді.'},
      {t:'fix', opts:['Look at the sky. It going to snow.','Look at the sky. It’s going to snow.','Look at the sky. It’s go to snow.'], a:1, why:'По небу видно, что сейчас будет: it is going to snow. Is и -ing пропускать нельзя.', whyKk:'Аспаннан не болатыны көрініп тұр: it is going to snow. is пен -ing түсіп қалмауы керек.'},
      {t:'tr', ru:'Осторожно! Ты сейчас уронишь тарелки.', kk:'Абайла! Тәрелкелерді түсіріп аласың.', opts:['Be careful! You will going to drop the plates.','Be careful! You are going drop the plates.','Be careful! You are going to drop the plates.'], a:2, why:'Видно, что сейчас случится: are going to drop.', whyKk:'Қазір не болатыны көрініп тұр: are going to drop.'},
      {t:'tr', ru:'Что ты собираешься делать на каникулах?', kk:'Каникулда не істемексің?', opts:['What are you going to do on holiday?','What do you going to do on holiday?','What are you going do on holiday?'], a:0, why:'В вопросе are стоит перед you, и going to do целиком.', whyKk:'Сұрақта are you-дің алдында тұрады, going to do толық.'},
      {t:'tr', ru:'Мы собираемся покрасить дом летом.', kk:'Біз жазда үйді боямақпыз.', opts:['We are going to painting the house in summer.','We are going to paint the house in summer.','We is going to paint the house in summer.'], a:1, why:'После going to глагол без -ing, а с we — are.', whyKk:'going to-дан кейін етістік -ing-сіз, ал we-мен — are.'},
      {t:'tr', ru:'Я не собираюсь продавать велосипед.', kk:'Мен велосипедімді сатпақшы емеспін.', opts:['I don’t going to sell my bike.','I amn’t going to sell my bike.','I’m not going to sell my bike.'], a:2, why:'С I отрицание am not, коротко I’m not. Amn’t не бывает.', whyKk:'I-мен болымсызы am not, қысқаша I’m not. Amn’t деген жоқ.'},
      {t:'tr', ru:'Он собирается учить японский.', kk:'Ол жапон тілін үйренбекші.', opts:['He is going to learn Japanese.','He are going to learn Japanese.','He going to learn Japanese.'], a:0, why:'С he ставим is: he is going to learn.', whyKk:'he-мен is тұрады: he is going to learn.'},
      {t:'choice', q:'My parents ___ going to buy a new car.', opts:['is','are','do'], a:1, why:'Parents — это they, значит are.', whyKk:'Parents — олар (they), сондықтан are.'},
      {t:'choice', q:'She has bought some paint. She is going to ___ her room.', opts:['painting','paints','paint'], a:2, why:'После going to глагол в начальной форме: paint.', whyKk:'going to-дан кейін етістік бастапқы формада: paint.'},
      {t:'choice', q:'Do you have any ___ for the weekend? — Yes, I’m going to visit my aunt.', opts:['plans','clouds','discounts'], a:0, why:'Спрашивают, что ты задумал: plans, «планы».', whyKk:'Не ойлағаныңды сұрап тұр: plans, «жоспарлар».'},
      {t:'order', ru:'Мы собираемся продать нашу старую машину.', kk:'Біз ескі көлігімізді сатпақпыз.', words:['We','are','going','to','sell','our','old','car'], a:'We are going to sell our old car'},
      {t:'order', ru:'Ты собираешься учиться водить?', kk:'Көлік жүргізуді үйренбексің бе?', words:['Are','you','going','to','learn','to','drive'], a:'Are you going to learn to drive'}
    ]
  },
  p6: {
    words: [
      {en:'arrive', ru:'приехать, прибыть', kk:'келу, жету', ex:'Our guests are arriving at 6 PM.', g:'act'},
      {en:'dentist', ru:'стоматолог', kk:'тіс дәрігері', ex:'I am seeing the dentist on Monday.', g:'thing'},
      {en:'party', ru:'вечеринка', kk:'кеш, той', ex:'We are having a party on Saturday.', g:'thing'},
      {en:'concert', ru:'концерт', kk:'концерт', ex:'Are you coming to the concert on Friday?', g:'thing'},
      {en:'come', ru:'прийти, приехать', kk:'келу', ex:'Is she coming to dinner tonight?', g:'act'},
      {en:'next week', ru:'на следующей неделе', kk:'келесі аптада', ex:'My parents are visiting us next week.', g:'time'},
      {en:'airport', ru:'аэропорт', kk:'әуежай', ex:'I am going to the airport at 5 AM tomorrow.', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['I meeting Aliya at 6 PM tomorrow.','I’m meeting Aliya at 6 PM tomorrow.','I’m meet Aliya at 6 PM tomorrow.'], a:1, why:'Встреча уже назначена: am + глагол с -ing, нужны обе части.', whyKk:'Кездесу белгіленіп қойған: am + -ing жалғанған етістік, екеуі де керек.'},
      {t:'fix', opts:['We are flying to Astana next week.','We flying to Astana next week.','We are fly to Astana next week.'], a:0, why:'Билеты куплены: are + flying.', whyKk:'Билет алынған: are + flying.'},
      {t:'fix', opts:['Is your parents coming to the party?','Do your parents coming to the party?','Are your parents coming to the party?'], a:2, why:'Parents — это they, поэтому вопрос с are.', whyKk:'Parents — олар (they), сондықтан сұрақ are-мен.'},
      {t:'fix', opts:['She isn’t coming to the concert tonight.','She doesn’t coming to the concert tonight.','She not coming to the concert tonight.'], a:0, why:'Отрицание с she — isn’t + -ing. Doesn’t с -ing не ставят.', whyKk:'she-мен болымсызы — isn’t + -ing. -ing формасымен doesn’t қойылмайды.'},
      {t:'fix', opts:['What time is the guests arriving?','What time are the guests arriving?','What time do the guests arriving?'], a:1, why:'Guests — это they, с ними are + -ing.', whyKk:'Guests — олар (they), онымен are + -ing.'},
      {t:'tr', ru:'В понедельник я иду к стоматологу.', kk:'Дүйсенбіде тіс дәрігеріне барамын.', opts:['I going to the dentist on Monday.','I am go to the dentist on Monday.','I am going to the dentist on Monday.'], a:2, why:'Запись к врачу уже есть — am going, и время названо: on Monday.', whyKk:'Дәрігерге жазылып қойғансың — am going, уақыты да аталған: on Monday.'},
      {t:'tr', ru:'Наши гости приезжают завтра.', kk:'Қонақтарымыз ертең келеді.', opts:['Our guests are arriving tomorrow.','Our guests is arriving tomorrow.','Our guests arriving tomorrow.'], a:0, why:'Приезд уже договорён: are arriving. С guests нужен are.', whyKk:'Келетіні келісілген: are arriving. guests-пен are керек.'},
      {t:'tr', ru:'Ты придёшь на вечеринку в субботу?', kk:'Сенбідегі кешке келесің бе?', opts:['Do you coming to the party on Saturday?','Are you coming to the party on Saturday?','You are come to the party on Saturday?'], a:1, why:'Вопрос: are перед you, глагол с -ing.', whyKk:'Сұрақ: are you-дің алдында, етістік -ing-пен.'},
      {t:'tr', ru:'Мы не едем в аэропорт сегодня вечером.', kk:'Бүгін кешке әуежайға бармаймыз.', opts:['We don’t going to the airport tonight.','We isn’t going to the airport tonight.','We aren’t going to the airport tonight.'], a:2, why:'С we отрицание aren’t + -ing.', whyKk:'we-мен болымсызы aren’t + -ing.'},
      {t:'tr', ru:'Мы устраиваем вечеринку на следующей неделе.', kk:'Келесі аптада кеш өткіземіз.', opts:['We are having a party next week.','We are have a party next week.','We having a party next week.'], a:0, why:'Всё уже решено: are having, и время названо — next week.', whyKk:'Бәрі шешілген: are having, уақыты да аталған — next week.'},
      {t:'choice', q:'My sister ___ to the concert on Friday. She has a ticket.', opts:['are going','is going','go'], a:1, why:'Билет уже есть, а sister — это she: is going.', whyKk:'Билеті бар, ал sister — ол (she): is going.'},
      {t:'choice', q:'I’m meeting Dana ___. We agreed yesterday.', opts:['ago','last week','next week'], a:2, why:'Встреча в будущем, поэтому next week. Ago и last week говорят о прошлом.', whyKk:'Кездесу болашақта, сондықтан next week. Ago мен last week өткенді айтады.'},
      {t:'choice', q:'What time ___ your train leaving?', opts:['is','are','does'], a:0, why:'Train — это it, поэтому is.', whyKk:'Train — ол (it), сондықтан is.'},
      {t:'order', ru:'Мой брат приезжает в пятницу.', kk:'Ағам жұмада келеді.', words:['My','brother','is','arriving','on','Friday'], a:'My brother is arriving on Friday'},
      {t:'order', ru:'Ты идёшь на концерт сегодня вечером?', kk:'Бүгін кешке концертке барасың ба?', words:['Are','you','going','to','the','concert','tonight'], a:'Are you going to the concert tonight'}
    ]
  },
  p7: {
    words: [
      {en:'law', ru:'закон', kk:'заң', ex:'Everyone has to obey the law.', g:'thing'},
      {en:'helmet', ru:'шлем', kk:'дулыға', ex:'You must wear a helmet on a motorbike.', g:'thing'},
      {en:'seat belt', ru:'ремень безопасности', kk:'қауіпсіздік белдігі', ex:'You have to wear a seat belt in a car.', g:'thing'},
      {en:'passport', ru:'паспорт', kk:'төлқұжат', ex:'You have to show your passport at the airport.', g:'thing'},
      {en:'quiet', ru:'тихий, тихо', kk:'тыныш', ex:'You must be quiet in the library.', g:'sign'},
      {en:'necessary', ru:'необходимый, нужный', kk:'қажет, қажетті', ex:'It isn’t necessary, so you don’t have to do it.', g:'sign'},
      {en:'stop', ru:'остановиться', kk:'тоқтау', ex:'Drivers have to stop at a red light.', g:'act'}
    ],
    more: [
      {t:'fix', opts:['He have to wear a helmet at work.','He has to wear a helmet at work.','He must to wear a helmet at work.'], a:1, why:'С he — has to. А после must to не ставят.', whyKk:'he-мен — has to. Ал must-тан кейін to қойылмайды.'},
      {t:'fix', opts:['You mustn’t talk here. Be quiet.','You don’t have to talk here. Be quiet.','You haven’t to talk here. Be quiet.'], a:0, why:'Просят тишины — это запрет: mustn’t. Don’t have to значило бы «можешь не говорить, как хочешь».', whyKk:'Тыныштық сұрап тұр — бұл тыйым: mustn’t. Don’t have to «сөйлемесең де болады, өзің біл» деген мағына берер еді.'},
      {t:'fix', opts:['Last year we must show our passports.','Last year we have to show our passports.','Last year we had to show our passports.'], a:2, why:'Last year — прошлое, а у must прошедшего нет: had to.', whyKk:'Last year — өткен шақ, ал must-тың өткен шағы жоқ: had to.'},
      {t:'fix', opts:['Does she have to work on Saturday?','Does she has to work on Saturday?','Has she to work on Saturday?'], a:0, why:'В вопросе does уже показывает she, поэтому have без -s.', whyKk:'Сұрақта does she-ні көрсетіп тұр, сондықтан have -s-сіз.'},
      {t:'fix', opts:['You mustn’t come tomorrow. It isn’t necessary.','You don’t have to come tomorrow. It isn’t necessary.','You haven’t to come tomorrow. It isn’t necessary.'], a:1, why:'Приходить не запрещено, просто не нужно: don’t have to.', whyKk:'Келуге тыйым жоқ, жай қажеті жоқ: don’t have to.'},
      {t:'tr', ru:'В машине надо пристёгиваться ремнём.', kk:'Көлікте қауіпсіздік белдігін тағу керек.', opts:['You must to wear a seat belt in the car.','You has to wear a seat belt in the car.','You have to wear a seat belt in the car.'], a:2, why:'Этого требует закон: have to, с you без -s.', whyKk:'Мұны заң талап етеді: have to, you-мен -s жалғанбайды.'},
      {t:'tr', ru:'Нельзя кататься на велосипеде без шлема.', kk:'Велосипедті дулығасыз тебуге болмайды.', opts:['You mustn’t ride a bike without a helmet.','You don’t have to ride a bike without a helmet.','You mustn’t to ride a bike without a helmet.'], a:0, why:'«Нельзя» — mustn’t, и глагол идёт сразу, без to.', whyKk:'«Болмайды» — mustn’t, етістік одан кейін бірден, to-сыз келеді.'},
      {t:'tr', ru:'Вчера ей пришлось ждать два часа.', kk:'Кеше ол екі сағат күтуге мәжбүр болды.', opts:['Yesterday she must wait for two hours.','Yesterday she had to wait for two hours.','Yesterday she has to wait for two hours.'], a:1, why:'«Пришлось» в прошлом — had to.', whyKk:'Өткен шақтағы «мәжбүр болды» — had to.'},
      {t:'tr', ru:'Мне правда надо бросить курить.', kk:'Маған шынымен шылымды тастау керек.', opts:['I really must to stop smoking.','I really musts stop smoking.','I really must stop smoking.'], a:2, why:'Человек решил сам — must, и глагол сразу после него: must stop.', whyKk:'Адам өзі шешті — must, етістік одан кейін бірден: must stop.'},
      {t:'tr', ru:'Нам не нужно брать паспорта.', kk:'Бізге төлқұжат алудың қажеті жоқ.', opts:['We don’t have to take our passports.','We mustn’t take our passports.','We doesn’t have to take our passports.'], a:0, why:'«Не нужно» — don’t have to. Mustn’t значило бы «запрещено».', whyKk:'«Қажеті жоқ» — don’t have to. Mustn’t «тыйым салынған» деген мағына берер еді.'},
      {t:'choice', q:'All drivers ___ stop at a red light. It’s the law.', opts:['has to','have to','had'], a:1, why:'Требует закон, а drivers — много людей: have to.', whyKk:'Заң талап етеді, ал drivers — көп адам: have to.'},
      {t:'choice', q:'You ___ shout in the library. People are reading.', opts:['don’t have to','must','mustn’t'], a:2, why:'Кричать в библиотеке запрещено: mustn’t.', whyKk:'Кітапханада айқайлауға тыйым салынған: mustn’t.'},
      {t:'choice', q:'It isn’t ___ to bring food. We have a lot.', opts:['necessary','quiet','late'], a:0, why:'Еды много, брать её не нужно: necessary, «необходимо».', whyKk:'Тамақ көп, әкелудің қажеті жоқ: necessary, «қажет».'},
      {t:'order', ru:'Ты должен носить шлем.', kk:'Сен дулыға киюің керек.', words:['You','have','to','wear','a','helmet'], a:'You have to wear a helmet'},
      {t:'order', ru:'Нам не нужно было останавливаться.', kk:'Бізге тоқтаудың қажеті болмады.', words:['We','didn’t','have','to','stop'], a:'We didn’t have to stop'}
    ]
  },
  p8: {
    words: [
      {en:'exercise', ru:'заниматься спортом', kk:'жаттығу жасау, спортпен айналысу', ex:'You should exercise three times a week.', g:'act'},
      {en:'healthy', ru:'здоровый, полезный', kk:'пайдалы, сау', ex:'You should eat more healthy food.', g:'sign'},
      {en:'medicine', ru:'лекарство', kk:'дәрі', ex:'You should take this medicine twice a day.', g:'thing'},
      {en:'cold', ru:'простуда', kk:'тұмау', ex:'You have a cold, so you should stay in bed.', g:'thing'},
      {en:'suggest', ru:'предложить, посоветовать', kk:'ұсыну', ex:'What do you suggest? Should I call him?', g:'act'},
      {en:'idea', ru:'идея, мысль', kk:'ой, идея', ex:'That’s a good idea. You should try it.', g:'thing'},
      {en:'fruit', ru:'фрукты', kk:'жеміс', ex:'Children should eat more fruit.', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['You should to eat more fruit.','You should eat more fruit.','You should eating more fruit.'], a:1, why:'После should глагол идёт сразу, без to и без -ing.', whyKk:'should-тан кейін етістік бірден келеді, to-сыз және -ing-сіз.'},
      {t:'fix', opts:['He shouldn’t eat so much sugar.','He doesn’t should eat so much sugar.','He shouldn’t eats so much sugar.'], a:0, why:'«Не стоит» — shouldn’t, и глагол без -s.', whyKk:'«Істемеген жөн» — shouldn’t, етістікке -s жалғанбайды.'},
      {t:'fix', opts:['Do I should take this medicine?','Should I to take this medicine?','Should I take this medicine?'], a:2, why:'Совета просят так: Should I + глагол. Do с should не нужен.', whyKk:'Кеңесті былай сұрайды: Should I + етістік. should-пен do керек емес.'},
      {t:'fix', opts:['She should exercise more often.','She shoulds exercise more often.','She should exercises more often.'], a:0, why:'Should одинаковое для всех, и глагол после него без -s.', whyKk:'Should барлық жақта бірдей, одан кейінгі етістікке -s жалғанбайды.'},
      {t:'fix', opts:['What should we doing now?','What should we do now?','What we should do now?'], a:1, why:'В вопросе should встаёт перед we, а глагол в начальной форме.', whyKk:'Сұрақта should we-дің алдына шығады, етістік бастапқы формада.'},
      {t:'tr', ru:'Тебе стоит больше заниматься спортом.', kk:'Спортпен көбірек айналысқаның жөн.', opts:['You should to exercise more.','You should exercising more.','You should exercise more.'], a:2, why:'Это совет: should + глагол в начальной форме.', whyKk:'Бұл — кеңес: should + бастапқы формадағы етістік.'},
      {t:'tr', ru:'При простуде не стоит пить холодную воду.', kk:'Тұмау болғанда суық су ішпеген жөн.', opts:['You shouldn’t drink cold water when you have a cold.','You don’t should drink cold water when you have a cold.','You shouldn’t to drink cold water when you have a cold.'], a:0, why:'«Не стоит» — shouldn’t, и глагол сразу: shouldn’t drink.', whyKk:'«Істемеген жөн» — shouldn’t, етістік бірден: shouldn’t drink.'},
      {t:'tr', ru:'Что посоветуешь? Мне стоит ему позвонить?', kk:'Не ұсынасың? Оған қоңырау шалғаным жөн бе?', opts:['What do you suggest? Do I should call him?','What do you suggest? Should I call him?','What do you suggest? Should I calling him?'], a:1, why:'Просишь совета: Should I + глагол в начальной форме.', whyKk:'Кеңес сұрайсың: Should I + бастапқы формадағы етістік.'},
      {t:'tr', ru:'Посылка должна прийти завтра.', kk:'Сәлемдеме ертең келуі тиіс.', opts:['The parcel should arrives tomorrow.','The parcel should to arrive tomorrow.','The parcel should arrive tomorrow.'], a:2, why:'Ждём по логике или по расписанию — should + глагол без -s.', whyKk:'Логика не кесте бойынша күтеміз — should + -s-сіз етістік.'},
      {t:'tr', ru:'Как думаешь, нам стоит пойти к врачу?', kk:'Қалай ойлайсың, дәрігерге барғанымыз жөн бе?', opts:['Do you think we should go to the doctor?','Do you think we should going to the doctor?','Do you think should we go to the doctor?'], a:0, why:'После do you think обычный порядок слов: we should go.', whyKk:'do you think-тен кейін сөз тәртібі қалыпты: we should go.'},
      {t:'choice', q:'You look pale. You ___ see a doctor.', opts:['shouldn’t','should','don’t should'], a:1, why:'Советуем сходить к врачу: should.', whyKk:'Дәрігерге баруға кеңес береміз: should.'},
      {t:'choice', q:'Fast food isn’t ___. You shouldn’t eat it every day.', opts:['tired','thirsty','healthy'], a:2, why:'Фастфуд вредный, то есть не healthy.', whyKk:'Фастфуд пайдасыз, яғни healthy емес.'},
      {t:'choice', q:'___ I take this medicine before or after dinner?', opts:['Should','Do','Am'], a:0, why:'Просишь совета: Should I take. Do и am с take так не работают.', whyKk:'Кеңес сұрайсың: Should I take. Do мен am take-пен бұлай келмейді.'},
      {t:'order', ru:'Тебе стоит пить это лекарство.', kk:'Бұл дәріні ішкенің жөн.', words:['You','should','take','this','medicine'], a:'You should take this medicine'},
      {t:'order', ru:'Нам не стоит есть так много сахара.', kk:'Бізге мұнша көп қант жемеген жөн.', words:['We','shouldn’t','eat','so','much','sugar'], a:'We shouldn’t eat so much sugar'}
    ]
  },
  p9: {
    words: [
      {en:'climate', ru:'климат', kk:'климат', ex:'It is hard to get used to a new climate.', g:'thing'},
      {en:'language', ru:'язык', kk:'тіл', ex:'She is getting used to speaking a new language.', g:'thing'},
      {en:'city', ru:'город', kk:'қала', ex:'I can’t get used to life in a big city.', g:'thing'},
      {en:'strange', ru:'странный, непривычный', kk:'біртүрлі, оғаш', ex:'At first the food seemed strange to me.', g:'sign'},
      {en:'difficult', ru:'трудный', kk:'қиын', ex:'It was difficult to get used to the new job.', g:'sign'},
      {en:'at first', ru:'сначала', kk:'алғашында, басында', ex:'At first I didn’t like it, but I got used to it.', g:'time'},
      {en:'traffic', ru:'движение на дороге, пробки', kk:'көлік қозғалысы, кептеліс', ex:'He is getting used to the heavy traffic.', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['I’m getting used to live in a big city.','I’m getting used to living in a big city.','I’m get used to living in a big city.'], a:1, why:'После get used to глагол с -ing: living. И после am нужен getting.', whyKk:'get used to-дан кейін етістік -ing-пен: living. am-нен кейін getting тұруы керек.'},
      {t:'fix', opts:['She got used to the climate quickly.','She get used to the climate quickly.','She was got used to the climate quickly.'], a:0, why:'Привыкание закончилось в прошлом: got used to, без was.', whyKk:'Үйрену өткенде аяқталды: got used to, was-сыз.'},
      {t:'fix', opts:['Did you got used to the traffic?','Were you get used to the traffic?','Did you get used to the traffic?'], a:2, why:'Вопрос о прошлом через did, а get остаётся в начальной форме.', whyKk:'Өткен шақтағы сұрақ did арқылы, get бастапқы формада қалады.'},
      {t:'fix', opts:['You will get used to speaking English.','You will get used to speak English.','You will getting used to speaking English.'], a:0, why:'Время показывает will get, а после to глагол с -ing.', whyKk:'Шақты will get көрсетеді, ал to-дан кейін етістік -ing-пен.'},
      {t:'fix', opts:['We didn’t got used to the noise.','We didn’t get used to the noise.','We weren’t get used to the noise.'], a:1, why:'Отрицание через didn’t, а get не меняется.', whyKk:'Болымсызы didn’t арқылы, ал get өзгермейді.'},
      {t:'tr', ru:'Сначала мне было трудно, но я привык.', kk:'Басында маған қиын болды, бірақ үйреніп кеттім.', opts:['At first it was difficult, but I used to it.','At first it was difficult, but I get used to it.','At first it was difficult, but I got used to it.'], a:2, why:'Уже привык, в прошлом: got used to. Used to без get значит «раньше бывало».', whyKk:'Үйреніп қойдым, өткенде: got used to. get-сіз used to «бұрын болатын» дегенді білдіреді.'},
      {t:'tr', ru:'Я привыкаю говорить на новом языке.', kk:'Мен жаңа тілде сөйлеуге үйреніп жатырмын.', opts:['I am getting used to speaking a new language.','I am getting used to speak a new language.','I used to speak a new language.'], a:0, why:'Привыкаю сейчас: am getting used to + -ing.', whyKk:'Қазір үйреніп жатырмын: am getting used to + -ing.'},
      {t:'tr', ru:'Раньше я жил в деревне.', kk:'Мен бұрын ауылда тұратынмын.', opts:['I got used to living in a village.','I used to live in a village.','I used to living in a village.'], a:1, why:'Раньше было, теперь нет — used to + глагол в начальной форме, без get.', whyKk:'Бұрын болған, қазір жоқ — get-сіз used to + бастапқы формадағы етістік.'},
      {t:'tr', ru:'Ты привыкнешь к климату.', kk:'Климатқа үйреніп кетесің.', opts:['You will used to the climate.','You will getting used to the climate.','You will get used to the climate.'], a:2, why:'В будущем меняется только get: will get used to.', whyKk:'Болашақта тек get өзгереді: will get used to.'},
      {t:'tr', ru:'Она не может привыкнуть к пробкам.', kk:'Ол кептеліске үйрене алмай жүр.', opts:['She can’t get used to the traffic.','She can’t gets used to the traffic.','She can’t used to the traffic.'], a:0, why:'После can’t идёт get в начальной форме: can’t get used to.', whyKk:'can’t-тен кейін бастапқы формадағы get келеді: can’t get used to.'},
      {t:'choice', q:'My grandmother is slowly getting used to ___ a smartphone.', opts:['use','using','used'], a:1, why:'После get used to глагол с -ing: using.', whyKk:'get used to-дан кейін етістік -ing-пен: using.'},
      {t:'choice', q:'Last year we moved to the north, and we quickly ___ used to the cold.', opts:['get','getting','got'], a:2, why:'Last year — прошлое: got used to.', whyKk:'Last year — өткен шақ: got used to.'},
      {t:'choice', q:'Everything was new and ___ at first.', opts:['strange','spicy','alone'], a:0, why:'Всё было новым и непривычным: strange.', whyKk:'Бәрі жаңа әрі біртүрлі болды: strange.'},
      {t:'order', ru:'Я привыкаю к большому городу.', kk:'Мен үлкен қалаға үйреніп жатырмын.', words:['I','am','getting','used','to','the','big','city'], a:'I am getting used to the big city'},
      {t:'order', ru:'Она не привыкла к климату.', kk:'Ол климатқа үйренбеді.', words:['She','didn’t','get','used','to','the','climate'], a:'She didn’t get used to the climate'}
    ]
  },
  p10: {
    words: [
      {en:'a lot of', ru:'много', kk:'көп', ex:'We have a lot of cheese.', g:'word'},
      {en:'much', ru:'много (того, что не считают)', kk:'көп (саналмайтын затқа)', ex:'We don’t have much time.', g:'word'},
      {en:'many', ru:'много (того, что считают)', kk:'көп (саналатын затқа)', ex:'How many eggs do you need?', g:'word'},
      {en:'some', ru:'немного, несколько', kk:'біраз, аздап', ex:'Would you like some tea?', g:'word'},
      {en:'egg', ru:'яйцо', kk:'жұмыртқа', ex:'There are only a few eggs left.', g:'thing'},
      {en:'cheese', ru:'сыр', kk:'ірімшік', ex:'Is there any cheese in the fridge?', g:'thing'},
      {en:'bottle', ru:'бутылка', kk:'бөтелке', ex:'I need two bottles of water.', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['How much apples do we need?','How many apples do we need?','How many apple do we need?'], a:1, why:'Яблоки считают поштучно: how many + apples.', whyKk:'Алманы данамен санайды: how many + apples.'},
      {t:'fix', opts:['There isn’t much cheese left.','There isn’t many cheese left.','There aren’t much cheese left.'], a:0, why:'Сыр не считают: isn’t much.', whyKk:'Ірімшік саналмайды: isn’t much.'},
      {t:'fix', opts:['I have a little friends here.','I have a few friend here.','I have a few friends here.'], a:2, why:'Друзей считают: a few + friends во множественном числе.', whyKk:'Достар саналады: a few + көпше түрдегі friends.'},
      {t:'fix', opts:['There is a little juice in the bottle.','There is a few juice in the bottle.','There are a little juice in the bottle.'], a:0, why:'Сок не считают: a little и is.', whyKk:'Шырын саналмайды: a little және is.'},
      {t:'fix', opts:['We don’t have some bread.','We don’t have any bread.','We don’t have many bread.'], a:1, why:'В отрицании any, а хлеб не считают, поэтому не many.', whyKk:'Болымсыз сөйлемде any, ал нан саналмайды, сондықтан many емес.'},
      {t:'tr', ru:'В бутылке много воды.', kk:'Бөтелкеде су көп.', opts:['There are many water in the bottle.','There is many water in the bottle.','There is a lot of water in the bottle.'], a:2, why:'Воду не считают, many не подходит. A lot of годится для всего.', whyKk:'Су саналмайды, many келмейді. A lot of бәріне жарайды.'},
      {t:'tr', ru:'У меня мало времени.', kk:'Менің уақытым аз.', opts:['I have little time.','I have a few time.','I have few time.'], a:0, why:'Время не считают. «Мало, не хватает» — это little без a.', whyKk:'Уақыт саналмайды, ал «аз, жетпейді» — a-сыз little.'},
      {t:'tr', ru:'Хочешь немного сыра?', kk:'Аздап ірімшік жейсің бе?', opts:['Would you like a few cheese?','Would you like some cheese?','Would you like many cheese?'], a:1, why:'Когда предлагаешь — some. A few и many с сыром не идут: его не считают.', whyKk:'Ұсынғанда — some. A few мен many ірімшікпен келмейді: ол саналмайды.'},
      {t:'tr', ru:'Сколько бутылок воды тебе нужно?', kk:'Саған неше бөтелке су керек?', opts:['How much bottles of water do you need?','How many bottle of water do you need?','How many bottles of water do you need?'], a:2, why:'Бутылки считают: how many bottles.', whyKk:'Бөтелкелер саналады: how many bottles.'},
      {t:'tr', ru:'На вечеринке было мало людей.', kk:'Кеште адам аз болды.', opts:['There were few people at the party.','There was a little people at the party.','There were much people at the party.'], a:0, why:'Людей считают, а «мало» — few без a.', whyKk:'Адамдар саналады, ал «аз» — a-сыз few.'},
      {t:'choice', q:'I can’t buy it. I don’t have ___ money.', opts:['many','much','a few'], a:1, why:'Money в английском не считают, в отрицании — much.', whyKk:'Ағылшында money саналмайды, болымсыз сөйлемде — much.'},
      {t:'choice', q:'Are there ___ eggs in the fridge?', opts:['much','a little','any'], a:2, why:'В вопросе ставят any, а яйца считают, поэтому не much.', whyKk:'Сұрақта any қойылады, ал жұмыртқа саналады, сондықтан much емес.'},
      {t:'choice', q:'There is ___ cheese in the fridge. Let’s make sandwiches.', opts:['some','many','a few'], a:0, why:'Утверждение, сыр не считают: some.', whyKk:'Хабарлы сөйлем, ірімшік саналмайды: some.'},
      {t:'order', ru:'У нас много сыра.', kk:'Бізде ірімшік көп.', words:['We','have','a','lot','of','cheese'], a:'We have a lot of cheese'},
      {t:'order', ru:'Сколько у тебя бутылок?', kk:'Сенде неше бөтелке бар?', words:['How','many','bottles','do','you','have'], a:'How many bottles do you have'}
    ]
  },
  p11: {
    words: [
      {en:'but', ru:'но', kk:'бірақ', ex:'I was tired, but I finished the work.', g:'word'},
      {en:'cheap', ru:'дешёвый', kk:'арзан', ex:'The bag was cheap, so I bought two.', g:'sign'},
      {en:'decide', ru:'решить', kk:'шешу', ex:'It was cold, so we decided to stay at home.', g:'act'},
      {en:'busy', ru:'занятой', kk:'бос емес', ex:'Although she was busy, she helped me.', g:'sign'},
      {en:'hungry', ru:'голодный', kk:'аш, қарны ашқан', ex:'The children were hungry because they didn’t have lunch.', g:'sign'},
      {en:'still', ru:'всё равно, всё же', kk:'бәрібір, сонда да', ex:'Although it was raining, we still went out.', g:'word'},
      {en:'reason', ru:'причина', kk:'себеп', ex:'What was the reason for the accident?', g:'thing'}
    ],
    more: [
      {t:'fix', opts:['However it was cold, we went swimming.','Although it was cold, we went swimming.','Although it was cold, so we went swimming.'], a:1, why:'Обе части в одном предложении и спорят друг с другом — although. However начинает новое предложение.', whyKk:'Екі бөлік бір сөйлемде, бір-біріне қайшы — although. However жаңа сөйлемді бастайды.'},
      {t:'fix', opts:['I was hungry, so I made a sandwich.','I was hungry, because I made a sandwich.','I was hungry, however I made a sandwich.'], a:0, why:'Голод — причина, бутерброд — то, что из неё вышло: so.', whyKk:'Аштық — себеп, бутерброд — одан шыққан нәтиже: so.'},
      {t:'fix', opts:['The bag was cheap. Although, I didn’t buy it.','The bag was cheap. Because I didn’t buy it.','The bag was cheap. However, I didn’t buy it.'], a:2, why:'Новое предложение, мысль наперекор, после слова запятая — However.', whyKk:'Жаңа сөйлем, ой қарама-қайшы, сөзден кейін үтір — However.'},
      {t:'fix', opts:['I didn’t call you because I was busy.','I didn’t call you so I was busy.','I didn’t call you however I was busy.'], a:0, why:'Занятость — причина, поэтому because.', whyKk:'Бос болмау — себеп, сондықтан because.'},
      {t:'fix', opts:['Although he was ill, but he went to work.','Although he was ill, he went to work.','Although he was ill, so he went to work.'], a:1, why:'С although вторую часть не начинают с but или so: одного слова хватает.', whyKk:'although бар сөйлемде екінші бөлік but не so-мен басталмайды: бір сөз жеткілікті.'},
      {t:'tr', ru:'Я был голоден, поэтому заказал пиццу.', kk:'Қарным ашты, сондықтан пиццаға тапсырыс бердім.', opts:['I was hungry because I ordered a pizza.','I was hungry, although I ordered a pizza.','I was hungry, so I ordered a pizza.'], a:2, why:'«Поэтому» — so, оно вводит результат.', whyKk:'«Сондықтан» — so, ол нәтижені енгізеді.'},
      {t:'tr', ru:'Хотя билеты были дешёвыми, мы не пошли.', kk:'Билеттер арзан болса да, біз бармадық.', opts:['Although the tickets were cheap, we didn’t go.','Because the tickets were cheap, we didn’t go.','However the tickets were cheap, we didn’t go.'], a:0, why:'«Хотя» в начале предложения — although.', whyKk:'Сөйлем басындағы «болса да» — although.'},
      {t:'tr', ru:'Мы решили остаться, потому что шёл снег.', kk:'Қар жауып тұрғандықтан, қалуды шештік.', opts:['We decided to stay, so it was snowing.','We decided to stay because it was snowing.','We decided to stay, however it was snowing.'], a:1, why:'«Потому что» — because, оно называет причину.', whyKk:'«Себебі» — because, ол себепті атайды.'},
      {t:'tr', ru:'Он был занят. Однако он мне помог.', kk:'Ол бос емес еді. Дегенмен маған көмектесті.', opts:['He was busy. Although, he helped me.','He was busy. So, he helped me.','He was busy. However, he helped me.'], a:2, why:'«Однако» в начале нового предложения — However с запятой.', whyKk:'Жаңа сөйлем басындағы «дегенмен» — үтірмен келетін However.'},
      {t:'tr', ru:'Шёл дождь, но мы всё равно пошли гулять.', kk:'Жаңбыр жауып тұрды, бірақ біз бәрібір серуенге шықтық.', opts:['It was raining, but we still went for a walk.','It was raining, because we still went for a walk.','It was raining, so we still went for a walk.'], a:0, why:'Мысль идёт наперекор: but и still, «но всё равно».', whyKk:'Ой қарама-қайшы: but пен still, «бірақ бәрібір».'},
      {t:'choice', q:'He didn’t eat ___ he wasn’t hungry.', opts:['so','because','however'], a:1, why:'Не был голоден — это причина: because.', whyKk:'Қарны ашпаған — бұл себеп: because.'},
      {t:'choice', q:'The phone was cheap. ___, it broke after a week.', opts:['Although','Because','However'], a:2, why:'Новое предложение, неожиданный поворот и запятая — However.', whyKk:'Жаңа сөйлем, күтпеген бетбұрыс және үтір — However.'},
      {t:'choice', q:'___ she was busy, she answered my message.', opts:['Although','However','So'], a:0, why:'Была занята, но ответила, и обе части в одном предложении — although.', whyKk:'Бос болмаса да жауап берді, екі бөлік бір сөйлемде — although.'},
      {t:'order', ru:'Я не позвонил, потому что был занят.', kk:'Бос болмағандықтан қоңырау шалмадым.', words:['I','didn’t','call','because','I','was','busy'], a:'I didn’t call because I was busy'},
      {t:'order', ru:'Он был голоден, поэтому пообедал.', kk:'Оның қарны ашты, сондықтан түскі ас ішті.', words:['He','was','hungry','so','he','had','lunch'], a:'He was hungry so he had lunch'}
    ]
  },
  p12: {
    words: [
      {en:'for', ru:'в течение (о сроке)', kk:'бойы (мерзім)', ex:'I have lived here for five years.', g:'word'},
      {en:'key', ru:'ключ', kk:'кілт', ex:'He has lost his keys again.', g:'thing'},
      {en:'finish', ru:'закончить', kk:'бітіру, аяқтау', ex:'I have just finished my homework.', g:'act'},
      {en:'try', ru:'попробовать', kk:'байқап көру, татып көру', ex:'Have you ever tried sushi?', g:'act'},
      {en:'recently', ru:'недавно', kk:'жақында', ex:'I have recently started a new job.', g:'time'},
      {en:'country', ru:'страна', kk:'ел', ex:'How many countries have you visited?', g:'thing'},
      {en:'once', ru:'один раз, однажды', kk:'бір рет', ex:'I have been to Paris once.', g:'word'}
    ],
    more: [
      {t:'fix', opts:['I have finish my homework.','I have finished my homework.','I has finished my homework.'], a:1, why:'Have + третья форма: finished. С I — have.', whyKk:'Have + үшінші форма: finished. I-мен — have.'},
      {t:'fix', opts:['Have you ever tried sushi?','Did you ever tried sushi?','Have you ever try sushi?'], a:0, why:'Вопрос про опыт: Have you ever + третья форма tried.', whyKk:'Тәжірибе туралы сұрақ: Have you ever + үшінші форма tried.'},
      {t:'fix', opts:['She has visited Turkey last summer.','She have visited Turkey last summer.','She visited Turkey last summer.'], a:2, why:'Last summer — точное время, с ним Past Simple: visited.', whyKk:'Last summer — нақты уақыт, онымен Past Simple: visited.'},
      {t:'fix', opts:['We have lived here for ten years.','We have lived here since ten years.','We live here for ten years.'], a:0, why:'Срок называет for. И всё тянется до сих пор — have lived.', whyKk:'Мерзімді for атайды. Әлі жалғасып жатыр — have lived.'},
      {t:'fix', opts:['They didn’t finished yet.','They haven’t finished yet.','They haven’t finish yet.'], a:1, why:'«Ещё не» — haven’t + третья форма и yet в конце.', whyKk:'«Әлі бітірген жоқ» — haven’t + үшінші форма, соңында yet.'},
      {t:'tr', ru:'Я был в Японии один раз.', kk:'Мен Жапонияда бір рет болғанмын.', opts:['I have be to Japan once.','I has been to Japan once.','I have been to Japan once.'], a:2, why:'Это опыт: have been, третья форма от be.', whyKk:'Бұл — тәжірибе: have been, be-нің үшінші формасы.'},
      {t:'tr', ru:'Он недавно нашёл новую работу.', kk:'Ол жақында жаңа жұмыс тапты.', opts:['He has recently found a new job.','He has recently find a new job.','He have recently found a new job.'], a:0, why:'С he — has, а дальше третья форма found.', whyKk:'he-мен — has, одан кейін үшінші форма found.'},
      {t:'tr', ru:'В скольких странах ты побывал?', kk:'Сен неше елде болдың?', opts:['How many countries did you have visited?','How many countries have you visited?','How many countries you have visited?'], a:1, why:'В вопросе have встаёт перед you, дальше третья форма.', whyKk:'Сұрақта have you-дің алдына шығады, одан кейін үшінші форма.'},
      {t:'tr', ru:'Я не видел его с понедельника.', kk:'Мен оны дүйсенбіден бері көрген жоқпын.', opts:['I didn’t see him since Monday.','I haven’t seen him for Monday.','I haven’t seen him since Monday.'], a:2, why:'Monday — момент начала, поэтому since. И это тянется до сих пор — haven’t seen.', whyKk:'Monday — басталған сәт, сондықтан since. Әлі жалғасып жатыр — haven’t seen.'},
      {t:'tr', ru:'Ты уже нашёл ключи?', kk:'Кілттеріңді тауып алдың ба?', opts:['Have you found your keys yet?','Did you found your keys yet?','Have you find your keys yet?'], a:0, why:'Вопрос про результат: Have you + found. Yet в конце вопроса значит «уже».', whyKk:'Нәтиже туралы сұрақ: Have you + found. Сұрақ соңындағы yet «әлі, үлгердің бе» дегенді білдіреді.'},
      {t:'choice', q:'She ___ never tried Kazakh food.', opts:['have','has','is'], a:1, why:'С she — has, дальше третья форма tried.', whyKk:'she-мен — has, одан кейін үшінші форма tried.'},
      {t:'choice', q:'We have had this car ___ six months.', opts:['since','ago','for'], a:2, why:'Six months — срок, перед ним for.', whyKk:'Six months — мерзім, оның алдында for тұрады.'},
      {t:'choice', q:'I ___ to the cinema last night.', opts:['went','have gone','have been'], a:0, why:'Last night — точное время: Past Simple went.', whyKk:'Last night — нақты уақыт: Past Simple went.'},
      {t:'order', ru:'Я живу здесь пять лет.', kk:'Мен мұнда бес жылдан бері тұрамын.', words:['I','have','lived','here','for','five','years'], a:'I have lived here for five years'},
      {t:'order', ru:'Она только что закончила работу.', kk:'Ол жұмысын жаңа ғана бітірді.', words:['She','has','just','finished','her','work'], a:'She has just finished her work'}
    ]
  },
  p13: {
    words: [
      {en:'pharmacy', ru:'аптека', kk:'дәріхана', ex:'I went to the pharmacy to buy some medicine.', g:'thing'},
      {en:'gym', ru:'спортзал', kk:'спорт залы', ex:'I go to the gym to keep fit.', g:'thing'},
      {en:'borrow', ru:'взять взаймы (у кого-то)', kk:'қарызға алу', ex:'I went to the library to borrow a book.', g:'act'},
      {en:'send', ru:'отправить', kk:'жіберу', ex:'She went out to send a parcel.', g:'act'},
      {en:'knife', ru:'нож', kk:'пышақ', ex:'A knife is for cutting.', g:'thing'},
      {en:'present', ru:'подарок', kk:'сыйлық', ex:'This present is for you.', g:'thing'},
      {en:'repair', ru:'чинить', kk:'жөндеу', ex:'He came to repair our fridge.', g:'act'}
    ],
    more: [
      {t:'fix', opts:['I went to the gym for to train.','I went to the gym to train.','I went to the gym for train.'], a:1, why:'Цель — действие, значит to + глагол: to train. «For to» не бывает.', whyKk:'Мақсат — әрекет, сондықтан to + етістік: to train. «For to» деген жоқ.'},
      {t:'fix', opts:['A knife is for cutting.','A knife is for cut.','A knife is for to cut.'], a:0, why:'Для чего нужна вещь — for + глагол с -ing: for cutting.', whyKk:'Зат не үшін керек — for + -ing: for cutting.'},
      {t:'fix', opts:['She went to the pharmacy to medicine.','She went to the pharmacy for buy medicine.','She went to the pharmacy for medicine.'], a:2, why:'Medicine — существительное, перед ним for.', whyKk:'Medicine — зат есім, оның алдында for тұрады.'},
      {t:'fix', opts:['I came here to borrow a book.','I came here for borrow a book.','I came here for to borrow a book.'], a:0, why:'Зачем пришёл — to + глагол: to borrow.', whyKk:'Не үшін келдің — to + етістік: to borrow.'},
      {t:'fix', opts:['He called a man for repair the tap.','He called a man to repair the tap.','He called a man for to repair the tap.'], a:1, why:'Позвал мастера, чтобы тот починил кран: to repair.', whyKk:'Шүмекті жөндету үшін шебер шақырды: to repair.'},
      {t:'tr', ru:'Это подарок для тебя.', kk:'Бұл саған арналған сыйлық.', opts:['This present is for your.','This present is for to you.','This present is for you.'], a:2, why:'После for сразу you, без to и не your: for you.', whyKk:'for-дан кейін бірден you тұрады, to да, your да емес: for you.'},
      {t:'tr', ru:'Она вышла, чтобы отправить посылку бабушке.', kk:'Ол әжесіне сәлемдеме жіберу үшін шықты.', opts:['She went out to send a parcel to her grandma.','She went out for send a parcel to her grandma.','She went out for to send a parcel to her grandma.'], a:0, why:'«Чтобы отправить» — to send.', whyKk:'«Жіберу үшін» — to send.'},
      {t:'tr', ru:'Мы ходим в спортзал ради здоровья.', kk:'Біз денсаулық үшін спорт залына барамыз.', opts:['We go to the gym to our health.','We go to the gym for our health.','We go to the gym for to our health.'], a:1, why:'Health — существительное, поэтому for: for our health.', whyKk:'Health — зат есім, сондықтан for: for our health.'},
      {t:'tr', ru:'Эта сумка нужна, чтобы носить ноутбук.', kk:'Бұл сөмке ноутбук салып жүруге арналған.', opts:['This bag is for carry a laptop.','This bag is for to carry a laptop.','This bag is for carrying a laptop.'], a:2, why:'Для чего нужна вещь — for + глагол с -ing: for carrying.', whyKk:'Зат не үшін керек — for + -ing: for carrying.'},
      {t:'tr', ru:'Я позвонил в аптеку, чтобы спросить про лекарство.', kk:'Дәрі туралы сұрау үшін дәріханаға қоңырау шалдым.', opts:['I called the pharmacy to ask about the medicine.','I called the pharmacy for ask about the medicine.','I called the pharmacy for asking about the medicine.'], a:0, why:'Цель — действие человека: to ask.', whyKk:'Мақсат — адамның әрекеті: to ask.'},
      {t:'choice', q:'I need some money ___ a present for my mom.', opts:['to','for','for to'], a:1, why:'A present — существительное, поэтому for.', whyKk:'A present — зат есім, сондықтан for.'},
      {t:'choice', q:'She went to the library ___ a book.', opts:['for borrow','for to borrow','to borrow'], a:2, why:'Цель — действие: to borrow.', whyKk:'Мақсат — әрекет: to borrow.'},
      {t:'choice', q:'A gym is a place ___ doing sport.', opts:['for','to','for to'], a:0, why:'Для чего нужно место — for + -ing: for doing.', whyKk:'Орын не үшін керек — for + -ing: for doing.'},
      {t:'order', ru:'Я пошёл в аптеку за лекарством.', kk:'Дәріханаға дәрі алуға бардым.', words:['I','went','to','the','pharmacy','for','medicine'], a:'I went to the pharmacy for medicine'},
      {t:'order', ru:'Он пришёл, чтобы починить холодильник.', kk:'Ол тоңазытқышты жөндеуге келді.', words:['He','came','to','repair','the','fridge'], a:'He came to repair the fridge'}
    ]
  },
  p14: {
    words: [
      {en:'fail', ru:'провалить (экзамен)', kk:'(емтиханнан) өте алмау', ex:'If you don’t study, you will fail the exam.', g:'act'},
      {en:'invite', ru:'пригласить', kk:'шақыру', ex:'If you invite me, I will come.', g:'act'},
      {en:'umbrella', ru:'зонт', kk:'қолшатыр', ex:'Take an umbrella. If it rains, you will need it.', g:'thing'},
      {en:'wet', ru:'мокрый', kk:'су, суланған', ex:'If you go out now, you will get wet.', g:'sign'},
      {en:'free', ru:'свободный', kk:'бос', ex:'If I am free tomorrow, I will call you.', g:'sign'},
      {en:'get', ru:'получить', kk:'алу', ex:'If you get a good mark, Mom will be happy.', g:'act'},
      {en:'lend', ru:'одолжить (кому-то), дать взаймы', kk:'қарызға беру', ex:'If you need money, I will lend you some.', g:'act'}
    ],
    more: [
      {t:'fix', opts:['If you will invite me, I will come.','If you invite me, I will come.','If you invited me, I will come.'], a:1, why:'После if — Present Simple, а will стоит во второй части.', whyKk:'if-тен кейін — Present Simple, ал will екінші бөлікте тұрады.'},
      {t:'fix', opts:['If it rains, you will get wet.','If it will rain, you will get wet.','If it rain, you will get wet.'], a:0, why:'После if — Present Simple, с it добавляется -s: it rains.', whyKk:'if-тен кейін — Present Simple, it-пен -s жалғанады: it rains.'},
      {t:'fix', opts:['If I am free tomorrow, I call you.','If I will be free tomorrow, I will call you.','If I am free tomorrow, I will call you.'], a:2, why:'Условие — am free, результат — will call.', whyKk:'Шарт — am free, нәтиже — will call.'},
      {t:'fix', opts:['Unless you study, you will fail.','Unless you don’t study, you will fail.','Unless you will study, you will fail.'], a:0, why:'Unless уже значит «если не», второе not не нужно. И после него will не ставят.', whyKk:'Unless сөзінің өзінде «болмаса» мағынасы бар, екінші рет not керек емес. Одан кейін will де қойылмайды.'},
      {t:'fix', opts:['She will lend you money if you will ask.','She will lend you money if you ask.','She lends you money if you will ask.'], a:1, why:'If you ask — Present Simple, а will стоит в другой части.', whyKk:'If you ask — Present Simple, ал will екінші бөлікте тұрады.'},
      {t:'tr', ru:'Если не возьмёшь зонт, промокнешь.', kk:'Қолшатыр алмасаң, су боласың.', opts:['If you won’t take an umbrella, you will get wet.','If you don’t take an umbrella, you got wet.','If you don’t take an umbrella, you will get wet.'], a:2, why:'В части с if — don’t take, во второй — will get.', whyKk:'if бөлігінде — don’t take, екіншісінде — will get.'},
      {t:'tr', ru:'Если она меня пригласит, я приду.', kk:'Ол мені шақырса, барамын.', opts:['If she invites me, I will come.','If she will invite me, I will come.','If she invite me, I will come.'], a:0, why:'После if Present Simple, а с she нужно -s: invites.', whyKk:'if-тен кейін Present Simple, ал she-мен -s керек: invites.'},
      {t:'tr', ru:'Я одолжу тебе книгу, если ты её вернёшь.', kk:'Қайтарып берсең, кітапты саған қарызға беремін.', opts:['I lend you the book if you will give it back.','I will lend you the book if you give it back.','I will lend you the book if you will give it back.'], a:1, why:'Will стоит в главной части, после if — Present Simple.', whyKk:'Will негізгі бөлікте тұрады, if-тен кейін — Present Simple.'},
      {t:'tr', ru:'Если он провалит экзамен, он не поедет на море.', kk:'Емтиханнан өте алмаса, ол теңізге бармайды.', opts:['If he will fail the exam, he won’t go to the sea.','If he fails the exam, he didn’t go to the sea.','If he fails the exam, he won’t go to the sea.'], a:2, why:'Условие — fails, результат — won’t go.', whyKk:'Шарт — fails, нәтиже — won’t go.'},
      {t:'tr', ru:'Что ты сделаешь, если получишь деньги?', kk:'Ақша алсаң, не істейсің?', opts:['What will you do if you get the money?','What will you do if you will get the money?','What do you do if you will get the money?'], a:0, why:'В вопросе will, а после if — Present Simple: if you get.', whyKk:'Сұрақта will, ал if-тен кейін — Present Simple: if you get.'},
      {t:'choice', q:'If I ___ free on Sunday, I will help you.', opts:['will be','am','was'], a:1, why:'После if will не ставят: I am.', whyKk:'if-тен кейін will қойылмайды: I am.'},
      {t:'choice', q:'Take an umbrella. If it rains, you ___ wet.', opts:['got','were','will get'], a:2, why:'Что будет потом — will get.', whyKk:'Кейін не болатыны — will get.'},
      {t:'choice', q:'If you ___ me, I will lend you my bike.', opts:['ask','will ask','asked'], a:0, why:'После if Present Simple: if you ask.', whyKk:'if-тен кейін Present Simple: if you ask.'},
      {t:'order', ru:'Если пойдёт дождь, я возьму зонт.', kk:'Жаңбыр жауса, қолшатыр аламын.', words:['If','it','rains','I','will','take','an','umbrella'], a:'If it rains I will take an umbrella'},
      {t:'order', ru:'Я приду, если ты меня пригласишь.', kk:'Шақырсаң, келемін.', words:['I','will','come','if','you','invite','me'], a:'I will come if you invite me'}
    ]
  }
});

window.MORE = window.MORE || {};
Object.assign(window.MORE, {
  i1: {
    words: [
      {"en":"forget","ru":"забыть","kk":"ұмыту","ex":"He had forgotten my name, so I told him again.","g":"act"},
      {"en":"lose","ru":"потерять","kk":"жоғалту","ex":"She couldn’t open the door because she had lost her key.","g":"act"},
      {"en":"already","ru":"уже","kk":"әлдеқашан","ex":"The lesson had already started when I came in.","g":"word"},
      {"en":"before","ru":"раньше, до этого","kk":"бұрын","ex":"I had never been to Astana before that trip.","g":"word"},
      {"en":"ticket","ru":"билет","kk":"билет","ex":"We had bought the tickets a month before the concert.","g":"thing"},
      {"en":"station","ru":"вокзал, станция","kk":"вокзал, бекет","ex":"By the time I got to the station, my train had gone.","g":"thing"},
      {"en":"luckily","ru":"к счастью","kk":"бақытқа орай","ex":"Luckily, my sister had saved some food for me.","g":"sign"}
    ],
    more: [
      {"t":"fix","opts":["When we got to the cinema, the film had already begun.","When we got to the cinema, the film had already began.","When we got to the cinema, the film has already begun."],"a":0,"why":"Фильм начался раньше нашего прихода: had + третья форма. Третья форма от begin — begun, а began — вторая.","whyKk":"Фильм біз келмей тұрып басталған: had + үшінші форма. begin етістігінің үшінші формасы — begun, began — екінші форма."},
      {"t":"fix","opts":["He couldn’t get on the train because he has lost his ticket.","He couldn’t get on the train because he had lost his ticket.","He couldn’t get on the train because he had lose his ticket."],"a":1,"why":"Билет потерялся раньше, чем он не смог сесть в поезд. Это прошлое, поэтому had, и после had — третья форма lost.","whyKk":"Билет пойызға отырардан бұрын жоғалған. Бәрі өткенде, сондықтан had, ал had-тен кейін үшінші форма lost тұрады."},
      {"t":"fix","opts":["Did you had ever seen snow before that winter?","Have you ever saw snow before that winter?","Had you ever seen snow before that winter?"],"a":2,"why":"Вопрос в Past Perfect начинается с Had, дальше третья форма seen. Did и had вместе не ставят.","whyKk":"Past Perfect сұрағы Had-пен басталады, одан кейін үшінші форма seen. Did пен had бірге қойылмайды."},
      {"t":"fix","opts":["I didn’t finished my work, so I stayed late.","I hadn’t finished my work, so I stayed late.","I hadn’t finish my work, so I stayed late."],"a":1,"why":"Отрицание в Past Perfect — hadn’t + третья форма finished. После didn’t третью форму не ставят.","whyKk":"Past Perfect-тің болымсыз түрі — hadn’t + үшінші форма finished. didn’t-тен кейін үшінші форма қойылмайды."},
      {"t":"fix","opts":["After she had bought the tickets, she called her friends.","After she has bought the tickets, she called her friends.","After she had bought the tickets, she has called her friends."],"a":0,"why":"Сначала купила билеты — had bought, потом позвонила — called. Has в рассказе о прошлом не подходит.","whyKk":"Алдымен билет алды — had bought, кейін қоңырау шалды — called. Өткенді әңгімелегенде has келмейді."},
      {"t":"tr","ru":"Когда я проснулся, мама уже ушла на работу.","kk":"Мен оянғанда, анам жұмысқа кетіп қалған еді.","opts":["When I woke up, my mom has already gone to work.","When I woke up, my mom was already going to work.","When I woke up, my mom had already gone to work."],"a":2,"why":"Мама ушла раньше, чем ты проснулся: had gone. Was going значит «была в пути», а не «уже ушла».","whyKk":"Анаң сен оянбай тұрып кетіп қалған: had gone. Was going «жолда бара жатқан» дегенді білдіреді, «кетіп қалған» емес."},
      {"t":"tr","ru":"Я понял, что забыл телефон дома.","kk":"Телефонымды үйде ұмытып кеткенімді түсіндім.","opts":["I realized that I had forgotten my phone at home.","I realized that I have forgotten my phone at home.","I realized that I had forget my phone at home."],"a":0,"why":"Забыл раньше, чем понял: had + третья форма forgotten.","whyKk":"Түсінбей тұрып ұмытқан: had + үшінші форма forgotten."},
      {"t":"tr","ru":"До той поездки она никогда не видела моря.","kk":"Сол сапарға дейін ол теңізді ешқашан көрмеген еді.","opts":["Before that trip, she has never seen the sea.","Before that trip, she had never seen the sea.","Before that trip, she had never saw the sea."],"a":1,"why":"Опыт до момента в прошлом — had never + третья форма seen.","whyKk":"Өткендегі бір сәтке дейінгі тәжірибе — had never + үшінші форма seen."},
      {"t":"tr","ru":"Мы поужинали после того, как ушли гости.","kk":"Қонақтар кеткеннен кейін біз кешкі ас іштік.","opts":["We had had dinner after the guests left.","We have dinner after the guests had left.","We had dinner after the guests had left."],"a":2,"why":"Гости ушли раньше — had left, ужин был позже — had dinner в Past Simple.","whyKk":"Қонақтар ертерек кетті — had left, кешкі ас кейін болды — had dinner, Past Simple."},
      {"t":"tr","ru":"К счастью, когда я пришёл домой, брат уже приготовил обед.","kk":"Бақытыма орай, мен үйге келгенде ағам түскі асты дайындап қойған еді.","opts":["Luckily, when I came home, my brother has already cooked lunch.","Luckily, when I came home, my brother had already cooked lunch.","Luckily, when I had come home, my brother cooked lunch."],"a":1,"why":"Обед был готов раньше твоего прихода, поэтому Past Perfect стоит у брата: had cooked.","whyKk":"Түскі ас сен келмей тұрып дайын болған, сондықтан Past Perfect ағаңа қатысты: had cooked."},
      {"t":"choice","q":"I didn’t know the way because I ___ to that town before.","opts":["had never been","have never been","never was"],"a":0,"why":"Не был там до того дня, о котором рассказываешь: had never been.","whyKk":"Сол күнге дейін ол жерде болмағансың: had never been."},
      {"t":"choice","q":"By the time the police arrived, the thief ___.","opts":["has run away","runs away","had run away"],"a":2,"why":"Вор убежал раньше, чем приехала полиция: had run away.","whyKk":"Ұры полиция келмей тұрып қашып кеткен: had run away."},
      {"t":"choice","q":"She was sad because she ___ her favorite ring.","opts":["has lost","had lost","loses"],"a":1,"why":"Кольцо потерялось раньше, чем ей стало грустно: had lost.","whyKk":"Жүзік ол мұңайғанға дейін жоғалған: had lost."},
      {"t":"order","ru":"Поезд ушёл до того, как мы приехали.","kk":"Біз келгенше пойыз кетіп қалған еді.","words":["The","train","had","left","before","we","arrived"],"a":"The train had left before we arrived"},
      {"t":"order","ru":"Она к тому времени уже купила билеты?","kk":"Ол сол кезге дейін билеттерді алып қойған ба еді?","words":["Had","she","already","bought","the","tickets"],"a":"Had she already bought the tickets"}
    ]
  },
  i2: {
    words: [
      {"en":"train","ru":"тренироваться","kk":"жаттығу","ex":"They had been training hard for weeks before the match.","g":"act"},
      {"en":"cry","ru":"плакать","kk":"жылау","ex":"Her eyes were red because she had been crying.","g":"act"},
      {"en":"wet","ru":"мокрый","kk":"су, дымқыл","ex":"The streets were wet because it had been raining.","g":"sign"},
      {"en":"coach","ru":"тренер","kk":"жаттықтырушы","ex":"Our coach had been working with the team for five years.","g":"thing"},
      {"en":"match","ru":"матч","kk":"матч, жарыс","ex":"The match had been going on for an hour when it started to snow.","g":"thing"},
      {"en":"out of breath","ru":"запыхавшийся","kk":"ентігіп қалған","ex":"She was out of breath because she had been climbing the stairs.","g":"sign"},
      {"en":"for hours","ru":"часами","kk":"сағаттап","ex":"They had been talking for hours when I called.","g":"time"}
    ],
    more: [
      {"t":"fix","opts":["I have been cooking for two hours when the guests arrived.","I had been cook for two hours when the guests arrived.","I had been cooking for two hours when the guests arrived."],"a":2,"why":"Готовка шла до прихода гостей, а это прошлое: had been + -ing.","whyKk":"Тамақ пісіру қонақтар келгенге дейін созылды, бұл өткен шақ: had been + -ing."},
      {"t":"fix","opts":["The floor was wet because the kids had been playing with water.","The floor was wet because the kids had been play with water.","The floor was wet because the kids have been playing with water."],"a":0,"why":"Пол мокрый из-за того, что дети долго играли до этого: had been playing. После had been глагол всегда с -ing.","whyKk":"Еден балалар ұзақ ойнағандықтан су болды: had been playing. had been-нен кейін етістікке әрқашан -ing жалғанады."},
      {"t":"fix","opts":["What had she been do before you called?","What had she been doing before you called?","What she had been doing before you called?"],"a":1,"why":"В вопросе had стоит перед she, а глагол берёт -ing: What had she been doing.","whyKk":"Сұрақта had she-дің алдында тұрады, етістікке -ing жалғанады: What had she been doing."},
      {"t":"fix","opts":["We hadn’t been talking for long when the phone rang.","We hadn’t been talk for long when the phone rang.","We didn’t been talking for long when the phone rang."],"a":0,"why":"Отрицание — hadn’t been + -ing. Didn’t с been не сочетается.","whyKk":"Болымсыз түрі — hadn’t been + -ing. Didn’t пен been бірге келмейді."},
      {"t":"fix","opts":["The coach had been working with us for 2020.","The coach had been working with us since two years.","The coach had been working with us since 2020."],"a":2,"why":"2020 — точка отсчёта, перед ней since. For ставят перед отрезком: for two years.","whyKk":"2020 — басталған уақыт, оның алдында since тұрады. For уақыт аралығының алдына қойылады: for two years."},
      {"t":"tr","ru":"Когда я позвонил, они разговаривали уже два часа.","kk":"Мен қоңырау шалғанда, олар екі сағаттан бері сөйлесіп отырған еді.","opts":["They have been talking for two hours when I called.","They had been talking for two hours when I called.","They had been talking since two hours when I called."],"a":1,"why":"Разговор шёл до твоего звонка в прошлом: had been talking. Два часа — отрезок, поэтому for.","whyKk":"Әңгіме өткендегі қоңырауыңа дейін созылды: had been talking. Екі сағат — аралық, сондықтан for."},
      {"t":"tr","ru":"Он запыхался, потому что бежал.","kk":"Ол жүгіргендіктен ентігіп қалды.","opts":["He was out of breath because he has been running.","He was out of breath because he had been run.","He was out of breath because he had been running."],"a":2,"why":"Бег шёл до того, как он запыхался: had been running.","whyKk":"Ол ентікпей тұрып ұзақ жүгірген: had been running."},
      {"t":"tr","ru":"У неё были грязные руки: она работала в саду.","kk":"Оның қолы кір болды: ол бақта жұмыс істеген еді.","opts":["Her hands were dirty because she had been working in the garden.","Her hands were dirty because she has been working in the garden.","Her hands were dirty because she had working in the garden."],"a":0,"why":"Работа в саду объясняет грязные руки в прошлом: had been working. Без been формы нет.","whyKk":"Бақтағы жұмыс өткендегі кір қолдың себебі: had been working. been-сіз бұл форма құралмайды."},
      {"t":"tr","ru":"Когда тренер пришёл, мы ждали его с девяти.","kk":"Жаттықтырушы келгенде, біз оны сағат тоғыздан бері күтіп отырған едік.","opts":["When the coach came, we had been waiting for him for nine.","When the coach came, we had been waiting for him since nine.","When the coach came, we have been waiting for him since nine."],"a":1,"why":"Девять часов — момент начала, поэтому since. Ждали до его прихода: had been waiting.","whyKk":"Сағат тоғыз — басталған сәт, сондықтан since. Ол келгенге дейін күттік: had been waiting."},
      {"t":"tr","ru":"Как долго ты тренировался перед матчем?","kk":"Матчқа дейін қанша уақыт жаттыққан едің?","opts":["How long had you been training before the match?","How long have you been training before the match?","How long had you been train before the match?"],"a":0,"why":"Матч уже прошёл, спрашиваешь о времени до него: How long had you been training.","whyKk":"Матч өтіп кеткен, оған дейінгі уақытты сұрайсың: How long had you been training."},
      {"t":"choice","q":"The kids were tired because they ___ all afternoon.","opts":["have been swimming","are swimming","had been swimming"],"a":2,"why":"Дети устали в прошлом, плавали до этого: had been swimming.","whyKk":"Балалар өткенде шаршады, оған дейін жүзген: had been swimming."},
      {"t":"choice","q":"She had been crying ___ hours when her mother found her.","opts":["since","for","until"],"a":1,"why":"Hours — отрезок времени, перед ним for.","whyKk":"Hours — уақыт аралығы, оның алдында for тұрады."},
      {"t":"choice","q":"When the match ended, the fans ___ for ninety minutes.","opts":["had been sung","have sung","had been singing"],"a":2,"why":"Пели до конца матча, девяносто минут: had been singing.","whyKk":"Матч біткенге дейін тоқсан минут ән салған: had been singing."},
      {"t":"order","ru":"Её глаза были красными, потому что она плакала.","kk":"Ол жылағандықтан көздері қызарып кеткен.","words":["Her","eyes","were","red","because","she","had","been","crying"],"a":"Her eyes were red because she had been crying"},
      {"t":"order","ru":"Они часами говорили, прежде чем ушли.","kk":"Олар кетпес бұрын сағаттап сөйлескен еді.","words":["They","had","been","talking","for","hours","before","they","left"],"a":"They had been talking for hours before they left"}
    ]
  },
  i3: {
    words: [
      {"en":"cook","ru":"готовить (еду)","kk":"тамақ пісіру","ex":"I have been cooking since six o’clock.","g":"act"},
      {"en":"blog","ru":"блог","kk":"блог","ex":"She has been writing a blog about food for a year.","g":"thing"},
      {"en":"learn","ru":"учить, изучать","kk":"үйрену","ex":"She has been learning to drive since May.","g":"act"},
      {"en":"practice","ru":"практиковаться","kk":"машықтану","ex":"He has been practicing the guitar all evening.","g":"act"},
      {"en":"for ages","ru":"целую вечность","kk":"көптен бері","ex":"I have been waiting for the bus for ages.","g":"time"},
      {"en":"still","ru":"всё ещё","kk":"әлі","ex":"She has been studying since morning, and she is still at her desk.","g":"word"},
      {"en":"dish","ru":"блюдо","kk":"тағам","ex":"My mom has been trying new dishes lately.","g":"thing"}
    ],
    more: [
      {"t":"fix","opts":["I am learning Chinese for two years.","I have been learning Chinese for two years.","I have been learn Chinese for two years."],"a":1,"why":"Начал два года назад и учишь до сих пор: have been learning. С for и am learning не говорят.","whyKk":"Екі жыл бұрын бастап, әлі үйреніп жүрсің: have been learning. for-пен am learning айтылмайды."},
      {"t":"fix","opts":["She have been cooking since six o’clock.","She has been cooking for six o’clock.","She has been cooking since six o’clock."],"a":2,"why":"С she ставят has, а шесть часов — момент начала, поэтому since.","whyKk":"She-мен has қойылады, сағат алты — басталған сәт, сондықтан since."},
      {"t":"fix","opts":["How long have you been practicing the piano?","How long are you practicing the piano?","How long you have been practicing the piano?"],"a":0,"why":"Вопрос о длительности до сейчас — How long have you been + -ing. Have стоит перед you.","whyKk":"Қазірге дейінгі ұзақтық туралы сұрақ — How long have you been + -ing. Have you-дың алдында тұрады."},
      {"t":"fix","opts":["I have been knowing her since school.","I know her since school.","I have known her since school."],"a":2,"why":"Know не ставят в -ing, поэтому have known. Просто know с since не работает.","whyKk":"know етістігіне -ing жалғанбайды, сондықтан have known. since-пен жай know келмейді."},
      {"t":"fix","opts":["Your hands are dirty. Had you been working in the garden?","Your hands are dirty. Have you been working in the garden?","Your hands are dirty. Have you been work in the garden?"],"a":1,"why":"Руки грязные сейчас, дело только что кончилось: Have you been working.","whyKk":"Қолың қазір кір, іс жаңа ғана бітті: Have you been working."},
      {"t":"tr","ru":"Я жду тебя целую вечность!","kk":"Сені көптен бері күтіп тұрмын!","opts":["I have been waiting for you for ages!","I am waiting for you for ages!","I had been waiting for you for ages!"],"a":0,"why":"Ждёшь давно и всё ещё ждёшь: have been waiting.","whyKk":"Көптен бері күтіп, әлі күтіп тұрсың: have been waiting."},
      {"t":"tr","ru":"Она ведёт этот блог с прошлого года.","kk":"Ол бұл блогты өткен жылдан бері жүргізіп келеді.","opts":["She is writing this blog since last year.","She has been writing this blog since last year.","She has been writing this blog for last year."],"a":1,"why":"Начала в прошлом году и пишет до сих пор: has been writing. Last year — момент начала, поэтому since.","whyKk":"Өткен жылы бастап, әлі жазып жүр: has been writing. Last year — басталған уақыт, сондықтан since."},
      {"t":"tr","ru":"В последнее время мы много готовим дома.","kk":"Соңғы кездері біз үйде көп тамақ пісіріп жүрміз.","opts":["We has been cooking at home a lot lately.","We have been cook at home a lot lately.","We have been cooking at home a lot lately."],"a":2,"why":"С we — have, после been — глагол с -ing.","whyKk":"we-мен have тұрады, been-нен кейін етістікке -ing жалғанады."},
      {"t":"tr","ru":"Сколько времени он живёт в этом городе?","kk":"Ол бұл қалада қанша уақыттан бері тұрып жатыр?","opts":["How long has he been living in this city?","How long is he living in this city?","How long have he been living in this city?"],"a":0,"why":"Живёт до сих пор: has been living. С he — has.","whyKk":"Әлі тұрып жатыр: has been living. he-мен has қойылады."},
      {"t":"tr","ru":"Ты весь красный. Ты бегал?","kk":"Бетің қызарып кетіпті. Жүгірдің бе?","opts":["Your face is red. Are you been running?","Your face is red. Have you been run?","Your face is red. Have you been running?"],"a":2,"why":"Бег только что кончился, а след виден сейчас: Have you been running.","whyKk":"Жүгіру жаңа бітті, ізі қазір көрініп тұр: Have you been running."},
      {"t":"choice","q":"She is still at her desk. She ___ since eight.","opts":["is studying","has been studying","had been studying"],"a":1,"why":"Начала в восемь и всё ещё занимается: has been studying.","whyKk":"Сағат сегізде бастап, әлі оқып отыр: has been studying."},
      {"t":"choice","q":"He has been practicing the guitar ___ three hours.","opts":["for","since","from"],"a":0,"why":"Три часа — отрезок времени, перед ним for.","whyKk":"Үш сағат — уақыт аралығы, оның алдында for тұрады."},
      {"t":"choice","q":"___ have you been cooking? It smells great!","opts":["How long time","How long","When"],"a":1,"why":"О длительности спрашивают How long, без time.","whyKk":"Ұзақтықты How long деп сұраймыз, time сөзінсіз."},
      {"t":"order","ru":"Я учу китайский с сентября.","kk":"Мен қытай тілін қыркүйектен бері үйреніп жүрмін.","words":["I","have","been","learning","Chinese","since","September"],"a":"I have been learning Chinese since September"},
      {"t":"order","ru":"Она давно ждёт?","kk":"Ол көптен бері күтіп тұр ма?","words":["Has","she","been","waiting","long"],"a":"Has she been waiting long"}
    ]
  },
  i4: {
    words: [
      {"en":"visit","ru":"навещать","kk":"қонаққа бару","ex":"Our cousins will be visiting us next weekend.","g":"act"},
      {"en":"meeting","ru":"встреча, совещание","kk":"жиналыс, кездесу","ex":"Don’t call me at ten. I will be sitting in a meeting.","g":"thing"},
      {"en":"beach","ru":"пляж","kk":"жағажай","ex":"We will be swimming at the beach all day tomorrow.","g":"thing"},
      {"en":"lie","ru":"лежать","kk":"жату","ex":"At noon the cat will be lying in the sun.","g":"act"},
      {"en":"tonight","ru":"сегодня вечером","kk":"бүгін кешке","ex":"I will be working late tonight.","g":"time"},
      {"en":"at noon","ru":"в полдень","kk":"түсте","ex":"At noon we will be having lunch in the park.","g":"time"},
      {"en":"use","ru":"пользоваться","kk":"пайдалану","ex":"I will be using the kitchen at six, so please cook earlier.","g":"act"}
    ],
    more: [
      {"t":"fix","opts":["At eight tomorrow, I will be driving to work.","At eight tomorrow, I will driving to work.","At eight tomorrow, I will be drive to work."],"a":0,"why":"Процесс в момент в будущем: will be + глагол с -ing. Нужны оба слова и -ing.","whyKk":"Болашақтағы бір сәттегі процесс: will be + -ing жалғанған етістік. Екі сөз де, -ing те керек."},
      {"t":"fix","opts":["Will you visiting your grandma on Sunday?","Will you be visiting your grandma on Sunday?","Are you be visiting your grandma on Sunday?"],"a":1,"why":"В вопросе will выходит вперёд, а be остаётся: Will you be visiting.","whyKk":"Сұрақта will алға шығады, be орнында қалады: Will you be visiting."},
      {"t":"fix","opts":["Don’t call at noon. We will be have lunch.","Don’t call at noon. We be having lunch.","Don’t call at noon. We will be having lunch."],"a":2,"why":"В полдень обед будет идти: will be having. Без will не обойтись, и глагол с -ing.","whyKk":"Түсте ас ішіп отырамыз: will be having. will керек, етістікке -ing жалғанады."},
      {"t":"fix","opts":["I won’t be sleep when you come home.","I won’t be sleeping when you come home.","I won’t be sleeping when you will come home."],"a":1,"why":"Отрицание — won’t be + -ing. После when будущее время не ставят: when you come.","whyKk":"Болымсыз түрі — won’t be + -ing. when-нен кейін келер шақ қойылмайды: when you come."},
      {"t":"fix","opts":["At six tomorrow, the kids will be watching cartoons.","At six tomorrow, the kids will be watched cartoons.","At six tomorrow, the kids are be watching cartoons."],"a":0,"why":"Завтра в шесть мультики будут идти: will be watching.","whyKk":"Ертең сағат алтыда мультфильм көріп отырады: will be watching."},
      {"t":"tr","ru":"Завтра в полдень я буду сидеть на совещании.","kk":"Ертең түсте мен жиналыста отыратын боламын.","opts":["At noon tomorrow, I will sitting in a meeting.","At noon tomorrow, I sit in a meeting.","At noon tomorrow, I will be sitting in a meeting."],"a":2,"why":"Процесс в конкретный момент завтра: will be sitting.","whyKk":"Ертеңгі нақты сәттегі процесс: will be sitting."},
      {"t":"tr","ru":"Сегодня в девять вечера я буду работать.","kk":"Бүгін кешкі тоғызда мен жұмыс істеп отыратын боламын.","opts":["At nine tonight, I will be working.","At nine tonight, I will working.","At nine tonight, I will be work."],"a":0,"why":"Will be и глагол с -ing: will be working.","whyKk":"Will be және -ing жалғанған етістік: will be working."},
      {"t":"tr","ru":"Ты будешь пользоваться ноутбуком вечером?","kk":"Кешке ноутбукті пайдаланасың ба?","opts":["Will you be use the laptop this evening?","Will you be using the laptop this evening?","Do you be using the laptop this evening?"],"a":1,"why":"Вежливо спрашиваешь о планах: Will you be using. Do с be не сочетается.","whyKk":"Жоспарды сыпайы сұрайсың: Will you be using. Do мен be бірге келмейді."},
      {"t":"tr","ru":"Когда ты прилетишь, мы будем ждать тебя в аэропорту.","kk":"Сен ұшып келгенде, біз сені әуежайда күтіп тұратын боламыз.","opts":["When you will land, we will be waiting for you at the airport.","When you land, we will waiting for you at the airport.","When you land, we will be waiting for you at the airport."],"a":2,"why":"После when — настоящее время: when you land. Ожидание будет идти: will be waiting.","whyKk":"when-нен кейін осы шақ: when you land. Күту сол сәтте жүріп жатады: will be waiting."},
      {"t":"tr","ru":"Через месяц в это время мы будем лежать на пляже.","kk":"Бір айдан кейін дәл осы уақытта біз жағажайда жатқан боламыз.","opts":["This time next month, we will be lie on the beach.","This time next month, we will be lying on the beach.","This time next month, we will lying on the beach."],"a":1,"why":"Процесс в момент в будущем: will be lying. У lie форма с -ing — lying.","whyKk":"Болашақтағы бір сәттегі процесс: will be lying. lie етістігінің -ing түрі — lying."},
      {"t":"choice","q":"Don’t come at noon. I ___ in a meeting then.","opts":["will be sitting","will sitting","am sit"],"a":0,"why":"В полдень совещание будет идти: will be sitting.","whyKk":"Түсте жиналыс жүріп жатады: will be sitting."},
      {"t":"choice","q":"— Can I call you tonight? — Not at nine. I ___ dinner then.","opts":["will have had","have","will be having"],"a":2,"why":"В девять ужин будет идти, поэтому звонить нельзя: will be having.","whyKk":"Сағат тоғызда кешкі ас жүріп жатады, сондықтан қоңырау шалуға болмайды: will be having."},
      {"t":"choice","q":"Next week my grandparents ___ with us, so I will sleep in the living room.","opts":["will staying","will be staying","are stay"],"a":1,"why":"Всю следующую неделю будут жить у нас: will be staying.","whyKk":"Келесі апта бойы бізде тұрып жатады: will be staying."},
      {"t":"order","ru":"Завтра в полдень я буду лететь в Астану.","kk":"Ертең түсте мен Астанаға ұшып бара жатамын.","words":["At","noon","tomorrow","I","will","be","flying","to","Astana"],"a":"At noon tomorrow I will be flying to Astana"},
      {"t":"order","ru":"Он будет ждать нас у офиса.","kk":"Ол бізді кеңсенің жанында күтіп тұрады.","words":["He","will","be","waiting","for","us","outside","the","office"],"a":"He will be waiting for us outside the office"}
    ]
  },
  i5: {
    words: [
      {"en":"complete","ru":"завершить","kk":"орындап шығу","ex":"We will have completed the work by Friday.","g":"act"},
      {"en":"build","ru":"строить","kk":"салу","ex":"They will have built a new school by 2030.","g":"act"},
      {"en":"deadline","ru":"крайний срок","kk":"соңғы мерзім","ex":"I will have sent the report before the deadline.","g":"thing"},
      {"en":"report","ru":"отчёт","kk":"есеп","ex":"She will have written the report by noon.","g":"thing"},
      {"en":"flat","ru":"квартира","kk":"пәтер","ex":"They will have painted the flat by the weekend.","g":"thing"},
      {"en":"by the end of","ru":"к концу","kk":"…соңына дейін","ex":"By the end of the month, we will have saved enough money.","g":"word"},
      {"en":"spend","ru":"тратить","kk":"жұмсау","ex":"She will have spent all her pocket money by Monday.","g":"act"}
    ],
    more: [
      {"t":"fix","opts":["By June, she will has finished school.","By June, she will have finish school.","By June, she will have finished school."],"a":2,"why":"После will всегда have, даже с she, а дальше третья форма finished.","whyKk":"will-ден кейін she-мен де have тұрады, одан кейін үшінші форма finished."},
      {"t":"fix","opts":["They will have built the new stadium by 2030.","They will have build the new stadium by 2030.","They will have built the new stadium until 2030."],"a":0,"why":"Срок задаёт by, а не until. После will have — третья форма built.","whyKk":"Мерзімді until емес, by береді. will have-тен кейін үшінші форма built."},
      {"t":"fix","opts":["Will you have complete the report by Monday?","Will you have completed the report by Monday?","Will have you completed the report by Monday?"],"a":1,"why":"В вопросе вперёд выходит только will: Will you have completed.","whyKk":"Сұрақта алға тек will шығады: Will you have completed."},
      {"t":"fix","opts":["By the time we get there, the shop will have closed.","By the time we will get there, the shop will have closed.","By the time we get there, the shop will have close."],"a":0,"why":"После by the time будущее не ставят: we get. Магазин закроется раньше: will have closed.","whyKk":"by the time-нан кейін келер шақ қойылмайды: we get. Дүкен ертерек жабылады: will have closed."},
      {"t":"fix","opts":["It’s midnight. The kids will have went to bed by now.","It’s midnight. The kids will go to bed by now.","It’s midnight. The kids will have gone to bed by now."],"a":2,"why":"Уверенная догадка о том, что уже случилось: will have gone. Went — вторая форма, здесь нужна третья.","whyKk":"Болып қойған іске сенімді болжам: will have gone. Went — екінші форма, мұнда үшіншісі керек."},
      {"t":"tr","ru":"К концу года я прочитаю двадцать книг.","kk":"Жыл соңына дейін мен жиырма кітап оқып шығамын.","opts":["By the end of the year, I have read twenty books.","By the end of the year, I will have read twenty books.","By the end of the year, I will have reading twenty books."],"a":1,"why":"К сроку дело будет сделано: will have + третья форма read.","whyKk":"Мерзімге дейін іс бітеді: will have + үшінші форма read."},
      {"t":"tr","ru":"К пятнице я потрачу все деньги.","kk":"Жұмаға дейін мен бар ақшамды жұмсап қоямын.","opts":["By Friday, I will have spend all my money.","By Friday, I will be spent all my money.","By Friday, I will have spent all my money."],"a":2,"why":"Третья форма от spend — spent: will have spent.","whyKk":"spend етістігінің үшінші формасы — spent: will have spent."},
      {"t":"tr","ru":"Наверное, они уже приземлились.","kk":"Олар қазір қонып үлгерген шығар.","opts":["They will have landed by now.","They will land by now.","They will have land by now."],"a":0,"why":"Догадка о том, что уже случилось: will have landed by now.","whyKk":"Болып қойған іс туралы болжам: will have landed by now."},
      {"t":"tr","ru":"К весне мы переедем в новую квартиру.","kk":"Көктемге дейін жаңа пәтерге көшіп қоямыз.","opts":["We will have moved into a new flat since spring.","We will have moved into a new flat by spring.","We will have moving into a new flat by spring."],"a":1,"why":"Срок «к весне» — by spring. После will have — третья форма moved.","whyKk":"«Көктемге дейін» мерзімі — by spring. will have-тен кейін үшінші форма moved."},
      {"t":"tr","ru":"Ты закончишь отчёт к сроку?","kk":"Есепті мерзіміне дейін бітіресің бе?","opts":["Will you have finished the report by the deadline?","Will you have finish the report by the deadline?","Do you have finished the report by the deadline?"],"a":0,"why":"Вопрос о сроке в будущем: Will you have + третья форма finished.","whyKk":"Болашақтағы мерзім туралы сұрақ: Will you have + үшінші форма finished."},
      {"t":"choice","q":"By the end of this week, I ___ all my exams.","opts":["will have pass","have passed","will have passed"],"a":2,"why":"К концу недели экзамены будут сданы: will have passed.","whyKk":"Апта соңына дейін емтихандар тапсырылып бітеді: will have passed."},
      {"t":"choice","q":"She will have written the report ___ the time the boss comes.","opts":["until","by","since"],"a":1,"why":"К моменту, когда придёт начальник: by the time.","whyKk":"Бастық келетін сәтке дейін: by the time."},
      {"t":"choice","q":"Don’t call him before eight. He ___ home by then.","opts":["won’t have reach","hasn’t reached","won’t have reached"],"a":2,"why":"К восьми он ещё не доберётся: won’t have + третья форма reached.","whyKk":"Сегізге дейін ол әлі жетпейді: won’t have + үшінші форма reached."},
      {"t":"order","ru":"К маю мы построим дом.","kk":"Мамырға дейін біз үйді салып бітіреміз.","words":["We","will","have","built","the","house","by","May"],"a":"We will have built the house by May"},
      {"t":"order","ru":"Она к тому времени уже уйдёт.","kk":"Ол сол уақытқа дейін кетіп қалады.","words":["She","will","have","left","by","then"],"a":"She will have left by then"}
    ]
  },
  i6: {
    words: [
      {"en":"win","ru":"выиграть","kk":"жеңу, ұтып алу","ex":"If our team won the match, we would celebrate all night.","g":"act"},
      {"en":"free","ru":"свободный","kk":"бос","ex":"If I were free, I would help you.","g":"sign"},
      {"en":"island","ru":"остров","kk":"арал","ex":"If I lived on an island, I would swim every day.","g":"thing"},
      {"en":"advice","ru":"совет","kk":"кеңес","ex":"If I needed advice, I would ask my grandmother.","g":"thing"},
      {"en":"imagine","ru":"представить","kk":"елестету","ex":"Imagine you had a million dollars. What would you buy?","g":"act"},
      {"en":"invite","ru":"пригласить","kk":"шақыру","ex":"If I had a bigger flat, I would invite all my friends.","g":"act"},
      {"en":"abroad","ru":"за границей, за границу","kk":"шетелде, шетелге","ex":"If I could live abroad, I would choose Japan.","g":"sign"}
    ],
    more: [
      {"t":"fix","opts":["If I would have a car, I would drive to work.","If I had a car, I would drive to work.","If I have a car, I would drive to work."],"a":1,"why":"После if — Past Simple: had. Would ставят только во второй части.","whyKk":"if-тен кейін Past Simple: had. Would тек екінші бөлікке қойылады."},
      {"t":"fix","opts":["If she is here, she would know what to do.","If she were here, she knows what to do.","If she were here, she would know what to do."],"a":2,"why":"Нереальное условие: после if — were, во второй части — would.","whyKk":"Шынайы емес шарт: if-тен кейін were, екінші бөлікте would."},
      {"t":"fix","opts":["What would you do if you lived on an island?","What will you do if you lived on an island?","What would you do if you would live on an island?"],"a":0,"why":"Вопрос о воображаемом: What would you do, а после if — Past Simple lived.","whyKk":"Елестетілген жағдай туралы сұрақ: What would you do, ал if-тен кейін Past Simple lived."},
      {"t":"fix","opts":["I won’t buy that phone if I were you.","I wouldn’t buy that phone if I am you.","I wouldn’t buy that phone if I were you."],"a":2,"why":"Совет «на твоём месте»: if I were you и wouldn’t.","whyKk":"«Сенің орныңда болсам» деген кеңес: if I were you және wouldn’t."},
      {"t":"fix","opts":["If they invited me, I would went to the wedding.","If they invited me, I would go to the wedding.","If they invite me, I would go to the wedding."],"a":1,"why":"После if — invited, после would — глагол в начальной форме go.","whyKk":"if-тен кейін invited, would-тан кейін етістік бастапқы түрде: go."},
      {"t":"tr","ru":"Если бы я хорошо говорил по-английски, я бы работал за границей.","kk":"Ағылшынша жақсы сөйлесем, шетелде жұмыс істер едім.","opts":["If I spoke English well, I would work abroad.","If I speak English well, I would work abroad.","If I spoke English well, I will work abroad."],"a":0,"why":"Мечта, а не реальность: if + Past Simple spoke, потом would work.","whyKk":"Бұл шындық емес, арман: if + Past Simple spoke, одан кейін would work."},
      {"t":"tr","ru":"На твоём месте я бы попросил совета.","kk":"Сенің орныңда болсам, кеңес сұрар едім.","opts":["If I were you, I will ask for advice.","If I were you, I would ask for advice.","If I am you, I would ask for advice."],"a":1,"why":"Совет строят так: If I were you, а потом would + глагол.","whyKk":"Кеңес былай құрылады: If I were you, одан кейін would + етістік."},
      {"t":"tr","ru":"Если бы у меня был выходной, я бы пригласил друзей.","kk":"Демалыс күнім болса, достарымды шақырар едім.","opts":["If I have a day off, I would invite my friends.","If I had a day off, I would invited my friends.","If I had a day off, I would invite my friends."],"a":2,"why":"После if — had, после would — начальная форма invite.","whyKk":"if-тен кейін had, would-тан кейін бастапқы түр invite."},
      {"t":"tr","ru":"Что бы ты сделал, если бы нашёл кошелёк на улице?","kk":"Көшеден әмиян тауып алсаң, не істер едің?","opts":["What would you do if you found a wallet on the street?","What would you do if you find a wallet on the street?","What did you do if you found a wallet on the street?"],"a":0,"why":"Воображаемая ситуация: would you do и Past Simple found после if.","whyKk":"Елестетілген жағдай: would you do және if-тен кейін Past Simple found."},
      {"t":"tr","ru":"Если бы у него было больше времени, он бы чаще звонил маме.","kk":"Уақыты көбірек болса, ол анасына жиірек қоңырау шалар еді.","opts":["If he has more time, he would call his mom more often.","If he had more time, he calls his mom more often.","If he had more time, he would call his mom more often."],"a":2,"why":"Времени у него нет, это мечта: had, потом would call.","whyKk":"Оның уақыты жоқ, бұл тек арман: had, одан кейін would call."},
      {"t":"choice","q":"If my sister ___ abroad, I would visit her every summer.","opts":["lives","lived","would live"],"a":1,"why":"После if во втором условном — Past Simple: lived.","whyKk":"Екінші шартты сөйлемде if-тен кейін Past Simple: lived."},
      {"t":"choice","q":"Imagine you could fly. Where ___ you go?","opts":["would","will","did"],"a":0,"why":"Ситуация воображаемая, поэтому would.","whyKk":"Жағдай елестетілген, сондықтан would."},
      {"t":"choice","q":"He would be happier if he ___ less.","opts":["works","worked","would work"],"a":1,"why":"После if — Past Simple: worked. Would уже стоит в первой части.","whyKk":"if-тен кейін Past Simple: worked. Would бірінші бөлікте тұр."},
      {"t":"order","ru":"Если бы я жил там, я бы плавал каждый день.","kk":"Сол жерде тұрсам, күн сайын жүзер едім.","words":["If","I","lived","there,","I","would","swim","every","day"],"a":"If I lived there, I would swim every day"},
      {"t":"order","ru":"Куда бы ты поехал, если бы мог?","kk":"Мүмкіндігің болса, қайда барар едің?","words":["Where","would","you","go","if","you","could"],"a":"Where would you go if you could"}
    ]
  },
  i7: {
    words: [
      {"en":"invent","ru":"изобрести","kk":"ойлап табу","ex":"This game was invented by two students.","g":"act"},
      {"en":"deliver","ru":"доставить","kk":"жеткізу","ex":"The letters are delivered every morning.","g":"act"},
      {"en":"parcel","ru":"посылка","kk":"сәлемдеме","ex":"The parcel was sent last week.","g":"thing"},
      {"en":"grow","ru":"выращивать","kk":"өсіру","ex":"These tomatoes were grown in our garden.","g":"act"},
      {"en":"roof","ru":"крыша","kk":"шатыр","ex":"The roof was repaired last summer.","g":"thing"},
      {"en":"glass","ru":"стекло","kk":"шыны","ex":"The old windows were made of thin glass.","g":"thing"},
      {"en":"clean","ru":"убирать, чистить","kk":"тазалау","ex":"The classroom was cleaned after the party.","g":"act"}
    ],
    more: [
      {"t":"fix","opts":["The windows were cleaned yesterday.","The windows cleaned yesterday.","The windows was cleaned yesterday."],"a":0,"why":"Окна сами себя не моют, нужен пассив: were + cleaned. Windows — много, поэтому were.","whyKk":"Терезелер өзін-өзі жумайды, ырықсыз етіс керек: were + cleaned. Windows — көпше, сондықтан were."},
      {"t":"fix","opts":["Coffee is grew in Brazil.","Coffee is grown in Brazil.","Coffee are grown in Brazil."],"a":1,"why":"Coffee — одно целое, поэтому is, а после него третья форма grown.","whyKk":"Coffee — жекеше, сондықтан is, одан кейін үшінші форма grown."},
      {"t":"fix","opts":["The parcel will delivered on Monday.","The parcel will be deliver on Monday.","The parcel will be delivered on Monday."],"a":2,"why":"Пассив в будущем: will be + третья форма delivered.","whyKk":"Келер шақтағы ырықсыз етіс: will be + үшінші форма delivered."},
      {"t":"fix","opts":["A new road is building near our school.","A new road is being built near our school.","A new road is being build near our school."],"a":1,"why":"Дорогу строят прямо сейчас: is being + третья форма built.","whyKk":"Жол дәл қазір салынып жатыр: is being + үшінші форма built."},
      {"t":"fix","opts":["The film was directed by a young woman.","The film was directed from a young woman.","The film was direct by a young woman."],"a":0,"why":"Того, кто сделал, вводят через by, а после was — третья форма directed.","whyKk":"Істеген адам by арқылы айтылады, was-тан кейін үшінші форма directed."},
      {"t":"tr","ru":"Телефон изобрели в 1876 году.","kk":"Телефон 1876 жылы ойлап табылды.","opts":["The telephone invented in 1876.","The telephone is invented in 1876.","The telephone was invented in 1876."],"a":2,"why":"Изобрели в прошлом, кто — не важно: was invented.","whyKk":"Өткенде ойлап табылған, кім екені маңызды емес: was invented."},
      {"t":"tr","ru":"Эта ваза сделана из стекла.","kk":"Бұл гүлсауыт шыныдан жасалған.","opts":["This vase is made of glass.","This vase is made by glass.","This vase made of glass."],"a":0,"why":"Материал вводят через of: made of glass. By — для того, кто сделал.","whyKk":"Материал of арқылы айтылады: made of glass. By — істеген адам үшін."},
      {"t":"tr","ru":"Комнаты убирают каждый день.","kk":"Бөлмелер күн сайын тазаланады.","opts":["The rooms clean every day.","The rooms are cleaned every day.","The rooms are cleaning every day."],"a":1,"why":"Регулярное действие в пассиве: are + cleaned.","whyKk":"Тұрақты әрекет ырықсыз етісте: are + cleaned."},
      {"t":"tr","ru":"Мою машину сейчас чинят.","kk":"Көлігім қазір жөнделіп жатыр.","opts":["My car is repairing now.","My car is been repaired now.","My car is being repaired now."],"a":2,"why":"Чинят прямо сейчас: is being repaired.","whyKk":"Дәл қазір жөнделіп жатыр: is being repaired."},
      {"t":"tr","ru":"Это письмо написал мой дедушка.","kk":"Бұл хатты атам жазған.","opts":["This letter was wrote by my grandfather.","This letter was written by my grandfather.","This letter was written from my grandfather."],"a":1,"why":"Третья форма от write — written, автор вводится через by.","whyKk":"write етістігінің үшінші формасы — written, авторы by арқылы айтылады."},
      {"t":"choice","q":"Our new sofa ___ next Friday.","opts":["will be delivered","will deliver","is deliver"],"a":0,"why":"Диван сам себя не привезёт, и это будущее: will be delivered.","whyKk":"Диван өзін-өзі әкелмейді, бұл келер шақ: will be delivered."},
      {"t":"choice","q":"These tomatoes ___ in our own garden.","opts":["were grew","was grown","were grown"],"a":2,"why":"Tomatoes — много, поэтому were, а дальше третья форма grown.","whyKk":"Tomatoes — көпше, сондықтан were, одан кейін үшінші форма grown."},
      {"t":"choice","q":"The roof of our school ___ last summer.","opts":["repaired","was repaired","has repaired"],"a":1,"why":"Крышу починили в прошлом: was repaired.","whyKk":"Шатыр өткен жазда жөнделген: was repaired."},
      {"t":"order","ru":"Посылку доставили вчера.","kk":"Сәлемдеме кеше жеткізілді.","words":["The","parcel","was","delivered","yesterday"],"a":"The parcel was delivered yesterday"},
      {"t":"order","ru":"Где выращивают этот чай?","kk":"Бұл шай қай жерде өсіріледі?","words":["Where","is","this","tea","grown"],"a":"Where is this tea grown"}
    ]
  },
  i8: {
    words: [
      {"en":"neighbor","ru":"сосед","kk":"көрші","ex":"My neighbor, who is a pilot, travels a lot.","g":"thing"},
      {"en":"colleague","ru":"коллега","kk":"әріптес","ex":"The colleague who sits next to me is very funny.","g":"thing"},
      {"en":"recommend","ru":"советовать, рекомендовать","kk":"ұсыну","ex":"The book which you recommended is on my desk.","g":"act"},
      {"en":"charger","ru":"зарядка","kk":"зарядтағыш","ex":"Is this the charger that came with your phone?","g":"thing"},
      {"en":"grow up","ru":"вырасти","kk":"өсу, ер жету","ex":"She grew up in a small village near the mountains.","g":"act"},
      {"en":"strict","ru":"строгий","kk":"қатал","ex":"We had a teacher who was very strict.","g":"sign"},
      {"en":"reason","ru":"причина","kk":"себеп","ex":"That’s the reason why I was late.","g":"thing"}
    ],
    more: [
      {"t":"fix","opts":["The woman which lives upstairs is a nurse.","The woman who she lives upstairs is a nurse.","The woman who lives upstairs is a nurse."],"a":2,"why":"О человеке — who. После who не повторяй she: who уже его заменяет.","whyKk":"Адам туралы — who. who-дан кейін she-ді қайталама: who оның орнын басып тұр."},
      {"t":"fix","opts":["The phone that I bought last week is broken.","The phone what I bought last week is broken.","The phone that I bought it last week is broken."],"a":0,"why":"О вещи — that или which, what здесь не ставят. И it не повторяют: that уже на его месте.","whyKk":"Зат туралы — that не which, мұнда what қойылмайды. it-ті қайталамаймыз: that оның орнында тұр."},
      {"t":"fix","opts":["My sister, that lives in Almaty, is a teacher.","My sister, who lives in Almaty, is a teacher.","My sister, which lives in Almaty, is a teacher."],"a":1,"why":"Между запятыми that не ставят. О человеке нужно who.","whyKk":"Үтір арасында that қойылмайды, ал адам туралы who керек."},
      {"t":"fix","opts":["This is the village where my father grew up.","This is the village which my father grew up.","This is the village where my father grew up there."],"a":0,"why":"О месте — where, и there в конце уже лишнее.","whyKk":"Орын туралы — where, соңындағы there артық."},
      {"t":"fix","opts":["I know a boy who mother is a pilot.","I know a boy whose his mother is a pilot.","I know a boy whose mother is a pilot."],"a":2,"why":"Чья мама? Whose, и his после него не нужен.","whyKk":"Кімнің анасы? Whose, одан кейін his керек емес."},
      {"t":"tr","ru":"Кафе, которое ты посоветовал, оказалось отличным.","kk":"Сен ұсынған кафе керемет болып шықты.","opts":["The café who you recommended was great.","The café that you recommended was great.","The café where you recommended was great."],"a":1,"why":"Кафе здесь — вещь, которую посоветовали, поэтому that. Where было бы, если бы речь шла о месте, где что-то делали.","whyKk":"Мұнда кафе — ұсынылған нәрсе, сондықтан that. Where онда бірдеңе істелген орын туралы айтқанда қойылар еді."},
      {"t":"tr","ru":"Это коллега, который мне помог.","kk":"Бұл — маған көмектескен әріптесім.","opts":["This is the colleague which helped me.","This is the colleague whose helped me.","This is the colleague who helped me."],"a":2,"why":"Коллега — человек, поэтому who.","whyKk":"Әріптес — адам, сондықтан who."},
      {"t":"tr","ru":"Понедельник — день, когда у меня больше всего уроков.","kk":"Дүйсенбі — сабағым ең көп күн.","opts":["Monday is the day when I have the most lessons.","Monday is the day where I have the most lessons.","Monday is the day who I have the most lessons."],"a":0,"why":"О времени — when.","whyKk":"Уақыт туралы — when."},
      {"t":"tr","ru":"Сосед, чья собака лает каждое утро, — отец троих детей.","kk":"Иті күнде таңертең үретін көршінің үш баласы бар.","opts":["The neighbor who dog barks every morning has three children.","The neighbor whose dog barks every morning has three children.","The neighbor which dog barks every morning has three children."],"a":1,"why":"Чья собака? Принадлежность показывает whose.","whyKk":"Кімнің иті? Тиесілікті whose көрсетеді."},
      {"t":"tr","ru":"Это зарядка, которую я искал.","kk":"Бұл — мен іздеген зарядтағыш.","opts":["This is the charger which I was looking for.","This is the charger who I was looking for.","This is the charger which I was looking for it."],"a":0,"why":"О вещи — which, и it в конце лишнее.","whyKk":"Зат туралы — which, соңындағы it артық."},
      {"t":"choice","q":"That’s the reason ___ I left the job.","opts":["where","whose","why"],"a":2,"why":"После reason ставят why.","whyKk":"reason сөзінен кейін why тұрады."},
      {"t":"choice","q":"The hotel ___ we stayed was near the sea.","opts":["which","where","who"],"a":1,"why":"Место, где жили: where. Which здесь требовал бы in или at.","whyKk":"Тұрған орын: where. Which-ке мұнда in не at керек болар еді."},
      {"t":"choice","q":"The colleague ___ desk is next to mine is on holiday.","opts":["who","which","whose"],"a":2,"why":"Чей стол? Whose.","whyKk":"Кімнің үстелі? Whose."},
      {"t":"order","ru":"Это улица, где я вырос.","kk":"Бұл — мен өскен көше.","words":["This","is","the","street","where","I","grew","up"],"a":"This is the street where I grew up"},
      {"t":"order","ru":"Девушка, которая мне помогла, — моя соседка.","kk":"Маған көмектескен қыз — менің көршім.","words":["The","girl","who","helped","me","is","my","neighbor"],"a":"The girl who helped me is my neighbor"}
    ]
  },
  i9: {
    words: [
      {"en":"must","ru":"должен, нужно","kk":"тиіс","ex":"I must call my mom today.","g":"word"},
      {"en":"rule","ru":"правило","kk":"ереже","ex":"You have to follow the school rules.","g":"thing"},
      {"en":"passenger","ru":"пассажир","kk":"жолаушы","ex":"Every passenger has to show a ticket.","g":"thing"},
      {"en":"uniform","ru":"форма (одежда)","kk":"бірыңғай киім, форма","ex":"We have to wear a uniform at school.","g":"thing"},
      {"en":"law","ru":"закон","kk":"заң","ex":"You have to wear a seatbelt. It’s the law.","g":"thing"},
      {"en":"get up","ru":"вставать","kk":"орнынан тұру","ex":"I have to get up at five every day.","g":"act"},
      {"en":"dangerous","ru":"опасный","kk":"қауіпті","ex":"You mustn’t swim here. It’s dangerous.","g":"sign"}
    ],
    more: [
      {"t":"fix","opts":["She can read when she was four.","She could read when she was four.","She could to read when she was four."],"a":1,"why":"Умела в прошлом — could, и после него глагол без to.","whyKk":"Өткенде қолынан келген — could, одан кейін етістік to-сыз."},
      {"t":"fix","opts":["You don’t must wear a uniform on Fridays.","You doesn’t have to wear a uniform on Fridays.","You don’t have to wear a uniform on Fridays."],"a":2,"why":"Не обязательно — don’t have to. С must don’t не ставят.","whyKk":"Міндетті емес — don’t have to. must-пен don’t қойылмайды."},
      {"t":"fix","opts":["It might rain this afternoon.","It might rains this afternoon.","It might to rain this afternoon."],"a":0,"why":"После might глагол в начальной форме, без -s и без to.","whyKk":"might-тан кейін етістік бастапқы түрде: -s те, to да жоқ."},
      {"t":"fix","opts":["Yesterday I must get up at five.","Yesterday I have to get up at five.","Yesterday I had to get up at five."],"a":2,"why":"У must нет прошедшего времени. Про вчера говорят had to.","whyKk":"must-тың өткен шағы жоқ. Кеше туралы had to дейміз."},
      {"t":"fix","opts":["After a long search, we could found the hotel.","After a long search, we were able to find the hotel.","After a long search, we were able find the hotel."],"a":1,"why":"Один раз получилось в прошлом — were able to + глагол.","whyKk":"Өткенде бір рет қолдан келді — were able to + етістік."},
      {"t":"tr","ru":"В самолёте нельзя курить.","kk":"Ұшақта темекі шегуге болмайды.","opts":["You mustn’t smoke on the plane.","You don’t have to smoke on the plane.","You might not smoke on the plane."],"a":0,"why":"«Нельзя» — mustn’t. Don’t have to значит «не обязательно».","whyKk":"«Болмайды» — mustn’t. Don’t have to «міндетті емес» дегенді білдіреді."},
      {"t":"tr","ru":"Тебе не обязательно рано вставать завтра.","kk":"Ертең ерте тұруың міндетті емес.","opts":["You mustn’t get up early tomorrow.","You don’t have to get up early tomorrow.","You can’t get up early tomorrow."],"a":1,"why":"«Не обязательно» — don’t have to. Mustn’t был бы запретом.","whyKk":"«Міндетті емес» — don’t have to. Mustn’t тыйым болар еді."},
      {"t":"tr","ru":"Не могли бы вы закрыть окно?","kk":"Терезені жауып жібере аласыз ба?","opts":["Must you close the window, please?","Have you to close the window, please?","Could you close the window, please?"],"a":2,"why":"Вежливая просьба начинается с Could you.","whyKk":"Сыпайы өтініш Could you-дан басталады."},
      {"t":"tr","ru":"Может быть, он опоздает на рейс.","kk":"Ол рейске кешігуі мүмкін.","opts":["He might be late for the flight.","He must be late for the flight.","He has to be late for the flight."],"a":0,"why":"Уверенности нет — might.","whyKk":"Сенім жоқ — might."},
      {"t":"tr","ru":"Всем пассажирам пришлось ждать два часа.","kk":"Барлық жолаушыға екі сағат күтуге тура келді.","opts":["All the passengers must wait for two hours.","All the passengers could wait for two hours.","All the passengers had to wait for two hours."],"a":2,"why":"«Пришлось» в прошлом — had to.","whyKk":"Өткенде «тура келді» — had to."},
      {"t":"choice","q":"This is a school rule. Students ___ wear a uniform.","opts":["might","have to","don’t have to"],"a":1,"why":"Правило школы, оно пришло извне: have to.","whyKk":"Мектеп ережесі, ол сырттан келген: have to."},
      {"t":"choice","q":"Don’t go near the river at night. It ___ be dangerous.","opts":["might","have to","don’t have to"],"a":0,"why":"Опасность возможна, но не точно: might.","whyKk":"Қауіп болуы мүмкін, бірақ нақты емес: might."},
      {"t":"choice","q":"I’m sorry, I ___ come to your party last Saturday. I was ill.","opts":["mustn’t","couldn’t","might not"],"a":1,"why":"Не смог в прошлом — couldn’t.","whyKk":"Өткенде келе алмадым — couldn’t."},
      {"t":"order","ru":"Мне нужно вставать в шесть каждый день.","kk":"Маған күн сайын сағат алтыда тұру керек.","words":["I","have","to","get","up","at","six","every","day"],"a":"I have to get up at six every day"},
      {"t":"order","ru":"Пассажиры должны пристегнуть ремни.","kk":"Жолаушылар белдіктерін тағуы тиіс.","words":["Passengers","must","wear","their","seatbelts"],"a":"Passengers must wear their seatbelts"}
    ]
  },
  i10: {
    words: [
      {"en":"plan","ru":"планировать","kk":"жоспарлау","ex":"We plan to visit our grandmother in May.","g":"act"},
      {"en":"hope","ru":"надеяться","kk":"үміттену","ex":"I hope to see you again soon.","g":"act"},
      {"en":"mind","ru":"возражать","kk":"қарсы болу","ex":"Do you mind opening the window?","g":"act"},
      {"en":"give up","ru":"бросить (привычку, дело)","kk":"тастау, қою","ex":"Don’t give up learning English!","g":"act"},
      {"en":"refuse","ru":"отказаться","kk":"бас тарту","ex":"She refused to answer the question.","g":"act"},
      {"en":"keep","ru":"продолжать","kk":"жалғастыра беру","ex":"He kept talking during the whole film.","g":"act"},
      {"en":"afraid of","ru":"боится","kk":"…дан қорқады","ex":"My little brother is afraid of swimming in deep water.","g":"sign"}
    ],
    more: [
      {"t":"fix","opts":["I hope to visit Japan one day.","I hope visiting Japan one day.","I hope visit Japan one day."],"a":0,"why":"После hope идёт to + глагол.","whyKk":"hope-тан кейін to + етістік келеді."},
      {"t":"fix","opts":["Would you mind to close the door?","Would you mind closing the door?","Would you mind close the door?"],"a":1,"why":"После mind глагол с -ing.","whyKk":"mind-тан кейін етістік -ing-пен келеді."},
      {"t":"fix","opts":["She is afraid of drive at night.","She is afraid of to drive at night.","She is afraid of driving at night."],"a":2,"why":"После предлога of глагол с -ing.","whyKk":"of предлогынан кейін етістік -ing-пен келеді."},
      {"t":"fix","opts":["They plan opening a café next year.","They plan to open a café next year.","They plan open a café next year."],"a":1,"why":"После plan идёт to + глагол.","whyKk":"plan-нан кейін to + етістік келеді."},
      {"t":"fix","opts":["He finished writing his essay at midnight.","He finished to write his essay at midnight.","He finished write his essay at midnight."],"a":0,"why":"После finish глагол с -ing.","whyKk":"finish-тен кейін етістік -ing-пен келеді."},
      {"t":"tr","ru":"Он отказался мне помогать.","kk":"Ол маған көмектесуден бас тартты.","opts":["He refused helping me.","He refused help me.","He refused to help me."],"a":2,"why":"После refuse идёт to: refused to help.","whyKk":"refuse-тан кейін to келеді: refused to help."},
      {"t":"tr","ru":"Мой папа бросил курить.","kk":"Әкем темекіні тастады.","opts":["My dad gave up smoking.","My dad gave up to smoke.","My dad gave up smoke."],"a":0,"why":"После give up глагол с -ing.","whyKk":"give up-тан кейін етістік -ing-пен келеді."},
      {"t":"tr","ru":"Она весь вечер продолжала улыбаться.","kk":"Ол кеш бойы күлімсірей берді.","opts":["She kept to smile all evening.","She kept smiling all evening.","She kept smile all evening."],"a":1,"why":"Keep в значении «продолжать» берёт -ing: kept smiling.","whyKk":"«Жалғастыра беру» мағынасындағы keep -ing-пен келеді: kept smiling."},
      {"t":"tr","ru":"Мы решили не ехать на машине.","kk":"Біз көлікпен бармауды шештік.","opts":["We decided not going by car.","We decided to not going by car.","We decided not to go by car."],"a":2,"why":"После decide — to, а not ставят перед to: decided not to go.","whyKk":"decide-тан кейін to, ал not to-ның алдына қойылады: decided not to go."},
      {"t":"tr","ru":"Научиться играть на гитаре трудно.","kk":"Гитара ойнауды үйрену қиын.","opts":["It’s hard learn the guitar.","It’s hard to learn the guitar.","It’s hard for learning the guitar."],"a":1,"why":"После hard, как после easy, идёт to.","whyKk":"hard сөзінен кейін, easy сияқты, to келеді."},
      {"t":"choice","q":"Do you mind ___ a little longer?","opts":["waiting","to wait","wait"],"a":0,"why":"После mind — -ing: waiting.","whyKk":"mind-тан кейін -ing: waiting."},
      {"t":"choice","q":"I’m thinking about ___ a new phone.","opts":["to buy","buy","buying"],"a":2,"why":"После предлога about глагол с -ing.","whyKk":"about предлогынан кейін етістік -ing-пен келеді."},
      {"t":"choice","q":"We hope ___ the match on Saturday.","opts":["winning","to win","win"],"a":1,"why":"После hope — to: to win.","whyKk":"hope-тан кейін to: to win."},
      {"t":"order","ru":"Он боится летать.","kk":"Ол ұшақпен ұшудан қорқады.","words":["He","is","afraid","of","flying"],"a":"He is afraid of flying"},
      {"t":"order","ru":"Мы планируем переехать в Алматы.","kk":"Біз Алматыға көшуді жоспарлап отырмыз.","words":["We","plan","to","move","to","Almaty"],"a":"We plan to move to Almaty"}
    ]
  },
  i11: {
    words: [
      {"en":"explain","ru":"объяснить","kk":"түсіндіру","ex":"She explained that the bus had been late.","g":"act"},
      {"en":"answer","ru":"ответить","kk":"жауап беру","ex":"He answered that he didn’t know.","g":"act"},
      {"en":"the week before","ru":"неделей раньше","kk":"бір апта бұрын","ex":"He said he had moved to Almaty the week before.","g":"time"},
      {"en":"that day","ru":"в тот день","kk":"сол күні","ex":"She said she was busy that day.","g":"time"},
      {"en":"there","ru":"там","kk":"сол жерде, онда","ex":"She said she had never been there.","g":"word"},
      {"en":"message","ru":"сообщение","kk":"хабарлама","ex":"In her message, she said she would be late.","g":"thing"},
      {"en":"news","ru":"новости","kk":"жаңалық","ex":"He told me the news the next day.","g":"thing"}
    ],
    more: [
      {"t":"fix","opts":["He said me he was hungry.","He told he was hungry.","He said he was hungry."],"a":2,"why":"Said — без «кому», told — всегда с «кому»: told me.","whyKk":"Said «кімге» дегенсіз қолданылады, told — әрқашан «кімге»-мен: told me."},
      {"t":"fix","opts":["She asked me where I worked.","She asked me where did I work.","She asked me where do I work."],"a":0,"why":"В пересказанном вопросе прямой порядок слов, без do и did: where I worked.","whyKk":"Жеткізілген сұрақта сөз реті тура, do мен did жоқ: where I worked."},
      {"t":"fix","opts":["He told us don’t touch the cake.","He told us not to touch the cake.","He told us to not touching the cake."],"a":1,"why":"Запрет передают через not to + глагол.","whyKk":"Тыйым not to + етістік арқылы беріледі."},
      {"t":"fix","opts":["He said he had lost his keys the day before.","He said he has lost his keys the day before.","He said he had lose his keys the day before."],"a":0,"why":"После said время сдвигается назад: lost → had lost.","whyKk":"said-тан кейін шақ артқа жылжиды: lost → had lost."},
      {"t":"fix","opts":["She asked if could I help her.","She asked that I could help her.","She asked if I could help her."],"a":2,"why":"Вопрос «да или нет» передают через if, порядок слов прямой: if I could.","whyKk":"«Иә не жоқ» сұрағы if арқылы беріледі, сөз реті тура: if I could."},
      {"t":"tr","ru":"Он объяснил, что автобус сломался.","kk":"Ол автобустың бұзылып қалғанын түсіндірді.","opts":["He explained me that the bus had broken down.","He explained that the bus had broken down.","He explained that the bus has broken down."],"a":1,"why":"После explain «кому» сразу не ставят. Время сдвигается назад: had broken down.","whyKk":"explain-нен кейін бірден «кімге» қойылмайды. Шақ артқа жылжиды: had broken down."},
      {"t":"tr","ru":"Она спросила, приду ли я на вечеринку.","kk":"Ол менің кешке келетін-келмейтінімді сұрады.","opts":["She asked would I come to the party.","She asked that I would come to the party.","She asked if I would come to the party."],"a":2,"why":"Вопрос «да или нет» передают через if, will становится would.","whyKk":"«Иә не жоқ» сұрағы if арқылы беріледі, will — would болады."},
      {"t":"tr","ru":"Он сказал, что давно живёт там.","kk":"Ол сол жерде көптен бері тұратынын айтты.","opts":["He said he had lived there for a long time.","He said he lives here for a long time.","He said me he had lived there for a long time."],"a":0,"why":"Время сдвигается назад, here становится there. Said — без me.","whyKk":"Шақ артқа жылжиды, here — there болады. Said me-сіз келеді."},
      {"t":"tr","ru":"Учитель велел нам открыть книги.","kk":"Мұғалім бізге кітаптарымызды ашуды айтты.","opts":["The teacher said us to open our books.","The teacher told us to open our books.","The teacher told us open our books."],"a":1,"why":"Просьбу передают так: told + кому + to.","whyKk":"Өтініш былай беріледі: told + кімге + to."},
      {"t":"tr","ru":"Она сказала, что узнала новость неделей раньше.","kk":"Ол жаңалықты бір апта бұрын білгенін айтты.","opts":["She said she had heard the news the week before.","She said she had heard the news next week.","She said she has heard the news the week before."],"a":0,"why":"Last week в пересказе становится the week before, время — had heard.","whyKk":"Жеткізгенде last week — the week before болады, шақ — had heard."},
      {"t":"choice","q":"“I am busy today.” He said he was busy ___.","opts":["the day before","the next day","that day"],"a":2,"why":"Today в пересказе становится that day.","whyKk":"Жеткізгенде today — that day болады."},
      {"t":"choice","q":"“Where is the station?” He asked me where the station ___.","opts":["was it","was","does"],"a":1,"why":"В пересказанном вопросе прямой порядок слов и время назад: where the station was.","whyKk":"Жеткізілген сұрақта сөз реті тура, шақ артқа: where the station was."},
      {"t":"choice","q":"She ___ that she had sent me a message.","opts":["told","asked","said"],"a":2,"why":"Told требует «кому», а здесь его нет, поэтому said.","whyKk":"Told «кімге» дегенді талап етеді, мұнда ол жоқ, сондықтан said."},
      {"t":"order","ru":"Он сказал, что ничего не знает.","kk":"Ол ештеңе білмейтінін айтты.","words":["He","said","he","didn’t","know","anything"],"a":"He said he didn’t know anything"},
      {"t":"order","ru":"Она попросила меня позвонить ей.","kk":"Ол маған қоңырау шалуымды өтінді.","words":["She","asked","me","to","call","her"],"a":"She asked me to call her"}
    ]
  },
  i12: {
    words: [
      {"en":"cinema","ru":"кинотеатр","kk":"кинотеатр","ex":"You went to the cinema yesterday, didn’t you?","g":"thing"},
      {"en":"weather","ru":"погода","kk":"ауа райы","ex":"The weather is nice today, isn’t it?","g":"thing"},
      {"en":"lovely","ru":"чудесный","kk":"тамаша","ex":"It’s a lovely day, isn’t it?","g":"sign"},
      {"en":"agree","ru":"соглашаться","kk":"келісу","ex":"Your parents agreed, didn’t they?","g":"act"},
      {"en":"rarely","ru":"редко","kk":"сирек","ex":"She rarely cooks, does she?","g":"word"},
      {"en":"early","ru":"рано","kk":"ерте","ex":"We have to leave early tomorrow, don’t we?","g":"sign"},
      {"en":"museum","ru":"музей","kk":"мұражай","ex":"We visited a museum last week, didn’t we?","g":"thing"}
    ],
    more: [
      {"t":"fix","opts":["Your brother plays chess, isn’t he?","Your brother plays chess, doesn’t he?","Your brother plays chess, don’t he?"],"a":1,"why":"Вспомогательного нет, у глагола -s, значит в хвостике does: doesn’t he.","whyKk":"Көмекші етістік жоқ, етістікте -s бар, демек соңында does: doesn’t he."},
      {"t":"fix","opts":["They didn’t call you, didn’t they?","They didn’t call you, do they?","They didn’t call you, did they?"],"a":2,"why":"Фраза отрицательная, поэтому хвостик без not. Прошлое — did they.","whyKk":"Сөйлем болымсыз, сондықтан соңы not-сыз. Өткен шақ — did they."},
      {"t":"fix","opts":["Your friends will come, won’t they?","Your friends will come, don’t they?","Your friends will come, aren’t they?"],"a":0,"why":"В хвостике тот же вспомогательный глагол: will → won’t.","whyKk":"Соңында сол көмекші етістік тұрады: will → won’t."},
      {"t":"fix","opts":["Your parents weren’t at home, weren’t they?","Your parents weren’t at home, did they?","Your parents weren’t at home, were they?"],"a":2,"why":"Отрицание с weren’t, значит хвостик were they, без not.","whyKk":"weren’t бар болымсыз сөйлем, демек соңы not-сыз were they."},
      {"t":"fix","opts":["Let’s have some tea, don’t we?","Let’s have some tea, shall we?","Let’s have some tea, will we?"],"a":1,"why":"После Let’s хвостик всегда shall we.","whyKk":"Let’s-тен кейін соңы әрқашан shall we."},
      {"t":"tr","ru":"Погода сегодня чудесная, правда?","kk":"Бүгін ауа райы тамаша, солай емес пе?","opts":["The weather is lovely today, isn’t it?","The weather is lovely today, wasn’t it?","The weather is lovely today, doesn’t it?"],"a":0,"why":"Утверждение с is, значит хвостик isn’t it.","whyKk":"is бар болымды сөйлем, демек соңы isn’t it."},
      {"t":"tr","ru":"Ты ведь редко ходишь в кино?","kk":"Сен киноға сирек барасың ғой, солай ма?","opts":["You rarely go to the cinema, don’t you?","You rarely go to the cinema, do you?","You rarely go to the cinema, are you?"],"a":1,"why":"Rarely, как hardly, делает фразу отрицательной, поэтому хвостик без not: do you.","whyKk":"Rarely, hardly сияқты, сөйлемді болымсыз етеді, сондықтан соңы not-сыз: do you."},
      {"t":"tr","ru":"Музей ведь вчера был закрыт?","kk":"Мұражай кеше жабық болды ғой, солай ма?","opts":["The museum was closed yesterday, didn’t it?","The museum was closed yesterday, isn’t it?","The museum was closed yesterday, wasn’t it?"],"a":2,"why":"Утверждение с was, хвостик в том же времени: wasn’t it.","whyKk":"was бар болымды сөйлем, соңы сол шақта: wasn’t it."},
      {"t":"tr","ru":"Ты ведь со мной согласен?","kk":"Сен менімен келісесің ғой, солай ма?","opts":["You agree with me, don’t you?","You agree with me, aren’t you?","You agree with me, doesn’t you?"],"a":0,"why":"Вспомогательного нет, с you — do: don’t you.","whyKk":"Көмекші етістік жоқ, you-мен do: don’t you."},
      {"t":"tr","ru":"Она ведь не умеет плавать?","kk":"Ол жүзе алмайды ғой, солай ма?","opts":["She can’t swim, can’t she?","She can’t swim, does she?","She can’t swim, can she?"],"a":2,"why":"Отрицание с can’t, хвостик без not: can she.","whyKk":"can’t бар болымсыз сөйлем, соңы not-сыз: can she."},
      {"t":"choice","q":"They arrived early, ___?","opts":["weren’t they","didn’t they","don’t they"],"a":1,"why":"Arrived — прошлое без вспомогательного, помогает did: didn’t they.","whyKk":"Arrived — көмекшісіз өткен шақ, did көмектеседі: didn’t they."},
      {"t":"choice","q":"Your sister rarely eats sweets, ___?","opts":["does she","doesn’t she","is she"],"a":0,"why":"Rarely уже отрицание, поэтому хвостик без not: does she.","whyKk":"Rarely — болымсыз сөз, сондықтан соңы not-сыз: does she."},
      {"t":"choice","q":"We should go home now, ___?","opts":["don’t we","shouldn’t we","aren’t we"],"a":1,"why":"В хвостике тот же глагол: should → shouldn’t.","whyKk":"Соңында сол етістік: should → shouldn’t."},
      {"t":"order","ru":"Ты ведь был в этом музее?","kk":"Сен бұл мұражайда болғансың ғой, солай ма?","words":["You","have","been","to","this","museum,","haven’t","you"],"a":"You have been to this museum, haven’t you"},
      {"t":"order","ru":"Она ведь не опоздала?","kk":"Ол кешікпеді ғой, солай ма?","words":["She","wasn’t","late,","was","she"],"a":"She wasn’t late, was she"}
    ]
  },
  i13: {
    words: [
      {"en":"too much","ru":"слишком много (того, что не считают)","kk":"тым көп (саналмайтын)","ex":"I ate too much cake at the party.","g":"word"},
      {"en":"warm","ru":"тёплый","kk":"жылы","ex":"It isn’t warm enough to go outside without a coat.","g":"sign"},
      {"en":"expensive","ru":"дорогой","kk":"қымбат","ex":"The tickets were too expensive, so we stayed at home.","g":"sign"},
      {"en":"short","ru":"низкий (ростом)","kk":"аласа","ex":"He is too short to get the book from the top shelf.","g":"sign"},
      {"en":"shelf","ru":"полка","kk":"сөре","ex":"The top shelf is too high for me.","g":"thing"},
      {"en":"loud","ru":"громкий","kk":"қатты, шулы","ex":"The music is too loud. I can’t hear you.","g":"sign"},
      {"en":"fit","ru":"подходить по размеру","kk":"шақ келу","ex":"The sofa is too big to fit through the door.","g":"act"}
    ],
    more: [
      {"t":"fix","opts":["The water isn’t warm enough to swim.","The water isn’t enough warm to swim.","The water isn’t warm enough for swim."],"a":0,"why":"Enough стоит после прилагательного, а дальше to + глагол.","whyKk":"Enough сын есімнен кейін тұрады, одан кейін to + етістік."},
      {"t":"fix","opts":["This jacket is too much expensive to buy.","This jacket is too expensive to buy.","This jacket is too expensive for buy."],"a":1,"why":"Перед прилагательным просто too, без much, а дальше to + глагол.","whyKk":"Сын есімнің алдында much-сыз жай too, одан кейін to + етістік."},
      {"t":"fix","opts":["We don’t have eggs enough for a cake.","We don’t have too eggs for a cake.","We don’t have enough eggs for a cake."],"a":2,"why":"Перед существительным enough идёт первым: enough eggs.","whyKk":"Зат есімнің алдында enough бірінші тұрады: enough eggs."},
      {"t":"fix","opts":["There is too many noise in this room.","There is too much noise in this room.","There is too noise in this room."],"a":1,"why":"Шум не считают, поэтому too much.","whyKk":"Шуды санамаймыз, сондықтан too much."},
      {"t":"fix","opts":["The music was too loud, so I couldn’t sleep.","The music was enough loud, so I couldn’t sleep.","The music was too much loud, so I couldn’t sleep."],"a":0,"why":"Громко — проблема, значит too, и сразу перед прилагательным.","whyKk":"Қатты дыбыс — мәселе, демек too, сын есімнің дәл алдында."},
      {"t":"tr","ru":"Эта полка слишком высоко, мне не достать.","kk":"Бұл сөре тым биік, қолым жетпейді.","opts":["This shelf is high enough for me to reach.","This shelf is too much high for me to reach.","This shelf is too high for me to reach."],"a":2,"why":"Достать не получается, значит too high. High enough значило бы, что достать можно.","whyKk":"Қол жетпейді, демек too high. High enough қол жетеді дегенді білдірер еді."},
      {"t":"tr","ru":"Мой брат слишком низкий для баскетбола.","kk":"Ағам баскетбол ойнауға тым аласа.","opts":["My brother is too short to play basketball.","My brother is short enough to play basketball.","My brother is enough short to play basketball."],"a":0,"why":"Рост мешает, значит too short.","whyKk":"Бойы кедергі, демек too short."},
      {"t":"tr","ru":"В супе слишком много соли.","kk":"Сорпада тұз тым көп.","opts":["There is too many salt in the soup.","There is too much salt in the soup.","There is enough salt in the soup."],"a":1,"why":"Соль не считают, поэтому too much. Enough значило бы «достаточно».","whyKk":"Тұзды санамаймыз, сондықтан too much. Enough «жеткілікті» дегенді білдірер еді."},
      {"t":"tr","ru":"Эти джинсы мне не подходят: они слишком маленькие.","kk":"Бұл джинсы маған шақ емес: тым кішкентай.","opts":["These jeans don’t fit me. They are small enough.","These jeans don’t fit me. They are enough small.","These jeans don’t fit me. They are too small."],"a":2,"why":"Маленькие — проблема, значит too small.","whyKk":"Кішкентай болғаны — мәселе, демек too small."},
      {"t":"tr","ru":"У нас хватит денег на такси?","kk":"Таксиге ақшамыз жете ме?","opts":["Do we have money enough for a taxi?","Do we have enough money for a taxi?","Do we have too money for a taxi?"],"a":1,"why":"Перед существительным enough идёт первым: enough money.","whyKk":"Зат есімнің алдында enough бірінші тұрады: enough money."},
      {"t":"choice","q":"The music is ___ loud. Please turn it down.","opts":["too","enough","too much"],"a":0,"why":"Громко — проблема, значит too.","whyKk":"Қатты — мәселе, демек too."},
      {"t":"choice","q":"Is the room ___ for all the guests?","opts":["enough big","too big enough","big enough"],"a":2,"why":"Enough стоит после прилагательного: big enough.","whyKk":"Enough сын есімнен кейін тұрады: big enough."},
      {"t":"choice","q":"There are ___ people on this bus. Let’s wait for the next one.","opts":["too much","too many","enough"],"a":1,"why":"Людей считают, и их слишком много: too many.","whyKk":"Адамдарды санаймыз, олар тым көп: too many."},
      {"t":"order","ru":"Этот телефон слишком дорогой для меня.","kk":"Бұл телефон маған тым қымбат.","words":["This","phone","is","too","expensive","for","me"],"a":"This phone is too expensive for me"},
      {"t":"order","ru":"Вода достаточно тёплая, чтобы купаться?","kk":"Су шомылуға жеткілікті жылы ма?","words":["Is","the","water","warm","enough","to","swim"],"a":"Is the water warm enough to swim"}
    ]
  },
  i14: {
    words: [
      {"en":"himself","ru":"себя, сам (он)","kk":"өзі, өзін (ер адам)","ex":"He made breakfast himself.","g":"word"},
      {"en":"yourself","ru":"себя, сам (ты)","kk":"өзің, өзіңді","ex":"Take care of yourself!","g":"word"},
      {"en":"ourselves","ru":"себя, сами (мы)","kk":"өзіміз, өзімізді","ex":"We built this website ourselves.","g":"word"},
      {"en":"itself","ru":"себя, само","kk":"өзі, өзін (зат, жануар)","ex":"The machine turns itself off at night.","g":"word"},
      {"en":"cut","ru":"порезать","kk":"кесіп алу","ex":"Be careful, you might cut yourself.","g":"act"},
      {"en":"knife","ru":"нож","kk":"пышақ","ex":"She dropped the knife and nearly cut herself.","g":"thing"},
      {"en":"teach","ru":"учить, обучать","kk":"үйрету","ex":"My uncle taught himself to cook.","g":"act"}
    ],
    more: [
      {"t":"fix","opts":["He looked at hisself in the shop window.","He looked at herself in the shop window.","He looked at himself in the shop window."],"a":2,"why":"О нём — himself. Слова hisself нет, а herself говорят о женщине.","whyKk":"Ер адам туралы — himself. Hisself деген сөз жоқ, herself әйел туралы айтылады."},
      {"t":"fix","opts":["We enjoyed ourselves at the concert.","We enjoyed us at the concert.","We enjoyed ourself at the concert."],"a":0,"why":"С we — ourselves, во множественном числе.","whyKk":"we-мен — ourselves, көпше түрде."},
      {"t":"fix","opts":["My brother and I help ourselves with homework.","My brother and I help each other with homework.","My brother and I help each others with homework."],"a":1,"why":"Помогаем друг другу — each other, без -s.","whyKk":"Бір-бірімізге көмектесеміз — each other, -s-сіз."},
      {"t":"fix","opts":["Did you make this cake yourself?","Did you make this cake myself?","Did you make this cake itself?"],"a":0,"why":"Спрашиваешь «ты сам?», значит yourself.","whyKk":"«Өзің істедің бе?» деп сұрайсың, демек yourself."},
      {"t":"fix","opts":["The light turns off by it.","The light turns off by himself.","The light turns off by itself."],"a":2,"why":"Свет — вещь, «сам» о вещи — by itself.","whyKk":"Жарық — зат, затқа қатысты «өзінен-өзі» — by itself."},
      {"t":"tr","ru":"Он порезался ножом.","kk":"Ол пышақпен қолын кесіп алды.","opts":["He cut him with a knife.","He cut himself with a knife.","He cut hisself with a knife."],"a":1,"why":"Порезал сам себя — himself. Him значило бы, что порезал другого.","whyKk":"Өзін-өзі кесіп алды — himself. Him басқа біреуді кесті дегенді білдірер еді."},
      {"t":"tr","ru":"Угощайся пиццей!","kk":"Пиццадан ала бер!","opts":["Help you to some pizza!","Help yourselfs to some pizza!","Help yourself to some pizza!"],"a":2,"why":"«Угощайся» — help yourself. Во множественном числе было бы yourselves, а yourselfs такого слова нет.","whyKk":"«Ала бер» — help yourself. Көпше түрі yourselves болар еді, yourselfs деген сөз жоқ."},
      {"t":"tr","ru":"Мы сами покрасили комнату.","kk":"Бөлмені өзіміз боядық.","opts":["We painted the room ourselves.","We painted the room ourself.","We painted the room us."],"a":0,"why":"Сами, без помощи, с we — ourselves.","whyKk":"Көмексіз, өзіміз, we-мен — ourselves."},
      {"t":"tr","ru":"Они посмотрели друг на друга и промолчали.","kk":"Олар бір-біріне қарап, үндемей қалды.","opts":["They looked at themselves and said nothing.","They looked at each other and said nothing.","They looked at each others and said nothing."],"a":1,"why":"Друг на друга — each other. Themselves значило бы, что каждый смотрел на себя.","whyKk":"Бір-біріне — each other. Themselves әрқайсысы өзіне қарады дегенді білдірер еді."},
      {"t":"tr","ru":"Дверь открылась сама.","kk":"Есік өзінен-өзі ашылды.","opts":["The door opened by itself.","The door opened by himself.","The door opened by it."],"a":0,"why":"Дверь — вещь, «сама» о вещи — by itself.","whyKk":"Есік — зат, затқа қатысты «өзінен-өзі» — by itself."},
      {"t":"choice","q":"Mom, I’m eight now. I can tie my shoes ___!","opts":["me","mine","myself"],"a":2,"why":"Сам, без помощи, с I — myself.","whyKk":"Көмексіз, өзім, I-мен — myself."},
      {"t":"choice","q":"Children, did you enjoy ___ at the zoo?","opts":["yourself","yourselves","themselves"],"a":1,"why":"Обращаешься к нескольким детям: yourselves.","whyKk":"Бірнеше балаға айтасың: yourselves."},
      {"t":"choice","q":"My grandfather taught ___ to play chess.","opts":["hisself","herself","himself"],"a":2,"why":"Дедушка научил сам себя — himself.","whyKk":"Атам өзін-өзі үйретті — himself."},
      {"t":"order","ru":"Он сам починил велосипед.","kk":"Ол велосипедті өзі жөндеді.","words":["He","repaired","the","bike","himself"],"a":"He repaired the bike himself"},
      {"t":"order","ru":"Мы знаем друг друга с детства.","kk":"Біз бір-бірімізді бала кезден білеміз.","words":["We","have","known","each","other","since","childhood"],"a":"We have known each other since childhood"}
    ]
  }
});

// Russian catalog, area 'shell' (lane A): the same keys and {params} as en/shell.js.
export default {
  // the loading screen
  'shell.boot.waking': 'Будим ферму…',
  'shell.boot.open': 'Открываем ворота…',
  'shell.boot.retry': 'Ферма пока не отвечает. Пробуем снова…',
  'shell.boot.asleep': 'Похоже, сервер фермы спит. Он запущен? Всё ещё пробуем…',
  'shell.boot.mismatch': 'Сервер фермы работает с другими файлами игры. Перезапусти его и обнови страницу.',
  'shell.boot.failed': 'Harness Hollow не смог запуститься (нужен WebGL2). Посмотри консоль.',
  'shell.noscript': 'Harness Hollow нужны JavaScript и WebGL2.',

  // the farmer picker
  'shell.slot.who': 'Кто играет на этом экране?',
  'shell.slot.welcomeBack': 'С возвращением! Кто играет на этом экране?',
  'shell.slot.pickOne': 'Выбери одного фермера для этого экрана. Другой фермер играет на своём экране.',
  'shell.slot.invitedBy': 'Тебя пригласили: {host}. Выбери имя и цвет, чтобы фермерить вместе.',
  'shell.slot.invited': 'Тебя пригласили! Выбери имя и цвет, чтобы фермерить вместе.',
  'shell.slot.newFarm': 'Твоя новая ферма готова! Кто первый фермер?',
  'shell.slot.playing': 'Сейчас играет',
  'shell.slot.away': 'Нет на месте',
  'shell.slot.continue': 'Продолжить',
  'shell.slot.newDevice': 'Это ты на новом устройстве? Открой свою личную ссылку на ферму.',
  'shell.slot.pass': 'Пароль фермы',
  'shell.slot.reclaim': 'Это я на новом устройстве',
  'shell.slot.name': 'Твоё имя',
  'shell.slot.nameFor': 'Имя фермера {n}',
  'shell.slot.play': 'Играть',
  'shell.slot.needName': 'Сначала введи имя.',
  'shell.slot.needPass': 'Введи и пароль фермы.',
  'shell.slot.colour': 'Цвет',
  'shell.slot.colourTaken': '{name} уже взял цвет: {colour}. Выбери другой.',
  'shell.slot.swatchTaken': '{name}: {colour}',
  'shell.slot.swatchTakenLabel': '{colour}: занят, {name}',
  'shell.slot.lockout': 'Слишком много неверных паролей. Подожди минуту.',
  'shell.swatch.teal': 'Бирюзовый',
  'shell.swatch.coral': 'Коралловый',
  'shell.swatch.sunflower': 'Подсолнечный',
  'shell.swatch.sky': 'Небесный',
  'shell.swatch.plum': 'Сливовый',
  'shell.swatch.leaf': 'Листовой',
  'shell.swatch.this': 'этот цвет',

  // the panel frame
  'shell.panel.broken': 'Эту страницу не удалось отрисовать. С фермой всё в порядке; попробуй через минуту.',
  // ui/hscroll.js
  'shell.scroll.left': 'Прокрутить влево',
  'shell.scroll.right': 'Прокрутить вправо',

  // the partner comes and goes (a feed line after the farmer's name, and a toast)
  'shell.peer.arrivedFeed': 'на ферме 🌻',
  'shell.peer.leftFeed': 'пока не на ферме',
  'shell.peer.arrived': '{name} на ферме 🌻',

  // photo mode
  'shell.photo.mode': 'Режим фото: нажми P или Esc, чтобы вернуться',
  'shell.photo.label': 'Твоё фото',
  'shell.photo.alt': 'Фото фермы',
  'shell.photo.save': 'Задержи палец на картинке, чтобы сохранить или поделиться.',

  // the partner asks for coins saved for a wish
  'shell.wish.ribbon': 'Вопрос о желании',
  'shell.wish.ask': 'Отложено на {thing:defObj}: {n} монет. {name} хочет их потратить. Без ответа они освободятся через {left}.',
  'shell.wish.askAny': 'Отложено на желание: {n} монет. {name} хочет их потратить. Без ответа они освободятся через {left}.',
  'shell.wish.yes': 'Да, давай',
  'shell.wish.keep': 'Продолжить копить',

  // hearts toasts ("+2 ♥  {reason}")
  'shell.hearts.thanks': '{name}: спасибо',
  'shell.hearts.team': 'Командная работа',
  'shell.hearts.tend': '{name}: уход за твоим урожаем',
  'shell.hearts.highFive': 'Дай пять!',
  'shell.hearts.keepsake': 'Подарок от {name}',
  'shell.highFiveWait': '{name} ждёт «дай пять» ✋ (T)',

  // index.html: the HUD skeleton's names for screen readers and its tips
  'shell.html.canvas': 'Ферма. Нажми на грядку, чтобы посадить или собрать урожай; Q и E поворачивают вид.',
  'shell.html.farm': 'Ферма',
  'shell.html.levelCard': 'Уровень фермы',
  'shell.html.levelSr': 'Уровень фермы',
  'shell.html.xpBar': 'Опыт фермы',
  'shell.html.farmers': 'Фермеры',
  'shell.html.goals': 'Цели',
  'shell.html.treasury': 'Казна',
  'shell.html.coinsTip': 'Казна фермы (общая). Открыть Рынок',
  'shell.html.acornsTip': 'Жёлуди (общие). Редкие лакомства для особых вещей',
  'shell.html.heartsTip': 'Твои сердечки (личные): их получают за игру вместе',
  'shell.html.barnTip': 'Амбар (I)',
  'shell.html.coinsSr': ' монет',
  'shell.html.acornsSr': ' жёлудей',
  'shell.html.heartsSr': ' сердечек',
  'shell.html.barnSr': ' предметов в амбаре',
  'shell.html.view': 'Вид',
  'shell.html.together': 'Вместе',
  'shell.html.activity': 'Действия',
  'shell.html.seeds': 'Семена',
  'shell.html.build': 'Постройка',
  'shell.html.tools': 'Инструменты',
  'shell.html.menus': 'Меню фермы',
};

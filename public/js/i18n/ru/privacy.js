// Russian catalog, area 'privacy': the same keys and {params} as en/privacy.js.
export default {
  // ---- Settings > Farm (ui/privacy.js)
  'privacy.title': 'Конфиденциальность',
  'privacy.row': 'Твои данные',
  'privacy.link': 'Прочитать уведомление о конфиденциальности',
  'privacy.help.multi': 'Что этот сайт хранит о тебе, как долго и как запросить копию или удаление.',
  'privacy.help.single': 'Этот сервер фермы хранит твою ферму на своём компьютере; ничего никуда не уходит, если ты не пользуешься помощником.',
  'privacy.delete.row': 'Удалить ферму',
  'privacy.delete.button': 'Удалить ферму сейчас…',
  'privacy.delete.help': 'Всё на ней исчезает сразу, для обоих фермеров. Это нельзя отменить.',
  // ---- the confirm (ui/dialogs.js confirm: "Keep my farm" has the focus)
  'privacy.delete.confirm.title': 'Удалить ферму?',
  'privacy.delete.confirm.lead': 'Всё на ферме «{farm}» исчезнет для обоих фермеров.',
  'privacy.delete.confirm.leadNoName': 'Всё на этой ферме исчезнет для обоих фермеров.',
  'privacy.delete.confirm.body': 'Поля, животные, постройки, оба фермера со всем прогрессом и все резервные копии удаляются сразу. Никто не сможет их вернуть, даже мы.',
  'privacy.delete.confirm.ok': 'Удалить навсегда',
  'privacy.delete.confirm.cancel': 'Оставить ферму',
  'privacy.delete.confirm.fine': 'Если твой напарник сейчас играет, на его экране появится, что ферма удалена.',
  'privacy.delete.err.AUTH': 'Это устройство не может удалить эту ферму. Сначала открой свою личную ссылку на ферму.',
  'privacy.delete.err.RATE': 'С этой сети только что удалили много ферм. Попробуй чуть позже.',
  'privacy.delete.err.NET': 'Ферма не ответила, поэтому ничего не удалено. Попробуй через минуту.',
  // ---- the gate of a deleted farm, and every gate's privacy link (ui/farm-gate.js)
  'privacy.gate.deleted.title': 'Эта ферма удалена',
  'privacy.gate.deleted.lead': 'Один из её фермеров удалил её вместе со всем содержимым. Спасибо, что фермерствовал здесь! Новая ферма создаётся одним нажатием.',
  'privacy.gate.link': 'Конфиденциальность',
  // ---- the privacy page's script (js/privacy.js; the page's own text is public/privacy.html, in both languages)
  'privacy.page.err.kind': 'Выбери, что тебе нужно.',
  'privacy.page.err.short': 'Ещё пара слов, пожалуйста: не меньше {min} знаков.',
  'privacy.page.err.long': 'Это больше {max} знаков. Можешь немного сократить?',
  'privacy.page.err.contact': 'Контакт не длиннее {max} знаков, пожалуйста.',
  'privacy.page.sending': 'Отправляем…',
  'privacy.page.send': 'Отправить запрос',
  'privacy.page.err.RATE': 'С этой сети сейчас слишком много запросов. Попробуй чуть позже.',
  'privacy.page.err.FULL': 'Сегодня слишком много запросов. Попробуй завтра.',
  'privacy.page.err.BAD': 'В форме что-то не так. Проверь и попробуй ещё раз.',
  'privacy.page.err.NET': 'Сервер не ответил. Твои слова никуда не делись: попробуй через минуту.',
};

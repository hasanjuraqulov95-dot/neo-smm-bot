const TelegramBot = require('node-telegram-bot-api');
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot ishlamoqda...\n');
});
server.listen(process.env.PORT || 3000);

const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const opts = {
    reply_markup: {
      inline_keyboard: [
        [{ text: '🚀 Buyurtma berish', callback_data: 'order' }],
        [{ text: '💰 Balans', callback_data: 'balance' }, { text: 'ℹ️ Yordam', callback_data: 'help' }]
      ]
    }
  };
  bot.sendMessage(chatId, `Assalomu alaykum, ${msg.from.first_name}!\n\n🤖 *Neo SMM Bot* xizmatiga xush kelibsiz.\nBu yerda ijtimoiy tarmoqlar uchun nakrutka xizmatlaridan foydalanishingiz mumkin.`, { parse_mode: 'Markdown', ...opts });
});

bot.on('callback_query', (query) => {
  const chatId = query.message.chat.id;
  if (query.data === 'order') {
    bot.sendMessage(chatId, 'Kanal manzili va kerakli obunachilar sonini kiriting. (Bu namuna xolos, SMM panel API keyinchalik ulanadi)');
  } else if (query.data === 'balance') {
    bot.sendMessage(chatId, 'Sizning balansingiz: 0 so\'m\n\nHisobni to\'ldirish uchun adminga murojaat qiling.');
  } else if (query.data === 'help') {
    bot.sendMessage(chatId, 'Savollar bo\'yicha administratorga yozing: @admin_username');
  }
});
             

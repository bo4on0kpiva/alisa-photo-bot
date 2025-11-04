const { Telegraf } = require('telegraf');

module.exports = async (req, res) => {
  // Разрешаем CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
  
  if (req.method === 'POST') {
    const bot = new Telegraf('8464766413:AAG0GFyK3r62Nr2HFAzY_HzBOtcGqoRyewk');
    
    // Обработка вебхука
    try {
      await bot.handleUpdate(req.body);
      res.status(200).json({ status: 'ok' });
    } catch (error) {
      console.log('Ошибка:', error);
      res.status(200).json({ status: 'error', error: error.message });
    }
  } else {
    res.status(200).json({ status: 'Bot is running!' });
  }
};
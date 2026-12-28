const mineflayer = require('mineflayer');
const http = require('http');

const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200);
  res.end('KeepAlive_AI is running!');
}).listen(PORT, () => console.log('Web server on port ' + PORT));

function startBot() {
  const bot = mineflayer.createBot({
    host: 'alexx9320304.tkmc.net',
    username: 'KeepAlive_AI',
    version: '1.21.11'
  });

  bot.once('spawn', () => {
    console.log('KeepAlive_AI зашел на сервер!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 200);
      bot.look(bot.entity.yaw + 0.6, 0, true);
    }, 30000);
  });

  bot.on('end', () => {
    console.log('Переподключение через 15 сек...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', (err) => console.log('Ошибка:', err.message));
}

startBot();

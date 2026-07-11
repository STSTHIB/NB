const mineflayer = require('mineflayer');
const config = require('./config.json');

function createBot() {
  const bot = mineflayer.createBot({
    host: config.host,
    port: config.port,
    username: config.username,
    auth: 'offline'
  });

  bot.on('spawn', () => {
    console.log('机器人成功进入服务器，开始挂机');
    setInterval(() => {
      const actions = ['forward', 'back', 'left', 'right', 'jump'];
      const act = actions[Math.floor(Math.random() * actions.length)];
      bot.setControlState(act, true);
      setTimeout(() => bot.setControlState(act, false), 800);
    }, 12000);
  });

  bot.on('error', (err) => {
    console.log('连接错误：', err);
    setTimeout(createBot, 3000);
  });

  bot.on('end', () => {
    console.log('断开连接，正在重连');
    setTimeout(createBot, 3000);
  });
}

createBot();

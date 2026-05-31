const { Client, GatewayIntentBits } = require('discord.js');
const { REST } = require('@discordjs/rest');
const { Routes } = require('discord-api-types/v9');
const squid = require('./squid.json');
const eventHandlers = require('./src/handlers/eventHandlers');
const { commandMap } = require('./src/handlers/commandHandler');

const { Collection } = require('discord.js');

const client = new Client({
  intents: Object.keys(GatewayIntentBits).map((k) => GatewayIntentBits[k]),
});

client.commands = new Collection();
client.buttons = new Collection();
client.selectMenus = new Collection();
client.modals = new Collection();

eventHandlers(client);

const rest = new REST({ version: '10' }).setToken(squid.botSettings.token);

(async () => {
  try {
    console.log('(/) komutları başlatıldı ve yenilendi!');

    await rest.put(
      Routes.applicationGuildCommands(
        squid.botSettings.clientID,
        squid.botSettings.ServerID
      ),
      { body: commandMap.map((cmd) => cmd.data.toJSON()) }
    );

    console.log('(/) komutları başarıyla yüklendi!');
  } catch (error) {
    console.error(error);
  }
})();

client
  .login(squid.botSettings.token)
  .then(() => {
    console.clear();
    console.log('[SqdBots] ' + client.user.username + ' Giriş Yaptım.');
  })
  .catch((err) => console.log(err));


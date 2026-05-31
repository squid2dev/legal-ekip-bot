const { Collection } = require('discord.js');
const fs = require('fs'); 
const commandFiles = fs.readdirSync('./src/commands/').filter(file => file.endsWith('.js'));
const commandMap = new Collection();

for (const file of commandFiles) {
    const command = require(`../commands/${file}`);
    if (command.data) {
        commandMap.set(command.data.name, command);
        console.log(`[Squid API] Yüklendi: ${command.data.name}`);
    } else {
        console.log(`Hata: ${file} dosyasında komut bilgileri eksik.`);
    }
}



module.exports = {
    commandMap: commandMap,
    handleCommand: async (interaction) => {
        if (!interaction.isCommand()) return;
        const { commandName } = interaction;
        const command = commandMap.get(commandName);
        try {
            if (command) {
                await command.execute(interaction);
            } else {
                await interaction.reply({ content: 'Unknown command!', flags: 64 });
            }
        } catch (error) {
            console.error(error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', flags: 64 });
            } else {
                await interaction.editReply({ content: 'There was an error while executing this command!' }).catch(() => {});
            }
        }
    }
};

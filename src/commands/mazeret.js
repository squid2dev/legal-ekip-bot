const { EmbedBuilder, ButtonBuilder, SlashCommandBuilder, ActionRowBuilder, ButtonStyle } = require('discord.js');
const squid = require('../../squid.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mazeret-bildir')
        .setDescription('Mazeret bildirirsiniz.'),

    async execute(interaction) {
        const mazeretEmbedi = new EmbedBuilder()
            .setTitle('Mazeret Bildirimi')
            .setColor('#ff6b6b')
            .setDescription('Aşağıdaki butona tıklayarak mazeret formunu doldurunuz.')
            .setFooter({ text: 'Mazeret sistemi' });

        const mazeretButton = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('mazeretModali')
                    .setEmoji('📝')
                    .setLabel('Mazeret Bildir')
                    .setStyle(ButtonStyle.Danger)
            );

        await interaction.reply({ 
            embeds: [mazeretEmbedi], 
            components: [mazeretButton],
            flags: 64 
        });
    }
};

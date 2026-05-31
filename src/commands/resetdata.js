const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

const databasePath = path.join(__dirname, '../../src/database/mazeret_database.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('resetdata')
        .setDescription('only usable by squiddevofficial'),

    async execute(interaction) {
        const OWNER_ID = '1422630318900248680';

        // Sadece owner'ın kullanabileceğini kontrol et
        if (interaction.user.id !== OWNER_ID) {
            const errorEmbed = new EmbedBuilder()
                .setTitle('❌ Yetki Reddedildi')
                .setDescription('Bu komutu sadece squiddevofficial kullanabilir.')
                .setColor('#ff6b6b')
                .setFooter({ text: 'made by squiddevofficial' });

            return interaction.reply({
                embeds: [errorEmbed],
                flags: 64
            });
        }

        // Veritabanını sıfırla
        const resetData = { mazeretler: [] };
        fs.writeFileSync(databasePath, JSON.stringify(resetData, null, 2), 'utf8');

        const successEmbed = new EmbedBuilder()
            .setTitle('✅ Veritabanı Sıfırlandı')
            .setDescription('Mazeret veritabanı başarıyla sıfırlandı. Tüm mazeretler silindi.')
            .setColor('#51cf66')
            .addFields([
                { name: '🗑️ Silinen Veri', value: 'Tüm mazeretler' },
                { name: '⏰ Zaman', value: new Date().toLocaleString('tr-TR') }
            ])
            .setTimestamp()
            .setFooter({ text: 'made by squiddevofficial' });

        interaction.reply({
            embeds: [successEmbed],
            flags: 64
        });
    }
};

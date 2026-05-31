const { EmbedBuilder, SlashCommandBuilder, ActionRowBuilder, StringSelectMenuBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

const databasePath = path.join(__dirname, '../../src/database/mazeret_database.json');

function readDatabase() {
    try {
        const data = fs.readFileSync(databasePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return { mazeretler: [] };
    }
}

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mazeret-gecmisi')
        .setDescription('Mazeret geçmişini görüntüle'),

    async execute(interaction) {
        const database = readDatabase();
        const userId = interaction.member.id;
        
        // Kullanıcının mazeretlerini filtrele
        const userExcuses = database.mazeretler.filter(m => m.userId === userId);

        if (userExcuses.length === 0) {
            return interaction.reply({ 
                content: '❌ Henüz mazeret kaydınız bulunmamaktadır.',
                flags: 64 
            });
        }

        // Filter menu oluştur
        const filterMenu = new ActionRowBuilder()
            .addComponents(
                new StringSelectMenuBuilder()
                    .setCustomId('mazeretFilterMenu')
                    .setPlaceholder('Filtre seçiniz...')
                    .addOptions([
                        {
                            label: 'Tümü',
                            value: 'all',
                            emoji: '📋'
                        },
                        {
                            label: 'Beklemede',
                            value: 'beklemede',
                            emoji: '⏳'
                        },
                        {
                            label: 'Onaylanan',
                            value: 'onaylanan',
                            emoji: '✅'
                        },
                        {
                            label: 'Reddedilen',
                            value: 'reddedilen',
                            emoji: '❌'
                        }
                    ])
            );

        const initialEmbed = new EmbedBuilder()
            .setTitle('🗂️ Mazeret Geçmişi')
            .setColor('#5865F2')
            .setDescription('Aşağıdan filtreyi seçerek mazeretlerinizi görüntüleyiniz.')
            .setFooter({ text: `Toplam mazeret: ${userExcuses.length}` });

        const response = await interaction.reply({ 
            embeds: [initialEmbed], 
            components: [filterMenu],
            flags: 64 
        });

        // Collector oluştur
        const collector = response.createMessageComponentCollector({ time: 300000 });

        collector.on('collect', async (selectInteraction) => {
            if (selectInteraction.customId !== 'mazeretFilterMenu') return;

            const filter = selectInteraction.values[0];
            let filteredExcuses = userExcuses;

            if (filter === 'beklemede') {
                filteredExcuses = userExcuses.filter(m => m.status === 'beklemede');
            } else if (filter === 'onaylanan') {
                filteredExcuses = userExcuses.filter(m => m.status === 'onaylanan');
            } else if (filter === 'reddedilen') {
                filteredExcuses = userExcuses.filter(m => m.status === 'reddedilen');
            }

            if (filteredExcuses.length === 0) {
                return selectInteraction.reply({
                    content: `❌ Bu kategoride mazeret bulunmamaktadır.`,
                    flags: 64
                });
            }

            // Mazeretleri paginate etmek için 5'er grupla
            const pageSize = 5;
            const pages = [];
            for (let i = 0; i < filteredExcuses.length; i += pageSize) {
                pages.push(filteredExcuses.slice(i, i + pageSize));
            }

            let currentPage = 0;

            const generateEmbed = (pageNum) => {
                const embed = new EmbedBuilder()
                    .setTitle('🗂️ Mazeret Geçmişi')
                    .setColor('#5865F2')
                    .setFooter({ text: `Sayfa ${pageNum + 1}/${pages.length} | Toplam: ${filteredExcuses.length}` });

                const pageExcuses = pages[pageNum];
                let description = '';

                pageExcuses.forEach((exc, idx) => {
                    const statusEmoji = exc.status === 'beklemede' ? '⏳' : 
                                       exc.status === 'onaylanan' ? '✅' : '❌';
                    
                    description += `${idx + 1}. **[${statusEmoji} ${exc.status.toUpperCase()}]**\n`;
                    description += `📅 Tarih: ${exc.date}\n`;
                    description += `⏱️ Süre: ${exc.duration} saat\n`;
                    description += `📌 Sebep: ${exc.reason}\n`;
                    description += `📝 Açıklama: ${exc.explanation || 'Yok'}\n`;
                    description += `🕐 Gönderilme: ${new Date(exc.timestamp).toLocaleString('tr-TR')}\n`;
                    if (exc.reviewedBy) {
                        description += `👤 İnceleyici: <@${exc.reviewedBy}>\n`;
                    }
                    if (exc.reviewReason) {
                        description += `💬 Açıklama: ${exc.reviewReason}\n`;
                    }
                    description += '\n';
                });

                embed.setDescription(description);
                return embed;
            };

            selectInteraction.update({
                embeds: [generateEmbed(0)]
            });
        });

        collector.on('end', () => {
            response.edit({ components: [] }).catch(() => {});
        });
    }
};

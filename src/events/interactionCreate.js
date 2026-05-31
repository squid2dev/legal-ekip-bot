const { handleCommand } = require('../handlers/commandHandler');
const { InteractionType, EmbedBuilder, ActionRowBuilder, ButtonBuilder, StringSelectMenuBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ChannelType, ButtonStyle } = require('discord.js');
const squid = require('../../squid.json');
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

function writeDatabase(data) {
    fs.writeFileSync(databasePath, JSON.stringify(data, null, 2), 'utf8');
}

function generateExcuseId() {
    return 'MAZ-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

module.exports = {
    name: 'interactionCreate',

    /**
     * @param {import('discord.js').CommandInteraction} interaction
     * @param {import('discord.js').Client} client
     */
    async execute(interaction, client) {
        // komut çalıştırma
        if (interaction.isCommand()) {
            if (!interaction.isCommand()) return;
            handleCommand(interaction);

            if (interaction.isChatInputCommand()) {
                const command = client.commands.get(interaction.commandName);
                if (!command) return;
                try {
                    await command.execute(interaction, client);
                } catch (error) {
                    console.log(error);
                    interaction
                        .reply({ content: 'Something went wrong while executing this interaction.', flags: 64 })
                        .catch(() => {});
                }
                return;
            }
        }

        // mazeret ile ilgili bloklar kaldırıldı.

        // geri kalanlar (mevcut) - değişmeden
        if (interaction.isButton()) {
            // Mazeret Modal Butonu
            if (interaction.customId === 'mazeretModali') {
                const mazeretModal = new ModalBuilder()
                    .setCustomId('mazeretModali')
                    .setTitle('Mazeret Bildirimi Formu');

                const sebep = new TextInputBuilder()
                    .setCustomId('mazeretSebep')
                    .setLabel(squid.mazeret.sebep)
                    .setPlaceholder(squid.mazeret.sebep_place)
                    .setMinLength(5)
                    .setStyle(TextInputStyle.Short);

                const tarih = new TextInputBuilder()
                    .setCustomId('mazeretTarih')
                    .setLabel(squid.mazeret.tarihi)
                    .setPlaceholder(squid.mazeret.tarihi_place)
                    .setMinLength(8)
                    .setStyle(TextInputStyle.Short);

                const sure = new TextInputBuilder()
                    .setCustomId('mazeretSure')
                    .setLabel(squid.mazeret.suresi)
                    .setPlaceholder(squid.mazeret.suresi_place)
                    .setMinLength(1)
                    .setStyle(TextInputStyle.Short);

                const neden = new TextInputBuilder()
                    .setCustomId('mazeretNeden')
                    .setLabel(squid.mazeret.sorusu)
                    .setPlaceholder(squid.mazeret.sorusuPlace)
                    .setMinLength(10)
                    .setStyle(TextInputStyle.Paragraph);

                const aciklama = new TextInputBuilder()
                    .setCustomId('mazeretAciklama')
                    .setLabel(squid.mazeret.aciklama)
                    .setPlaceholder(squid.mazeret.aciklama_place)
                    .setMinLength(1)
                    .setRequired(false)
                    .setStyle(TextInputStyle.Paragraph);

                const row1 = new ActionRowBuilder().addComponents(sebep);
                const row2 = new ActionRowBuilder().addComponents(tarih);
                const row3 = new ActionRowBuilder().addComponents(sure);
                const row4 = new ActionRowBuilder().addComponents(neden);
                const row5 = new ActionRowBuilder().addComponents(aciklama);

                mazeretModal.addComponents(row1, row2, row3, row4, row5);
                await interaction.showModal(mazeretModal);
                return;
            }

            // Mazeret Onaylama/Reddetme Butonları
            if (interaction.customId.startsWith('mazeretOnayla-') || interaction.customId.startsWith('mazeretRed-')) {
                const isOnayla = interaction.customId.startsWith('mazeretOnayla-');
                // Doğru ID çıkarma: mazeretOnayla-MAZ-... → MAZ-...
                const prefix = isOnayla ? 'mazeretOnayla-' : 'mazeretRed-';
                const excuseId = interaction.customId.substring(prefix.length);

                const database = readDatabase();
                const excuse = database.mazeretler.find(m => m.id === excuseId);

                if (!excuse) {
                    return interaction.reply({
                        content: '❌ Mazeret kaydı bulunamadı!',
                        flags: 64
                    });
                }

                // Status güncelle
                excuse.status = isOnayla ? 'onaylanan' : 'reddedilen';
                excuse.reviewedBy = interaction.member.id;
                excuse.reviewedAt = new Date().toISOString();

                writeDatabase(database);

                // Sonuç embed'i
                const sonucEmbedi = new EmbedBuilder()
                    .setTitle(isOnayla ? '✅ Mazeret Onaylandı' : '❌ Mazeret Reddedildi')
                    .setColor(isOnayla ? '#51cf66' : '#ff6b6b')
                    .setThumbnail(interaction.guild.members.cache.get(excuse.userId)?.user.avatarURL({ dynamic: true }))
                    .addFields([
                        { name: '📌 Sebep', value: excuse.reason },
                        { name: '📅 Tarih', value: excuse.date },
                        { name: '⏱️ Süre', value: `${excuse.duration} saat` },
                        { name: '👤 Yetkilendiren', value: `<@${interaction.member.id}>`, inline: true },
                        { name: '🕐 İşlem Zamanı', value: new Date().toLocaleString('tr-TR'), inline: true }
                    ])
                    .setTimestamp()
                    .setFooter({ text: 'made by squiddevofficial' });

                // Onay Sonucu Kanalına Gönder
                const onaySonucuKanali = await interaction.guild.channels.fetch(squid.mazeret.onaySonucuKanali).catch(() => null);
                if (onaySonucuKanali && onaySonucuKanali.type === ChannelType.GuildText) {
                    await onaySonucuKanali.send({
                        content: `<@${excuse.userId}>, mazeret bildirimine ilişkin karar verildi.`,
                        embeds: [sonucEmbedi]
                    });
                }

                // Mesajı güncelle (butonları kaldır)
                await interaction.update({
                    components: []
                });

                await interaction.followUp({
                    content: `${isOnayla ? '✅' : '❌'} Mazeret ${isOnayla ? 'onaylandı' : 'reddedildi'}.`,
                    flags: 64
                });
                return;
            }

            const Button = client.buttons.get(interaction.customId);
            if (!Button) return;
            try {
                await Button.execute(interaction, client);
            } catch (error) {
                console.log(error);
                interaction
                    .reply({ content: 'Something went wrong while executing this interaction.', flags: 64 })
                    .catch(() => {});
            }
        } else if (interaction.isStringSelectMenu()) {
            const { selectMenus } = client;
            const menu = selectMenus.get(interaction.customId);
            if (!menu) return;
            try {
                await menu.execute(interaction, client);
            } catch (error) {
                console.log(error);
                interaction
                    .reply({ content: 'Something went wrong while executing this interaction.', flags: 64 })
                    .catch(() => {});
            }
        } else if (interaction.type == InteractionType.ModalSubmit) {
            // Mazeret Modal Submit
            if (interaction.customId === 'mazeretModali') {
                const sebep = interaction.fields.getTextInputValue('mazeretSebep');
                const tarih = interaction.fields.getTextInputValue('mazeretTarih');
                const sure = interaction.fields.getTextInputValue('mazeretSure');
                const neden = interaction.fields.getTextInputValue('mazeretNeden');
                const aciklama = interaction.fields.getTextInputValue('mazeretAciklama');

                // Database'e kaydet
                const database = readDatabase();
                const excuseId = generateExcuseId();

                const newExcuse = {
                    id: excuseId,
                    userId: interaction.member.id,
                    userName: interaction.member.user.username,
                    userTag: interaction.member.user.tag,
                    reason: sebep,
                    date: tarih,
                    duration: sure,
                    explanation: neden,
                    additionalNotes: aciklama,
                    status: 'beklemede',
                    timestamp: new Date().toISOString(),
                    reviewedBy: null,
                    reviewReason: null,
                    reviewedAt: null
                };

                database.mazeretler.push(newExcuse);
                writeDatabase(database);

                // Yetkili kanalına gönder
                const yetkiliKanali = await interaction.guild.channels.fetch(squid.mazeret.yetkiliKanali).catch(() => null);
                if (yetkiliKanali && yetkiliKanali.type === ChannelType.GuildText) {
                    const mazeretEmbedi = new EmbedBuilder()
                        .setTitle('📋 Yeni Mazeret Bildirimi')
                        .setColor('#ff6b6b')
                        .setDescription(`**Mazeret ID:** ${excuseId}`)
                        .setThumbnail(interaction.member.user.avatarURL({ dynamic: true }))
                        .addFields([
                            { name: '👤 Kullanıcı', value: `<@${interaction.member.id}> (${interaction.member.user.tag})`, inline: true },
                            { name: '📌 Sebep', value: sebep, inline: true },
                            { name: '📅 Tarih', value: tarih, inline: true },
                            { name: '⏱️ Süre (Saat)', value: sure, inline: true },
                            { name: '📝 Açıklama', value: neden },
                            { name: '💬 Ek Notlar', value: aciklama || 'Yok', inline: false },
                        ])
                        .setTimestamp()
                        .setFooter({ text: 'made by squiddevofficial' });

                    const onayRedButton = new ActionRowBuilder().addComponents(
                        new ButtonBuilder()
                            .setCustomId(`mazeretOnayla-${excuseId}`)
                            .setLabel('Onayla')
                            .setStyle(ButtonStyle.Success),
                        new ButtonBuilder()
                            .setCustomId(`mazeretRed-${excuseId}`)
                            .setLabel('Reddet')
                            .setStyle(ButtonStyle.Danger)
                    );

                    await yetkiliKanali.send({
                        content: `<@&${squid.rol.yonetici}>, yeni bir mazeret bildirimi!`,
                        embeds: [mazeretEmbedi],
                        components: [onayRedButton]
                    });
                }

                await interaction.reply({
                    content: `✅ Mazeret bildiriminiz başarıyla gönderildi!\n**Mazeret ID:** ${excuseId}`,
                    flags: 64
                });
                return;
            }

            const { modals } = client;
            const modal = modals.get(interaction.customId);
            if (!modal) return;
            try {
                await modal.execute(interaction, client);
            } catch (error) {
                console.log(error);
                interaction
                    .reply({ content: 'Something went wrong while executing this interaction.', flags: 64 })
                    .catch(() => {});
            }
        } else if (interaction.isContextMenuCommand()) {
            const { commands } = client;
            const { commandName } = interaction;
            const contextCommand = commands.get(commandName);
            if (!contextCommand) return;
            try {
                await contextCommand.execute(interaction, client);
            } catch (error) {
                console.log(error);
                interaction
                    .reply({ content: 'Something went wrong while executing this interaction.', flags: 64 })
                    .catch(() => {});
            }
        }
    },
};


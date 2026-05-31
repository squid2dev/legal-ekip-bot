const { Events, PermissionsBitField, ButtonBuilder, ButtonStyle, ActionRowBuilder } = require('discord.js');
const squid = require('../../squid.json');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction) {
        if (interaction.isStringSelectMenu() && interaction.customId === 'ticket-actions') {
            const selectedValue = interaction.values[0];

            switch (selectedValue) {
                case 'kaydetkapat':
                    await interaction.reply({ content: `<@${interaction.user.id}> Ticket kapanıyor...` });
                    
                    await interaction.channel.permissionOverwrites.set([
                        {
                            id: interaction.guild.roles.everyone.id,
                            deny: [PermissionsBitField.Flags.ViewChannel],
                        },
                        {
                            id: interaction.user.id,
                            deny: [PermissionsBitField.Flags.ViewChannel],
                        },
                        {
                            id: squid.ticket.yetkili.ticket,
                            allow: [PermissionsBitField.Flags.ViewChannel],
                        },
                    ]);

                    const squidinbutonu = new ButtonBuilder()
                        .setCustomId('ticketisil')
                        .setLabel('Ticketi Sil')
                        .setEmoji('❌')
                        .setStyle(ButtonStyle.Danger);

                    const squidaction = new ActionRowBuilder()
                        .addComponents(squidinbutonu);

                    await interaction.channel.send({
                        content: `<@${interaction.user.id}> Ticket silinsin mi?`,
                        components: [squidaction]
                    });

                    break;

                case 'bencozdum':
                    await interaction.reply({ content: `<@${interaction.user.id}> Ticket kapanıyor...` });
                    
                    await interaction.channel.permissionOverwrites.set([
                        {
                            id: interaction.guild.roles.everyone.id,
                            deny: [PermissionsBitField.Flags.ViewChannel],
                        },
                        {
                            id: interaction.user.id,
                            deny: [PermissionsBitField.Flags.ViewChannel],
                        },
                        {
                            id: squid.ticket.yetkili.ticket,
                            allow: [PermissionsBitField.Flags.ViewChannel],
                        },
                    ]);

                    const squidinbutonuu = new ButtonBuilder()
                        .setCustomId('ticketisil')
                        .setLabel('Ticketi Sil')
                        .setEmoji('❌')
                        .setStyle(ButtonStyle.Danger);

                    const squidactionv2 = new ActionRowBuilder()
                        .addComponents(squidinbutonuu);

                    await interaction.channel.send({
                        content: `<@${interaction.user.id}> Ticket silinsin mi?`,
                        components: [squidactionv2]
                    });
                    break;

                default:
                    await interaction.reply({ content: 'Geçersiz seçenek!', flags: 64 });
                    break;
            }
        }
    }
};

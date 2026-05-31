const { Events, ActionRowBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, InteractionType, EmbedBuilder, ButtonStyle, ButtonBuilder, ChannelType } = require('discord.js');
const squid = require('../../squid.json');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction) {
        if (interaction.isButton() && interaction.customId === 'squidinmodali') {
            const squidinyetkilimodali = new ModalBuilder()
                .setCustomId('squidinmodali')
                .setTitle(interaction.guild.name);

            const squidinsordugusorular1 = new TextInputBuilder()
                .setCustomId('squidinsordugusorular1')
                .setLabel(squid.basvuru.birincisoru)
                .setPlaceholder(squid.basvuru.birincisoruplace)
                .setMinLength(10)
                .setStyle(TextInputStyle.Short);

            const squidinsordugusorular2 = new TextInputBuilder()
                .setCustomId('squidinsordugusorular2')
                .setLabel(squid.basvuru.ikincisoru)
                .setPlaceholder(squid.basvuru.ikincisorusoruplace)
                .setStyle(TextInputStyle.Short);

            const squidinsordugusorular3 = new TextInputBuilder()
                .setCustomId('squidinsordugusorular3')
                .setLabel(squid.basvuru.ucuncusoru)
                .setPlaceholder(squid.basvuru.ucuncusoruplace)
                .setMinLength(5)
                .setRequired(false)
                .setStyle(TextInputStyle.Short);

            const squidinsordugusorular4 = new TextInputBuilder()
                .setCustomId('squidinsordugusorular4')
                .setLabel(squid.basvuru.dorduncusoru)
                .setPlaceholder(squid.basvuru.dorduncusoruplace)
                .setMinLength(35)
                .setStyle(TextInputStyle.Paragraph);
                
            const squidinsordugusorular5 = new TextInputBuilder()
                .setCustomId('squidinsordugusorular5')
                .setLabel(squid.basvuru.besincisoru)
                .setPlaceholder(squid.basvuru.besincisoruplace)
                .setMinLength(35)
                .setStyle(TextInputStyle.Paragraph);

            const birincisoru = new ActionRowBuilder().addComponents(squidinsordugusorular1);
            const ikincisoru = new ActionRowBuilder().addComponents(squidinsordugusorular2);
            const ucuncusoru = new ActionRowBuilder().addComponents(squidinsordugusorular3);
            const dorduncusoru = new ActionRowBuilder().addComponents(squidinsordugusorular4);
            const besincisoru = new ActionRowBuilder().addComponents(squidinsordugusorular5);

            squidinyetkilimodali.addComponents(birincisoru, ikincisoru, ucuncusoru, dorduncusoru, besincisoru);
            await interaction.showModal(squidinyetkilimodali);

        } else if (interaction.type === InteractionType.ModalSubmit && interaction.customId === 'squidinmodali') {
            const squidinsordugusorular1 = interaction.fields.getTextInputValue('squidinsordugusorular1');
            const squidinsordugusorular2 = interaction.fields.getTextInputValue('squidinsordugusorular2');
            const squidinsordugusorular3 = interaction.fields.getTextInputValue('squidinsordugusorular3');
            const squidinsordugusorular4 = interaction.fields.getTextInputValue('squidinsordugusorular4');
            const squidinsordugusorular5 = interaction.fields.getTextInputValue('squidinsordugusorular5');
            
            const squidinyetkililogodasi = interaction.guild.channels.cache.find(channel => channel.name === 'squid_log');
            if (!squidinyetkililogodasi || squidinyetkililogodasi.type !== ChannelType.GuildText) {
                console.error('Kanal bulunamadı veya geçersiz kanal tipi.');
                return;
            }

            const squidinyetkiliembedi = new EmbedBuilder()
                .setTitle('Başvuru Geldi!')
                .setDescription(`${squid.basvuru.birincisoru} \n > ${squidinsordugusorular1}  \n\n ${squid.basvuru.ikincisoru} \n > ${squidinsordugusorular2} \n\n ${squid.basvuru.ucuncusoru} \n > ${squidinsordugusorular3} \n\n ${squid.basvuru.dorduncusoru} \n > ${squidinsordugusorular4} \n\n ${squid.basvuru.besincisoru} \n > ${squidinsordugusorular5}`)
                .setImage(squid.mesai.ekip.photograph);

            const squidinyetkilikabulactionu = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setCustomId('squidinyetkilikabulbuttonu')
                    .setLabel('Kabul Et')
                    .setStyle(ButtonStyle.Success),
                new ButtonBuilder()
                    .setCustomId('squidinikincikabulu')
                    .setLabel('İkinci Buton')
                    .setStyle(ButtonStyle.Success),
                new ButtonBuilder()
                    .setCustomId('squidinyetkiliredbutonu')
                    .setLabel('Reddet')
                    .setStyle(ButtonStyle.Danger)
            );

            await squidinyetkililogodasi.send({
                content: `<@&${squid.rol.yonetici}>, <@${interaction.member.id}> başvuru attı!`,
                embeds: [squidinyetkiliembedi],
                components: [squidinyetkilikabulactionu]
            });

            const collector = squidinyetkililogodasi.createMessageComponentCollector();
            const squidinyetkikbasvurusuatanmali = interaction.member;
            const squidinyetkiliolayloglari = interaction.guild.channels.cache.find(channel => channel.name === 'squid_log');

            collector.on('collect', async (buttonInteraction) => {
                if (buttonInteraction.customId === 'squidinyetkilikabulbuttonu') {
                    await buttonInteraction.update({ content: `Ekip Başvurusu <@${buttonInteraction.user.id}> - (${buttonInteraction.user.id}) tarafından kabul edildi. Yetkiler veriliyor...`, components: [] });
                    squidinyetkikbasvurusuatanmali.roles.add(squid.rol.kayıtlı);
                    await squidinyetkiliolayloglari.send({ content: `<@${squidinyetkikbasvurusuatanmali.id}> tarafından gönderilen ekip başvurusu, <@${buttonInteraction.user.id}> tarafından kabul edildi.` });
                } else if (buttonInteraction.customId === 'squidinyetkiliredbutonu') {
                    await buttonInteraction.update({ content: `Ekip Başvurusu <@${buttonInteraction.user.id}> - (${buttonInteraction.user.id}) tarafından reddedildi.`, components: [] });
                    await squidinyetkiliolayloglari.send({ content: `<@${squidinyetkikbasvurusuatanmali.id}> tarafından gönderilen ekip başvurusu, <@${buttonInteraction.user.id}> tarafından reddedildi.` });
                } else if (buttonInteraction.customId === 'squidinikincikabulu') {
                    squidinyetkikbasvurusuatanmali.roles.add(squid.rol.ekip);
                    await buttonInteraction.update({ content: `<@${squidinyetkikbasvurusuatanmali.id}> tarafından gönderilen ekip başvurusu, <@${buttonInteraction.user.id}> tarafından kabul edildi.`, components: [] });
                    await squidinyetkiliolayloglari.send({ content: `<@${squidinyetkikbasvurusuatanmali.id}> tarafından gönderilen ekip başvurusu, <@${buttonInteraction.user.id}> tarafından kabul edildi.` });
                }
            });

            collector.on('end', collected => {
                if (collected.size === 0) {
                    squidinyetkililogodasi.send({ content: 'Başvuru zaman aşımına uğradı.', components: [] });
                }
            });

            await interaction.reply({ content: 'Başvurunuz başarıyla gönderildi.', flags: 64 });
        }
    }
};

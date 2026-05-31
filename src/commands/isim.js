const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('isim')
        .setDescription('Belirttiğiniz kullanıcının ismini değiştirir.')
        .addUserOption(option => 
            option.setName('kullanici')
            .setDescription('İsmi değiştirilecek kullanıcıyı seçin')
            .setRequired(true))
        .addStringOption(option =>
            option.setName('isim')
            .setDescription('Kişinin ismi ne olacak?')
            .setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
    async execute(interaction) {
        const squidinkullanicisi = interaction.options.getMember('kullanici');
        const squidinismi = interaction.options.getString('isim');

        if (!squidinkullanicisi || !squidinismi) {
            return await interaction.reply({ content: `Bir kullanıcı ve isim seçmelisiniz.`, flags: 64});
        }
        try {
            await squidinkullanicisi.setNickname(squidinismi)
            await interaction.reply({ content: `${squidinkullanicisi.user.tag} isimli kullanıcının ismi ${squidinismi} olarak değiştirildi.`, flags: 64 });
            const squidinlogu = interaction.client.channels.cache.find(channel => channel.name === 'nick_log');
            const squidinisimdeistirmeembedi = new EmbedBuilder()
                .setColor('#000000')
                .setTitle(`İsim Değiştirildi!`)
                .setDescription(`Yetkili: \n > <@${interaction.user.id}> - (${interaction.user.id})\n Kişi: \n > <@${squidinkullanicisi.user.id}> - (${squidinkullanicisi.user.id})\n Olay: \n > kullanıcısının ismini **${squidinismi}** olarak değiştirdi.`);
            await squidinlogu.send({ content: `İsim değiştirildi!`, embeds: [squidinisimdeistirmeembedi]});
        }
        catch (error) {
            console.error('İsim değiştirme işlemi sırasında bir hata oluştu:', error);
            await interaction.followUp({ content: `İsim değiştirme işlemi sırasında bir hata oluştu.`, flags: 64});
        }
    },
};
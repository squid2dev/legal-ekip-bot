const { SlashCommandBuilder, EmbedBuilder, StringSelectMenuBuilder, PermissionFlagsBits, ActionRowBuilder } = require('discord.js');
const squid = require('../../squid.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mesai-mesaj-yetkili')
        .setDescription('Kişilerin mesailerini kontrol etmeniz için menü.')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

    async execute(interaction) {


        const squidytembed = new EmbedBuilder()
            .setTitle('Mesai Yönetim Menüsü')
            .setColor('ff0400')
            .setAuthor({ name: interaction.guild.name, iconURL: interaction.guild.iconURL({ dynamic: true })})
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .setImage(squid.mesai.ekip.photograph)
            .setDescription(squid.mesai.yetkilimenuayarlari.mesaj)
            .setFooter({ text: 'made by squiddevofficial' });

        const squidytinmenusu = new ActionRowBuilder()
            .addComponents(
                new StringSelectMenuBuilder()
                    .setCustomId('mesai-yetkili')
                    .setPlaceholder(squid.mesai.yetkilimenuayarlari.menuplaceholder)
                    .addOptions([
                        {
                            label: squid.mesai.yetkilimenuayarlari.birseceneklabel,
                            emoji: squid.mesai.yetkilimenuayarlari.birsecenekemoji,
                            description: squid.mesai.yetkilimenuayarlari.birsecenekaciklama,
                            value: 'forcemesaigir',
                        },
                        {
                            label: squid.mesai.yetkilimenuayarlari.ikiseceneklabel,
                            emoji: squid.mesai.yetkilimenuayarlari.ikisecenekemoji,
                            description: squid.mesai.yetkilimenuayarlari.ikisecenekaciklama,
                            value: 'forcemesaicheck',
                        },
                        {
                            label: squid.mesai.yetkilimenuayarlari.ucseceneklabel,
                            emoji: squid.mesai.yetkilimenuayarlari.ucsecenekemoji,
                            description: squid.mesai.yetkilimenuayarlari.ucsecenekaciklama,
                            value: 'forcemesaicik',
                        },
                        {
                            label: squid.mesai.yetkilimenuayarlari.dortseceneklabel,
                            emoji: squid.mesai.yetkilimenuayarlari.dortsecenekemoji,
                            description: squid.mesai.yetkilimenuayarlari.dortsecenekaciklama,
                            value: 'forcemesaidekiler',
                        },
                        {
                            label: squid.mesai.yetkilimenuayarlari.besseceneklabel,
                            emoji: squid.mesai.yetkilimenuayarlari.bessecenekemoji,
                            description: squid.mesai.yetkilimenuayarlari.bessecenekaciklama,
                            value: 'forcemesailer',
                        },
                        {
                            label: 'Seçenek Sıfırla',
                            description: 'Menüdeki seçeneğinizi sıfırlarsınız.',
                            emoji: '⏹️',
                            value: 'sifirla',
                        },
                    ])
            );
        await interaction.reply({ content: 'Mesai menüsü gönderiliyor...', flags: 64 });

        await interaction.channel.send({
            content: `||@everyone|| & ||@here||`,
            embeds: [squidytembed],
            components: [squidytinmenusu]
        });

        await interaction.editReply({ content: 'Mesai menüsü gönderildi.' });
    }
};

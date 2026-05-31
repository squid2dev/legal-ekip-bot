const { SlashCommandBuilder, EmbedBuilder, StringSelectMenuBuilder, PermissionFlagsBits, ActionRowBuilder } = require('discord.js');
const squid = require('../../squid.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mesai-mesaj')
        .setDescription('Kullanıcıların mesai girmesi için mesai menüsü gönderir.')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

    async execute(interaction) {



        const squidembed = new EmbedBuilder()
            .setTitle('Mesai Menüsü')
            .setColor('ff0400')
            .setAuthor({ name: interaction.guild.name, iconURL: interaction.guild.iconURL({ dynamic: true })})
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .setImage(squid.mesai.ekip.photograph)
            .setDescription(squid.mesai.menuayarlari.mesaj)
            .setFooter({ text: 'made by squiddevofficial' });

        const squidinmenusu = new ActionRowBuilder()
            .addComponents(
                new StringSelectMenuBuilder()
                    .setCustomId('mesai-olustur')
                    .setPlaceholder(squid.mesai.menuayarlari.menuplaceholder)
                    .addOptions([
                        {
                            label: squid.mesai.menuayarlari.birseceneklabel,
                            emoji: squid.mesai.menuayarlari.birsecenekemoji,
                            description: squid.mesai.menuayarlari.birsecenekaciklama,
                            value: 'mesaigir',

                        },
                        {
                            label: squid.mesai.menuayarlari.ikiseceneklabel,
                            emoji: squid.mesai.menuayarlari.ikisecenekemoji,
                            description: squid.mesai.menuayarlari.ikisecenekaciklama,
                            value: 'mesaicheck',
                        },
                        {
                            label: squid.mesai.menuayarlari.ucseceneklabel,
                            emoji: squid.mesai.menuayarlari.ucsecenekemoji,
                            description: squid.mesai.menuayarlari.ucsecenekaciklama,
                            value: 'mesaicik',
                        },
                        {
                            label: squid.mesai.menuayarlari.dortseceneklabel,
                            emoji: squid.mesai.menuayarlari.dortsecenekemoji,
                            description: squid.mesai.menuayarlari.dortsecenekaciklama,
                            value: 'mesailerim',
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
            embeds: [squidembed],
            components: [squidinmenusu]
        });

        await interaction.editReply({ content: 'Mesai menüsü gönderildi.' });
    }
};

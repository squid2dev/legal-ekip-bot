const {
    SlashCommandBuilder,
    EmbedBuilder,
    StringSelectMenuBuilder,
    PermissionFlagsBits,
    ActionRowBuilder,
} = require("discord.js");
const squid = require("../../squid.json");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ticket-olustur")
        .setDescription(
            "Kullanıcıların ticket oluşturması için ticket menüsü gönderir."
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

    async execute(interaction) {
        const squidembed = new EmbedBuilder()
            .setTitle("Ticket Oluştur")
            .setColor("ff0400")
            .setAuthor({
                name: interaction.guild.name,
                iconURL: interaction.guild.iconURL({ dynamic: true }),
            })
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .setDescription(squid.ticket.menuayarlari.mesaj)
            .setFooter({ text: 'made by squiddevofficial' });

        const squidinmenusu = new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
                .setCustomId("ticket-olustur")
                .setPlaceholder(squid.ticket.menuayarlari.menuplaceholder)
                .addOptions([
                    {
                        label: squid.ticket.menuayarlari.birseceneklabel,
                        emoji: squid.ticket.menuayarlari.birsecenekemoji,
                        description:
                            squid.ticket.menuayarlari.birsecenekaciklama,
                        value: "destekbug",
                    },
                    {
                        label: squid.ticket.menuayarlari.ucseceneklabel,
                        emoji: squid.ticket.menuayarlari.ucsecenekemoji,
                        description:
                            squid.ticket.menuayarlari.ucsecenekaciklama,
                        value: "baskaproblems",
                    },
                    {
                        label: "Seçenek Sıfırla",
                        description: "Menüdeki seçeneğinizi sıfırlarsınız.",
                        emoji: "⏹️",
                        value: "sifirla",
                    },
                ])
        );
        await interaction.reply({
            content: "Ticket oluşturma menüsü gönderiliyor...",
            flags: 64,
        });

        await interaction.channel.send({
            content: `||@everyone|| & ||@here||`,
            embeds: [squidembed],
            components: [squidinmenusu],
        });

        await interaction.editReply({
            content: "Ticket oluşturma menüsü gönderildi.",
        });
    },
};

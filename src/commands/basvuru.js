const { EmbedBuilder, ButtonBuilder, SlashCommandBuilder, PermissionFlagsBits, ActionRowBuilder, ButtonStyle } = require('discord.js');
const squid = require('../../squid.json');

module.exports = {
    data: new SlashCommandBuilder()
    .setName('basvuru')
    .setDescription('Başvuru mesajı gönderirsiniz.')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),


    async execute(interaction) {

        const squidinembedi = new EmbedBuilder()
        .setTitle(`Merhaba ${interaction.guild.name} halkı!`)
        .setColor(`#b2ff88`)
        .setAuthor({
            name: interaction.guild.name,
            iconURL: interaction.guild.iconURL({ dynamic: true }),
        })
        .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
        .setDescription(`Merhaba, ${interaction.guild.name} personel alımlarımız aktif! \n Kafana takılan bir yer olursa sormaktan çekinme. \n başvuru yapmak için altta bulunan butonu kullanabilirsin! \n\n\n __Başvuru yaptığınız için yetkilileri darlamayınız lütfen.__ `)
        .setImage(squid.mesai.ekip.photograph)
        .setFooter({ text: 'made by squiddevofficial' });

        const squidinbasvurbutonu = new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
            .setCustomId(`squidinmodali`)
            .setEmoji(squid.mesai.menuayarlari.birsecenekemoji)
            .setLabel(`Başvuru yapmak için tıkla!`)
            .setStyle(ButtonStyle.Success)

        )

        interaction.channel.send({ content: `||@everyone|| & ||@here||`, embeds: [squidinembedi], components: [squidinbasvurbutonu]})

        interaction.reply({content: `Mesajınız başarıyla gönderildi.`, flags: 64})
    }
}

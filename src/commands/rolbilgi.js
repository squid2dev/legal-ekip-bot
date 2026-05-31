const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const squid = require('../../squid.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rolbilgi')
        .setDescription('Belirtilen rol hakkında bilgi alın.')
        .addRoleOption(option => 
            option.setName('rol')
            .setDescription('Bilgisi Alınıcak Rolü Seçin.')
            .setRequired(true)),
    async execute(interaction) {
        const squidinyetkilirolleri = interaction.member.roles.cache.some(r => squid.rol.yonetici.includes(r.id));
        if (!squidinyetkilirolleri) {
            return await interaction.reply({ content: `Bu komutu kullanmak için ${squid.rol.yonetici} rollerinden birine sahip olmanız gerekiyor.`, flags: 64});
        }
        const squidinrolü = interaction.options.getRole('rol');
        if (!squidinrolü) {
            return await interaction.reply({ content: `Bir rol seçmelisiniz.`, flags: 64});
        }

        const squidinrolündekiler = squidinrolü.members.map(member => {
            return `**${member.nickname} - ${member.user.tag}** - <@${member.id}>`;
        }).join('\n');

        const squidinrolbilgiembedi = new EmbedBuilder()
            .setColor(squidinrolü.hexColor)
            .setTitle(`Rol Bilgisi: ${squidinrolü.name}`)
            .setDescription(`Rol ID'si: ${squidinrolü.id}\nRol Rengi: ${squidinrolü.hexColor}\n Roldeki Kişi Sayısı: ${squidinrolü.members.size}\n\n${squidinrolündekiler}`)
            .setFooter({ text: 'squiddevofficial tarafından geliştirildi.' });

        await interaction.reply({ embeds: [squidinrolbilgiembedi] });
    },
};

const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, ChannelType } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('dmmesaj')
    .setDescription('Seçilen role DM gönderir')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addRoleOption(opt => opt.setName('rol').setDescription('DM atılacak rol').setRequired(true))
    .addStringOption(opt => opt.setName('mesaj').setDescription('Gönderilecek mesaj').setRequired(true)),

  async execute(interaction) {
    const role = interaction.options.getRole('rol', true);
    const mesaj = interaction.options.getString('mesaj', true);

    if (!interaction.guild || !role) {
      return interaction.reply({ content: 'Rol bulunamadı.', flags: 64 });
    }

    const members = role.members;
    let ok = 0;
    let fail = 0;

    await interaction.reply({ content: `DM gönderiliyor... (${members.size} kişi)`, flags: 64 });

    for (const member of members.values()) {
      await member.send(mesaj).then(() => ok++).catch(() => fail++);
    }

    const embed = new EmbedBuilder()
      .setTitle('✅ DM Sonucu')
      .setColor(fail > 0 ? '#ffcc00' : '#2ecc71')
      .setDescription(`Gönderilen: **${ok}**\nBaşarısız: **${fail}**`)
      .setTimestamp();

    await interaction.editReply({ embeds: [embed], content: null }).catch(() => {});
  },
};


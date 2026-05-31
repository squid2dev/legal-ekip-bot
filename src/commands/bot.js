const { SlashCommandBuilder, ChannelType, PermissionFlagsBits, ActionRowBuilder, StringSelectMenuBuilder } = require('discord.js');
const squid = require('../../squid.json');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('bot')
    .setDescription('Bot ile alakalı işlemler')
    .addStringOption(option =>
      option.setName('log_kurulum')
        .setDescription('Botun loglarını atması için log odalarını kurar.')
        .setRequired(false))
    .addStringOption(option =>
      option.setName('log_temizle')
        .setDescription('Temizlemek istediğiniz log kategorisinin ismini belirtin.')
        .setRequired(false))
    .addStringOption(option =>
      option.setName('uyarirolleriinikur')
        .setDescription('Belirtilen burçlarda roller oluşturur.')
        .setRequired(false)),

  async execute(interaction) {
    if (interaction.user.id !== squid.reklam.squiddcid) {
      return interaction.reply({
        content: ":x: Bu komutu kullanmaya izniniz yok.",
        flags: 64,
      });
    }

    const logChannels = [
      'invite_log',
      'otorol_log',
      'squid_log',
      'nick_log',
      'strike_log'
    ];

    if (interaction.options.getString('log_kurulum')) {
      await interaction.deferReply({ content: `Log odaları kuruluyor...`, flags: 64 });
      try {
        const category = await interaction.guild.channels.create({
          name: 'squid',
          type: ChannelType.GuildCategory,
          permissionOverwrites: [{
            id: interaction.guild.roles.everyone.id,
            deny: [
              PermissionFlagsBits.Connect,
              PermissionFlagsBits.ViewChannel,
              PermissionFlagsBits.MuteMembers,
              PermissionFlagsBits.DeafenMembers,
              PermissionFlagsBits.Stream,
              PermissionFlagsBits.Speak,
            ]
          }]
        });

        for (const channelName of logChannels) {
          await interaction.guild.channels.create({
            name: channelName,
            type: ChannelType.GuildText,
            parent: category.id,
          });
        }

        return interaction.followUp({ content: 'Log odaları başarıyla oluşturuldu.', flags: 64 });
      } catch (error) {
        console.error('Log odaları oluşturulurken bir hata oluştu:', error);
        return interaction.followUp({ content: 'Log odaları oluşturulurken bir hata oluştu.', flags: 64 });
      }
    }

    if (interaction.options.getString('log_temizle')) {
      const categoryName = interaction.options.getString('log_temizle');

      try {
        const category = interaction.guild.channels.cache.find(channel => channel.name === categoryName && channel.type === ChannelType.GuildCategory);
        if (category) {
          const childrenChannels = category.children.cache.filter(channel => logChannels.includes(channel.name));
          for (const channel of childrenChannels.values()) {
            await channel.delete();
          }
          await category.delete();
          return interaction.followUp({ content: 'Log odaları başarıyla temizlendi.', flags: 64 });
        } else {
          return interaction.followUp({ content: 'Belirtilen kategori bulunamadı.', flags: 64 });
        }
      } catch (error) {
        console.error('Log odaları temizlenirken bir hata oluştu:', error);
        return interaction.followUp({ content: 'Log odaları temizlenirken bir hata oluştu.', flags: 64 });
      }
    }

if (interaction.options.getString('uyarirolleriinikur')) {
  const squidinuyarirolleri = [
    '1x',
    '2x',
    '3x',
    '4x',
    '5x',
    '1 gün wl',
    '2 gün wl',
    '3 gün wl',
    '5 gün wl',
    '7 gün wl'
  ];

  try {
    for (const burc of squidinuyarirolleri) {
      await interaction.guild.roles.create({
        name: burc,
      });
    }
    return interaction.channel.send({ content: 'Uyarı rolleri başarıyla oluşturuldu.', flags: 64 });
  } catch (error) {
    console.error('Uyarı rolleri oluşturulurken bir hata oluştu:', error);
    return interaction.channel.send({ content: 'Uyarı rolleri oluşturulurken bir hata oluştu.', flags: 64 });
  }
}



    return interaction.channel.send({ content: 'Bir seçenek belirtmediniz.', flags: 64 });
  },
};
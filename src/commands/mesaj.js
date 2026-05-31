const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, PermissionFlagsBits, ChannelType, ButtonBuilder, ButtonStyle } = require('discord.js');
const squid = require('../../squid.json');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mesaj')
    .setDescription('istediğiniz kanala bot tarafından mesaj atmanızı sağlar.')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
    .addChannelOption(option =>
      option
        .setName('channel')
        .setDescription('Başvuru embedi hangi odaya atılacak?')
        .setRequired(true)
        .addChannelTypes(ChannelType.GuildText)
    )
    .addStringOption(option =>
      option
        .setName('title')
        .setDescription('Embedin içindeki en üste yazılacak olan mesaj.')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('description')
        .setDescription('embedin içerisine yazılıcak olan mesaj')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('image')
        .setDescription('Embed içerisine atılacak olan fotoğraf (sadece link).')
        .setRequired(false)
    )
    .addStringOption(option =>
      option
        .setName('content')
        .setDescription('Embed Üstüne ne yazalım? (tercihen everyone yada here yada aktif rol etiketi.)')
        .setRequired(false)
    )
    .addStringOption(option =>
      option
        .setName('mesaimenusu')
        .setDescription('Tüm memurların kullanabileceği Mesai Menüsü')
        .setRequired(false)
    )
    .addStringOption(option =>
      option
        .setName('yetkilimesaimenusu')
        .setDescription('yetkilerin kontrol ettiği mesai menüsü.')
        .setRequired(false)
    )
    .addStringOption(option =>
      option
        .setName('illegalmenu')
        .setDescription('Tüm illegallerin farm kayıt edebileceği database menüsü.')
        .setRequired(false)
    )
    .addStringOption(option =>
      option
        .setName('illegalyetkilimenusu')
        .setDescription('Tüm ekibin database\'ini kontrol etmek için gerekli olan menü.')
        .setRequired(false)
    )
    .addStringOption(option =>
      option
      .setName('basvurubutonu')
      .setDescription('Ekip başvurusu için özel buton ekler.')
      .setRequired(false)
    )
    .addStringOption(option =>
      option
        .setName('color')
        .setDescription('Embed hangi renk olacak?')
        .setRequired(false)
    )
    .addStringOption(option =>
      option
        .setName('footer')
        .setDescription('Embedin altına yazılıcak olan mesaj.')
        .setRequired(false)
    ),

  async execute(interaction) {
    const { guild, options } = interaction;
    try {
      const channel = options.getChannel('channel');
      const title = options.getString('title');
      const description = options.getString('description');
      const image = options.getString('image');
      const color = options.getString('color') || '#FFFFFF';
      const mesaimenusu = options.getString('mesaimenusu');
      const embedfooter = options.getString('footer');
      const content = options.getString('content');
      const yetkilimesaimenusu = options.getString('yetkilimesaimenusu');
      const basvurubutonu = options.getString('basvurubutonu');
      const illegalmenu = options.getString('illegalmenu');
      const yetkiliillegalmenusu = options.getString('illegalyetkilimenusu');

      const embed = new EmbedBuilder()
        .setDescription(description)
        .setImage(image || null)
        .setTitle(title)
        .setColor(color)
        .setFooter({ text: 'squiddevofficial tarafından geliştirildi.' })
        .setTimestamp();
      const components = [];
      const rows = [];

      if (mesaimenusu) {
        const mesaiMenu = new StringSelectMenuBuilder()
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
          ]);

        const mesaiMenuRow = new ActionRowBuilder()
          .addComponents(mesaiMenu);

        components.push(mesaiMenuRow);
      }

      if (yetkilimesaimenusu) {
        const yetkiliMesaiMenu = new StringSelectMenuBuilder()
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
          ]);
        const yetkiliMesaiMenuRow = new ActionRowBuilder()
          .addComponents(yetkiliMesaiMenu);

        components.push(yetkiliMesaiMenuRow);
      }

      if (basvurubutonu) {
            
        const squidbutonu = new ButtonBuilder()
        .setCustomId('squidinmodali')
        .setEmoji(squid.mesai.menuayarlari.birsecenekemoji)
        .setLabel('Ekip Başvurusu!')
        .setStyle(ButtonStyle.Primary)

        const basvurubutonuu = new ActionRowBuilder()
        .addComponents(squidbutonu);

        components.push(basvurubutonuu);
      }



      await guild.channels.cache.get(channel.id).send({
        content: `${content}`|| null,
        embeds: [embed],
        components: components
      });

      await interaction.reply({
        content: 'Başvuru başarıyla oluşturuldu!',
        flags: 64
      });
    } catch (err) {
      console.error(err);
      await interaction.reply({
        content: 'Bir hata oluştu, lütfen daha sonra tekrar deneyin.',
        flags: 64
      });
    }
  },
};
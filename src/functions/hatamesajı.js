const { EmbedBuilder } = require('@discordjs/builders');
const squid = require('../../squid.json');

function catchError(client, commandName, errorMessage) {
    const log = client.channels.cache.get(squid.kanal.hatakanali);
    if (!log) {
        console.error('Hata kanalı bulunamadı');
        return;
    }

    const allahembed = new EmbedBuilder()
        .setTitle('Hata Bulundu!')
        .setDescription(`Dosya Adı: **${commandName}**\nHata Mesajı: \`\`\`${errorMessage}\`\`\``);

    log.send({ embeds: [allahembed] })
        .catch((err) => console.error('Hata mesajı gönderirken bir hata meydana geldi', err));
}

module.exports = { catchError };

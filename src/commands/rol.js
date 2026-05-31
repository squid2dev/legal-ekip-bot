const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const squid = require('../../squid.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rol')
        .setDescription('Rol verme ve alma işlemleri')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles)
        .addSubcommand(subcommand =>
            subcommand
                .setName('ver')
                .setDescription('Kullanıcıya rol ver')
                .addUserOption(option =>
                    option
                        .setName('kullanıcı')
                        .setDescription('Role verilecek kullanıcı')
                        .setRequired(true)
                )
                .addRoleOption(option =>
                    option
                        .setName('rol')
                        .setDescription('Verilecek rol')
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('al')
                .setDescription('Kullanıcıdan rol al')
                .addUserOption(option =>
                    option
                        .setName('kullanıcı')
                        .setDescription('Rolü alınacak kullanıcı')
                        .setRequired(true)
                )
                .addRoleOption(option =>
                    option
                        .setName('rol')
                        .setDescription('Alınacak rol')
                        .setRequired(true)
                )
        ),

    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();
        const user = interaction.options.getUser('kullanıcı');
        const role = interaction.options.getRole('rol');
        const member = await interaction.guild.members.fetch(user.id);

        const logChannel = interaction.client.channels.cache.get(squid.kanal.rollog);

        try {
            if (subcommand === 'ver') {
                // Give role
                if (member.roles.cache.has(role.id)) {
                    return await interaction.reply({
                        content: `❌ ${member} zaten \`${role.name}\` rolüne sahip!`,
                        flags: 64
                    });
                }

                await member.roles.add(role);

                const embed = new EmbedBuilder()
                    .setTitle('✅ Rol Verildi')
                    .setColor('Green')
                    .addFields(
                        { name: 'Kullanıcı', value: `${member} (${member.user.tag})`, inline: true },
                        { name: 'Rol', value: `${role.name}`, inline: true },
                        { name: 'Yetkili', value: `${interaction.user.tag}`, inline: true },
                        { name: 'Zaman', value: `<t:${Math.floor(Date.now() / 1000)}:f>`, inline: false }
                    )
                    .setFooter({ text: `ID: ${member.id}` });

                await interaction.reply({
                    content: `✅ ${member} kişisine \`${role.name}\` rolü başarıyla verildi!`,
                    flags: 64
                });

                if (logChannel) {
                    await logChannel.send({ embeds: [embed] });
                }
            } else if (subcommand === 'al') {
                // Remove role
                if (!member.roles.cache.has(role.id)) {
                    return await interaction.reply({
                        content: `❌ ${member} zaten \`${role.name}\` rolüne sahip değil!`,
                        flags: 64
                    });
                }

                await member.roles.remove(role);

                const embed = new EmbedBuilder()
                    .setTitle('🗑️ Rol Alındı')
                    .setColor('Red')
                    .addFields(
                        { name: 'Kullanıcı', value: `${member} (${member.user.tag})`, inline: true },
                        { name: 'Rol', value: `${role.name}`, inline: true },
                        { name: 'Yetkili', value: `${interaction.user.tag}`, inline: true },
                        { name: 'Zaman', value: `<t:${Math.floor(Date.now() / 1000)}:f>`, inline: false }
                    )
                    .setFooter({ text: `ID: ${member.id}` });

                await interaction.reply({
                    content: `✅ ${member} kişisinden \`${role.name}\` rolü başarıyla alındı!`,
                    flags: 64
                });

                if (logChannel) {
                    await logChannel.send({ embeds: [embed] });
                }
            }
        } catch (error) {
            console.error(error);
            await interaction.reply({
                content: '❌ Rol işlemi sırasında bir hata oluştu!',
                flags: 64
            });
        }
    }
};

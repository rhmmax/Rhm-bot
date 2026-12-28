const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder().setName('help').setDescription('Show the bot command list.'),
  async execute(interaction) {
    const embed = new EmbedBuilder().setColor(0x5865F2).setTitle('RHM Bot — Help')
      .setDescription('Available commands:')
      .addFields(
        { name: '/ping', value: 'Check whether the bot is responding.' },
        { name: '/help', value: 'Show this help message.' }
      ).setFooter({ text: 'More features can be added later.' });
    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
};

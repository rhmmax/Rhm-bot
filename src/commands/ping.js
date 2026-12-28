module.exports = {
  data: {
    name: "ping",
    description: "Check the bot response time"
  },
  async execute(interaction) {
    const sent = await interaction.reply({
      content: "Pinging...",
      fetchReply: true
    });

    const latency = sent.createdTimestamp - interaction.createdTimestamp;
    await interaction.editReply(`Pong! 🏓 Latency: ${latency}ms`);
  }
};

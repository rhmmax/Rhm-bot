module.exports = {
  data: {
    name: "help",
    description: "Show the available bot commands"
  },
  async execute(interaction) {
    await interaction.reply({
      content: [
        "**RHM Bot — Commands**",
        "`/ping` — Check bot latency",
        "`/help` — Show this help message"
      ].join("\n"),
      ephemeral: true
    });
  }
};

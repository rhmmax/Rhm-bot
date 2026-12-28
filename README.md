# RHM Discord Bot

A starter project for a multi-purpose Discord bot built with **Node.js** and **discord.js v14**.

## Included commands

- `/ping` — checks the bot response latency.
- `/help` — displays the available commands.

## Requirements

- Node.js 18.17.0 or newer.
- A Discord application and bot created in the Discord Developer Portal.

## Setup

1. Copy `.env.example` to a file named `.env`.
2. Fill in `DISCORD_TOKEN`, `CLIENT_ID`, and `GUILD_ID` in `.env`.
3. Install dependencies: `npm install`.
4. Register slash commands: `npm run deploy`.
5. Start the bot: `npm start`.

## Important security notes

- Never share your bot token.
- Never commit or upload the `.env` file.
- The repository includes only `.env.example`, which contains placeholders.
- If a token is exposed, reset it immediately in the Discord Developer Portal.

This is a foundation. Moderation, tickets, welcome messages, and other features can be added in later steps.

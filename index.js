require('dotenv').config();
const { Client, GatewayIntentBits, ActivityType } = require('discord.js');
const Gamedig = require('gamedig');

// ---- CONFIG ----
const SERVER_IP = process.env.SERVER_IP || '188.255.171.147';
const QUERY_PORT = parseInt(process.env.QUERY_PORT || '27016', 10); // puerto de Steam query
const SERVER_NAME = process.env.SERVER_NAME || 'LaHoguera';
const UPDATE_INTERVAL_MINUTES = parseInt(process.env.UPDATE_INTERVAL_MINUTES || '10', 10);

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

async function updateStatus() {
  try {
    const state = await Gamedig.query({
      type: 'dayz',
      host: SERVER_IP,
      port: QUERY_PORT,
    });

    const playerCount = state.players.length;
    const maxPlayers = state.maxplayers;

    await client.user.setPresence({
      activities: [
        {
          name: `${playerCount}/${maxPlayers} online | ${SERVER_NAME}`,
          type: ActivityType.Watching,
        },
      ],
      status: 'online',
    });

    console.log(`[${new Date().toLocaleTimeString()}] Estado actualizado: ${playerCount}/${maxPlayers} jugadores`);
  } catch (error) {
    console.error('Error consultando el servidor DayZ:', error.message);

    await client.user.setPresence({
      activities: [
        {
          name: 'Servidor offline ❌',
          type: ActivityType.Watching,
        },
      ],
      status: 'dnd',
    });
  }
}

client.once('ready', () => {
  console.log(`✅ Bot conectado como ${client.user.tag}`);
  updateStatus();
  setInterval(updateStatus, UPDATE_INTERVAL_MINUTES * 60 * 1000);
});

client.login(process.env.DISCORD_TOKEN);

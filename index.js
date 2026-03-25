const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`[SISTEMA] Conexão estabelecida. A escuridão chegou como: ${client.user.tag}`);
});

// A ignição: Ele vai puxar a senha secreta direto do servidor da RedHosting
client.login(process.env.DISCORD_TOKEN);

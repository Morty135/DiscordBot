const { Client, Events, GatewayIntentBits } = require('discord.js');
require('dotenv').config();
const { Ollama } = require('ollama');

const ollama = new Ollama({ host: 'http://localhost:11434' });

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once(Events.ClientReady, c => {
  console.log(`Ready as ${c.user.tag}`);
});

client.on(Events.MessageCreate, async message => {
    if (message.author.bot) return;

    console.log(message.author.username);

    const response = await ollama.chat({
        model: "gemma3:270m",
        messages: [
            { role: 'system', content: 'You are a helpful assistant. make the responses short.' },
            { role: message.author.username, content: message.content }
        ]
    });

    console.log(response.message.content);

    message.reply(response.message.content);
});

client.login(process.env.TOKEN);
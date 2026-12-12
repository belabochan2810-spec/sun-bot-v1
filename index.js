const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Bot dang hoat dong!'));
app.listen(process.env.PORT || 3000);

const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates]
});

client.once('clientReady', async () => {
  console.log(`Online: ${client.user.tag}`);
  try {
    const channel = await client.channels.fetch(process.env.VOICE_CHANNEL_ID);
    if (channel && channel.isVoiceBased()) {
      joinVoiceChannel({
        channelId: channel.id,
        guildId: channel.guild.id,
        adapterCreator: channel.guild.voiceAdapterCreator,
        selfDeaf: true,
        selfMute: true
      });
      console.log(`Da vao room: ${channel.name}`);
    }
  } catch (err) {
    console.error('Loi vao room:', err);
  }
});

client.login(process.env.DISCORD_TOKEN);

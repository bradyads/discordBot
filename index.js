const Discord = require('discord.js');
const client = new Discord.Client();
const prefix = '.'; // prefix for commands
const keepAlive = require('./server.js');
const fs = require('fs');
require('dotenv').config();

client.commands = new Discord.Collection();
client.events = new Discord.Collection();


['command_handler', 'event_handler'].forEach(handler =>{
    require(`./handlers/${handler}`)(client, Discord);
})

client.once('ready', () => {
   client.user.setActivity("i am a real guy and no one can tell you different");
});

//keepAlive();
client.login(process.env.DISCORD_TOKEN);
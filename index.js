const Discord = require('discord.js');
//const {Client} = require('exaroton');
//const client = new Client('gudqFlJJWz9xbzUvFz68M9xam82JYZdMZAoGg6RtlF42X8rJ50KrhshnhgdOKIpc74u5RmevAe2zxZHM4xVlIHNSS4XgwTXzHmSz');
const client = new Discord.Client();
const prefix = '.';    /// prefix for commands
//let server = client.server('3sW4AJBZNTRgD60T'); // server id for server of choice (smp)
const keepAlive = require('./server.js');
const fs = require('fs');
require('dotenv').config();


client.commands = new Discord.Collection();
client.events = new Discord.Collection();




['command_handler', 'event_handler'].forEach(handler =>{
    require(`./handlers/${handler}`)(client, Discord);
})

/*
const  commandFiles = fs.readdirSync('./commands/').filter(file => file.endsWith('.js'));
for(const file of commandFiles){
    const command = require(`./commands/${file}`);

    client.commands.set(command.name, command);
}





client.once('ready', () => {         // confirms bot ready in console
   console.log('Bot is Ready!');
   client.user.setActivity("i am a real guy and no one can tell you different");
});

client.on('guildMemberAdd', member => {
	let muted = member.guild.roles.cache.find(r => r.name === "muted");
	member.roles.add(muted).catch(console.error);
 });

 client.on('guildMemberAdd', (guildMember) => {
  guildMember.send('Welcome to the BAS SMP! To apply for a whitelist please 1. Read the rules, and 2. Fill out this form! https://forms.gle/Rbo6RskDWEpwmwVX9 Responses won\'t be instantaneous, but if you have not been messaged by one of the owners that your application was accepted within a week of applying it most likely means you have been declined. We apologize, but based off of prior actions of members of the server not everyone is being trusted with a whitelist, we hope you can understand! Thank you and have a nice day!')

    console.log('A user has joined the server');
})

/* async function call() {
    let servers = await client.getServers();
    for(let server of servers) {
        console.log(server.name + ": " + server.id);
    }
}
call();
  /// This line lists the servers available to the account in console

/*async function start() {
    await server.start();
}

async function stop() {
    await server.stop();
}     




client.on('message', message => {
   if(!message.content.startsWith(prefix) || message.author.bot) return;

   const args = message.content.slice(prefix.length).split("/ +/");
   const command = args.shift().toLowerCase();

   if(command === 'ping'){
    client.commands.get('ping').execute(message, args);
    }  else if (command === 'status') {
        
   } else if (command === 'start') {
        start();
    message.channel.send("Starting...");
   } else if (command === 'fuck off') {
       stop();
       message.channel.send('Stopping...');
   }  
    }) */


//keepAlive();
client.login(process.env.DISCORD_TOKEN);

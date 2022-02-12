const Discord = require('discord.js');
const client = new Discord.Client();
const prefix = '.'; // prefix for commands
const keepAlive = require('./server.js');
const fs = require('fs');
require('dotenv').config();

const mongoose = require('mongoose');

client.commands = new Discord.Collection();
client.events = new Discord.Collection();


['command_handler', 'event_handler'].forEach(handler =>{
    require(`./handlers/${handler}`)(client, Discord);
})

/*
mongoose.connect(process.env.MONGODB_SRV, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useFindAndModify: false
}).then(()=>{
    console.log('Connected to the database!');
}).catch((err) =>{
    console.log(err);
})
*/

/*client.once('ready', () => {
   client.user.setActivity(":)");
});*/

function presence() {
    let status = [':)', 'i am a real guy i swear', 'i was created by unclebeedy, a very cool person', 'i\'m not a useless bot anymore', 'i am kind of a useless bot'] //you can add how many you like
    let rstatus = Math.floor(Math.random() * status.length); //this chooses a status from the ones you typed up
    client.user.setPresence({
        status: "online", //you can change to offline, dnd
        activity: {
            name: `${status[rstatus]}`, //these sets the status                type: "WATCHING" //you can change to listening, streaming, playing (just a quick google search :) )
        }
    });
}
console.log(`Discord Bot is online!`); // the presence needs to be like this, near the ready event
setInterval(presence, 30000) //you can reduce/add the time (milliseconds) if you reduce it l3ss then 15 seconds your bot will get ratelimited

// function dm() {
//     client.users.fetch('528722055810514944', false).then((user) => {
//         user.send('hello world');
//        });
// }
// setInterval(dm, 5000);

//keepAlive();
client.login(process.env.DISCORD_TOKEN);
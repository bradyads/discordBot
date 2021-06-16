module.exports = {
    name: 'ping',
    description: "this is a ping command",
    aliases: 'ping!',
    execute(client, message, args){
        message.channel.send('pong');
    }
}
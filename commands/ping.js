module.exports = {
    name: 'ping',
    description: "this is a ping command",
    aliases: 'ping!',
    permissions: [],
    execute(message, args){
        message.channel.send('pong');
    }
}
module.exports = {
    name: 'help',
    description: 'fake help command',
    permissions: [],
    execute(message, args) {
        message.channel.send('figure it out yourself fatass 🖕');
    }
}
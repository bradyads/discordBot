module.exports = {
    name: 'clear',
    description: 'clears a specified number of messages from the channel',
    permissions: ["ADMINISTRATOR", "MANAGE_MESSAGES"],
    async execute(message, args) {
        if(!args[0]) return message.reply('Please specify the number of messages to clear');
        if(isNaN(args[0])) return message.reply('Please enter a real number');

        if(args[0] > 100) return message.reply('You cannot clear more than 100 messages');
        if(args[0] < 1) return message.reply('Enter a number greater than 1');

        await message.channel.messages.fetch({limit: args[0]}).then(messages =>{
            message.channel.bulkDelete(messages);
        })
    }
}
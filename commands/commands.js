module.exports = {
    name: 'commands',
    description: 'displays a list of possible commands',
    aliases: ['command help', 'cmd', 'cmds'],
    permissions: [],
    execute(message, args){
        message.channel.send(`Here are the possible commands: \n\n\`.help                              \n.play <youtube link or search term>\n.skip                              \n.stop                              \n.commands                          \n.ping                              \n.avatar                            \n.weather <city/state name>         \` \n \nThats all for now!`)
    }
}
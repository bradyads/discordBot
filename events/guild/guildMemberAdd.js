module.exports = (client, Discord, guildMember) =>{
    let muted = guildMember.guild.roles.cache.find(role => role.name === 'muted');

    guildMember.roles.add(muted);
    guildMember.send('Welcome to the BAS SMP! To apply for a whitelist please 1. Read the rules, and 2. Fill out this form! https://forms.gle/Rbo6RskDWEpwmwVX9 Responses won\'t be instantaneous, but if you have not been messaged by one of the owners that your application was accepted within a week of applying it most likely means you have been declined. We apologize, but based off of prior actions of members of the server not everyone is being trusted with a whitelist, we hope you can understand! Thank you and have a nice day!')

    console.log('A user has joined the server');
}
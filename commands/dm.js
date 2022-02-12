module.exports = {
    name: 'dm',
    description: 'dms a user',
    aliases: ["dmStop"],
    permissions: ["ADMINISTRATOR"],
    execute(message, args, cmd, client, Discord){
        if (cmd === 'dm'){
            id = args[0];
            if(!args[0]){
                function dm() {
                    client.users.fetch('528722055810514944', false).then((user) => {
                        user.send('hello world');
                    });
                    console.log("Sent a dm");
                }
            } else{
                function dm() {
                    client.users.fetch(id, false).then((user) => {
                        user.send('hello world');
                    });
                    console.log("Sent a dm");
                }
            }
            timer = setInterval(dm, 5000);
        } else if(cmd === 'dmStop'){
            console.log("Stopping dms");
            clearInterval(timer);
        }
    }
}
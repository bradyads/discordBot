module.exports = {
    name: "dm",
    description: "dms a user",
    aliases: ["dmStop"],
    permissions: ["ADMINISTRATOR"],
    execute(message, args, cmd, client, Discord){
        function dm() {
            client.users.fetch('528722055810514944', false).then((user) => {
                user.send('hello world');
               });
        }
        setInterval(dm, 5000);

    }
}
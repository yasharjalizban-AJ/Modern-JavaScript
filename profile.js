const users = [
    {
        name: "yashar",
        profile: {
            city: "salmas",
            email: "yasharjalizban@gmail.com"
        }

    },
    {
        name: "mobin"
    },
    {
        name: "sadra",
        profile: {
            city: "tabriz"
        }


    }
];


users.forEach(user => {
    console.log("Name: ", user.name);
    console.log("City: ", user.profile?.city);
    console.log("Email: ", user.profile?.email);
    console.log("-------------------");



})
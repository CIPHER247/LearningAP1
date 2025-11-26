// async is what makes await work

async function loadUsers(){

    const response=await fetch("https://jsonplaceholder.typicode.com/users");



    // const data= await response.json();
    // console.log(data)

    // data.forEach(user=> {
    //     console.log(user.username);
    //     console.log(user.id);
    // });

    const data= await response.json();
    console.log(data)

    data.forEach(user=> {
        console.log(user.username);
        console.log(user.id);
    });
}


loadUsers()





 
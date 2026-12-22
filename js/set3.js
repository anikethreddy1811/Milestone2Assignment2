function wait(ms) {
    return new Promise(done => setTimeout(done, ms))
}

async function user(id) {
    let res = await fetch("https://jsonplaceholder.typicode.com/users/" + id)
    if (res.status == 404) throw Error("User not found")
    if (!res.ok) throw Error("Try again later")
    return res.json()
}

async function run() {
    for (let i = 3; i > 0; i--) {
        console.log(i)
        await wait(1000)
    }
    console.log("Go")

    try {
        let u = await user(1)
        console.log(u.name, u.address.city)
        console.log(await Promise.all([user(1), user(2), user(3)]))
        console.log(await user(999))
    } catch (e) {
        console.log(e.message == "User not found" ? e.message : "Couldn't load users. Try again later.")
    }
}

run()

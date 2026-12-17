


"use server"

const data = {
    "usernames": ["Sean", "Bob", "Tyler", "Devon"],
    "" : []
}


export async function LoginAction(state: unknown, formdata: FormData){
    const username = formdata.get("username")
    const password = formdata.get("password")
    console.log('This is username',username)

    if (typeof username === "string" && data.usernames.includes(username)) {
        return {
            success: true,
            username: username,
            password: typeof password === "string" ? password : ""
        }
    }

    return {
        success: false,
        username: typeof username === "string" ? username : "",
        password: ""
    }
}



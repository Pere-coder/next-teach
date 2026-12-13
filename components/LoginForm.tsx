"use client"
import { useActionState } from "react"
import { LoginAction } from "./actions"


export default function LoginForm(){
  const [state, actionForm, pending] = useActionState(LoginAction, null)


  return (
    <div className="container flex lg:flex-row flex-col p-10 gap-10">
      <div className="flex flex-col gap-5 border border-white p-5 rounded-lg">
        <h1 className="">Access Form</h1>
        <p className="text-red-500 text-[10px]">Note: all details submited would be printed on the board</p>
        <form action={actionForm} className="flex flex-col gap-4">
          <label>Username</label>
          <input name="username" type="text" placeholder="username" className="bg-gray-600 border rounded-lg p-2 "/>
          <label>Password</label>
          <input name="password" type="password" placeholder="password" className="bg-gray-600 border rounded-lg p-2 "/>
          <button  type="submit" className={pending ? `bg-black `: `bg-gray-500 p-2 rounded-lg cursor-pointer`}>{pending ? "Submiting": "Submit"}</button>
        </form>
      </div>


      <div className="flex flex-col gap-5 border border-white p-5 rounded-lg">
        <h1>Board</h1>
        <p>These are all your details</p>
        {state && (
          <>
            <p className={state.success ? "text-green-400" : "text-red-400"}>
              {state.success ? "This is a real user" : "User not found"}
            </p>
            <p>Username: {state.username}</p>
            <p>Password: {state.password}</p>
          </>
        )}
      </div>
    </div>
  )
}
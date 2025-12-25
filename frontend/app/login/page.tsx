"use client"
import { useStore } from "../store/useStore";
import { loginUSer } from "../services/api";
import { useState } from "react";
import { useRouter } from "next/navigation";



export default function LoginPage(){
    
    const router = useRouter()
    const setToken =  useStore((state)=>state.setToken)

    // For managing the different user inputs 
    const [username, setUsername] = useState("")
    const [password, setPassowrd] = useState("")
    const [error, setError] = useState("")

    const handleSubmit = async (e:React.FormEvent)=>{
        e.preventDefault();
        setError("")

        try{
            const data = await loginUSer(username,password)
            console.log(data)
            setToken(data.access)
            router.push('/dashboard')
        }
        catch(err:any){
            setError(`Error: ${err}`)
        }
    }
    return(
        <div className="flex min-h-screen justify-center items-center bg-gray-100">

            <form onSubmit={handleSubmit}
            className="flex flex-col w-96 bg-white p-6 rounded-lg border gap-2">
                <h2 className="text-2xl text-center font-bold">Login</h2>
                {error && <p className="text-red-500 mb-2">{error}</p>}
                <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e)=>setUsername(e.target.value)}
                className="w-full p-2 mb-3 border outline-none rounded-md"
                required
                />
                <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassowrd(e.target.value)}
                className="w-full p-2 mb-3 border outline-none rounded-md"
                required
                />
                <button className="text-white bg-blue-600 w-full p-2 rounded-md cursor-pointer hover:scale-110 transition">Login</button>
            </form>

        </div>
    )
}
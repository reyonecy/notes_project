"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "../services/api";

export default function userRegisterPage() {
  const router = useRouter(); //  Creating a variable for routing after success using useRouter

  // Making states for form values .

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // For storing backend error messages which can be displayed in the frontend.

  // a handler function for handling the user registration process and any error faced
  // ths function calls the registerUser api
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // for stopping page reload when the registration succcess.
    setError("");
    try {
      await registerUser(username, email, password);
      router.push("./login");
    } catch (err: any) {
      setError(`Error: ${err}`);
    }
  };
  return (
    <div className="flex  items-center  min-h-screen justify-center bg-gray-100">
      <form onSubmit={handleSubmit}
      className="flex flex-col bg-white p-6 rounded-lg shadow-md w-96 border gap-2 border-black">
        <h2 className="text-2xl font-bold text-center">Register</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}  // To set the values in the field
          required  // So that the user does not left this input blank
          className="w-full p-2 mb-3 border outline-none rounded-md"
       />
       <input
       type="email"
       placeholder="Email"
       value={email}
       onChange={(e)=> setEmail(e.target.value)}
       required
       className="w-full p-2 mb-3 border outline-none rounded-md"
       />
       <input
       type="password"
       placeholder="Password"
       value={password}
       onChange={(e)=>setPassword(e.target.value)}
       required
       className="w-full p-2 mb-3 border outline-none rounded-md"
       />
       <button
        className="text-white bg-blue-600 w-full p-2 rounded-md cursor-pointer hover:scale-110 transition"
       >Register</button>
      </form>
    </div>
  );
}

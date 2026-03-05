"use client";

import { useState } from "react";
import API from "../../services/api";

export default function Login(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async (e:React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await API.post("/auth/login",{email,password});

    localStorage.setItem("token",res.data.token);

    alert("Login successful");
  }

  return (
  <div className="flex justify-center items-center min-h-screen bg-gray-100">

    <div className="bg-white p-8 rounded-lg shadow-md w-96">

      <h2 className="text-2xl font-bold mb-6 text-center">
        Login
      </h2>

      <form onSubmit={handleLogin} className="space-y-4">

        <input
          className="w-full border p-2 rounded"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border p-2 rounded"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
        >
          Login
        </button>

      </form>

    </div>

  </div>
);

  /*return(
    <div style={{padding:"40px"}}>

      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <input
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <br/><br/>

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <br/><br/>

        <button>Login</button>

      </form>

    </div>
  )*/
}
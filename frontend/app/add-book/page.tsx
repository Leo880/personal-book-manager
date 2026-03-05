"use client";

import { useState } from "react";
import API from "../../services/api";

export default function AddBook(){

  const [title,setTitle] = useState("");
  const [author,setAuthor] = useState("");
  const [status,setStatus] = useState("");

  const handleAdd = async(e:React.SyntheticEvent<HTMLFormElement>)=>{
    e.preventDefault();

    const token = localStorage.getItem("token");

    await API.post("/books",
      {title,author,status},
      {headers:{Authorization:token}}
    );

    alert("Book added");
  }

  return(
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

  <div className="bg-white p-8 rounded-lg shadow-md w-96">

    <h2 className="text-2xl font-bold mb-6 text-center">
      Add Book
    </h2>

    <form onSubmit={handleAdd} className="space-y-4">

      <input
        className="w-full border p-2 rounded"
        placeholder="Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <input
        className="w-full border p-2 rounded"
        placeholder="Author"
        value={author}
        onChange={(e)=>setAuthor(e.target.value)}
      />

      <select
        className="w-full border p-2 rounded"      
        value={status}
        onChange={(e)=>setStatus(e.target.value)}
        >
        <option value="Want to Read">Want to Read</option>
        <option value="Reading">Reading</option>
        <option value="Completed">Completed</option>
        </select>

      <button
        className="w-full bg-purple-500 text-white p-2 rounded hover:bg-purple-600"
      >
        Add Book
      </button>

    </form>

  </div>

</div>

  )

  /*return(
    <div style={{padding:"40px"}}>

      <h2>Add Book</h2>

      <form onSubmit={handleAdd}>

        <input
          placeholder="Title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <br/><br/>

        <input
          placeholder="Author"
          value={author}
          onChange={(e)=>setAuthor(e.target.value)}
        />

        <select
        value={status}
        onChange={(e)=>setStatus(e.target.value)}
        >
        <option value="Want to Read">Want to Read</option>
        <option value="Reading">Reading</option>
        <option value="Completed">Completed</option>
        </select>

        <br/><br/>

        <button>Add Book</button>

      </form>

    </div>
  )*/
}
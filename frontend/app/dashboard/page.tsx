"use client";

import { useEffect,useState } from "react";
import API from "../../services/api";

type Book = {
  _id: string
  title: string
  author: string
  status: string
}

export default function Dashboard(){

  //const [books,setBooks] = useState([]);
  const [books,setBooks] = useState<Book[]>([])
  const [filter,setFilter]=useState("All")

  useEffect(()=>{

    const token = localStorage.getItem("token");

    API.get("/books",{
      headers:{
        Authorization: token
      }
    })
    .then(res=>{
      setBooks(res.data);
    })

  },[])

  const filteredBooks =
  filter === "All"
    ? books
    : books.filter((b)=> b.status === filter)

  return (

  <div className="max-w-3xl mx-auto p-6">

    <h2 className="text-3xl font-bold mb-6">
      My Books
    </h2>

    <select
      className="border p-2 rounded mb-4"
      value={filter}
      onChange={(e)=>setFilter(e.target.value)}
    >
      <option value="All">All</option>
      <option value="Want to Read">Want to Read</option>
      <option value="Reading">Reading</option>
      <option value="Completed">Completed</option>
    </select>

    {filteredBooks.length === 0 && (
      <p className="text-gray-500">No books found</p>
    )}

    <div className="grid gap-4">

      {filteredBooks.map((b)=>(
        <div
          key={b._id}
          className="border rounded-lg p-4 shadow-sm bg-white"
        >
          <h3 className="text-xl font-semibold">{b.title}</h3>

          <p className="text-gray-600">{b.author}</p>

          <p className="text-sm mt-2">
            Status: <span className="font-medium">{b.status}</span>
          </p>

        </div>
      ))}

    </div>

  </div>
);
  /*return(

    <div style={{padding:"40px"}}>

      <h2>My Books</h2>

      {books.map((b)=>(
        <div key={b._id} style={{border:"1px solid gray",padding:"10px",margin:"10px"}}>
          <h3>{b.title}</h3>
          <p>{b.author}</p>
          <p>Status: {b.status}</p>
        </div>
      ))}

    </div>

  )*/
}
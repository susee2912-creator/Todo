import React, { useEffect, useState } from "react"
import axios from "axios"

function Home() {
  const [todos, setTodos] = useState([])

  useEffect(() => {
    axios
      .get("http://localhost:3000/get")
      .then((res) => setTodos(res.data))
      .catch((err) => console.log(err))
  }, [])

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:3000/delete/${id}`)
      .then(() => {
        setTodos((prev) => prev.filter((todo) => todo._id !== id))
      })
      .catch((err) => console.log(err))
  }

  return (
    <div className="min-h-screen bg-[#987284] p-6">
      <h2 className="text-center text-2xl font-bold text-[#2F2F2F] mb-6">
        To-Do List
      </h2>

      {todos.length === 0 ? (
        <p className="text-center text-white text-lg">
          The list is empty
        </p>
      ) : (
        todos.map((todo) => (
          <div
            key={todo._id}
            className="flex justify-between items-center max-w-md mx-auto 
                       bg-white p-3 rounded shadow mt-2"
          >
            <span className="text-lg">{todo.task}</span>

            <i onClick={() => handleDelete(todo._id)}
              className="text-red-500 hover:scale-110 transition"
              class="fa-solid fa-trash"></i>
          </div>
        ))
      )}
    </div>
  )
}

export default Home

import React, { useState } from 'react'
import axios from "axios"

function Create() {
  const [task, setTask] = useState("")

  const handleAdd = () => {
    axios.post('http://localhost:3000/add', { task })
      .then(() => {
        setTask("")
      })
  }

  return (
    <div className="text-center">
      <h2 className="text-xl font-bold">Add Todo</h2>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
        className="border p-2"
      />

      <button onClick={handleAdd} className="ml-2">
        Add
      </button>
    </div>
  )
}

export default Create

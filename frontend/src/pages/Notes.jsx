import { useEffect, useState } from "react"

function Notes() {
  const [note, setNote] = useState("")

  useEffect(() => {
    const savedNote = localStorage.getItem("myNote")
    if (savedNote) {
      setNote(savedNote)
    }
  }, [])

  const handleChange = (e) => {
    setNote(e.target.value)
    localStorage.setItem("myNote", e.target.value)
  }

  return (
    <div className="flex justify-center mt-8">
      <div className="bg-[#FFF8DC] w-[90%] md:w-[60%] p-6 rounded shadow-lg">
        <h2 className="text-xl font-bold mb-4 text-center">
          My Notes
        </h2>

        <textarea
          value={note}
          onChange={handleChange}
          placeholder="Write anything you want..."
          className="w-full h-64 p-4 border rounded resize-none focus:outline-none"
        />
      </div>
    </div>
  )
}

export default Notes

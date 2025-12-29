import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div className="flex justify-center gap-8 bg-[#2F2F2F] text-white py-3">
      <Link to="/" className="hover:text-[#FFB30F]">Home</Link>
      <Link to="/create" className="hover:text-[#FFB30F]">Create</Link>
      <Link to="/notes" className="hover:text-[#FFB30F]">Notes</Link>
    </div>
  )
}

export default Navbar

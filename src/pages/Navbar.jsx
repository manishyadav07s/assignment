import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <nav className=" flex justify-center gap-10 bg-slate-800 p-8 rounded-2xl">
        <Link to="/check-in" className=" text-white hover:bg-slate-600 hover:rounded p-2 text-2xl">Check-In Page</Link>
        <Link to="/admin-dashboard" className="text-white hover:bg-slate-600 hover:rounded p-2 text-2xl">Admin Dashboard</Link>
      </nav>
    </div>
  )
}

export default Navbar
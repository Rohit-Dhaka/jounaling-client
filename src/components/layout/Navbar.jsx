import React, { useState } from 'react'
import { UseMycontext } from '../../context/context'
import { Link } from 'react-router-dom'

const Navbar = () => {
    const {isLogin , logout} = UseMycontext()
    const [open , setOpen ] = useState(false)
  return (
   <nav className="bg-white shadow-md py-4">
  <div className="container mx-auto px-4">
    <div className="flex justify-between items-center">
      
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition duration-300"
      >
        Logo
      </Link>

      {/* Right Side Buttons */}
      <div className={`  ${open ? "show" : "hide"}  max-lg:absolute    max-lg:w-full max-lg:h-screen max-lg:bg-blue-300 max-lg:top-0   max-lg:flex max-lg:items-center max-lg:justify-center duration-300 ease-linear `}>
        {isLogin ? (
          <div className='flex gap-4 max-lg:flex-col items-center'>
            <Link to='dashboard'>Dashboard</Link>
          <button
            onClick={logout}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-300"
          >
            Logout
          </button>
          
          </div>
        ) : (
          <Link
            to="/login"
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-blue-100 transition duration-300"
          >
            Login
          </Link>
        )}
      </div>
      <div className="flex flex-col gap-1 cursor-pointer z-1 relative   lg:hidden" onClick={() => setOpen(!open)}>
        <span className={` ${open ? " translate-y-[6px] rotate-45" : ""}  duration-300 ease-linear inline-block bg-blue-500 w-[25px] h-[2px] rounded-full`}></span>
        <span className={` ${open ? " translate-x-[10px] opacity-0 " : ""} duration-300 ease-linear  inline-block bg-blue-500 w-[25px] h-[2px] rounded-full`}></span>
        <span className={` ${open ? " -translate-y-[6px] -rotate-45" : ""} duration-300 ease-linear  inline-block bg-blue-500 w-[25px] h-[2px] rounded-full`}></span>
        
        
      </div>

    </div>
  </div>
</nav>

  )
}

export default Navbar
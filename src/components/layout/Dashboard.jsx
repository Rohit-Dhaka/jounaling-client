import React from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
  <section className="min-h-screen bg-gray-50">
  <div className="container mx-auto px-4 py-6">
    <div className="flex flex-col md:flex-row bg-white shadow-lg rounded-2xl overflow-hidden">
      {/* Sidebar */}
      <div className="md:w-1/5 w-full bg-blue-100 p-4 flex md:flex-col flex-row justify-around md:justify-start md:space-y-4 space-x-4 md:space-x-0 max-sm:overflow-x-scroll">
        <NavLink
          to="addjournal"
          className={({ isActive }) =>
            `block text-center md:text-left font-medium px-3 py-2 rounded-lg text-nowrap ${
              isActive ? "bg-blue-500 text-white" : "text-gray-700 hover:bg-blue-200"
            }`
          }
        >
          Add Journal
        </NavLink>

        <NavLink
          to="getjournal"
          className={({ isActive }) =>
            `block text-center md:text-left font-medium px-3 py-2 rounded-lg text-nowrap ${
              isActive ? "bg-blue-500 text-white" : "text-gray-700 hover:bg-blue-200"
            }`
          }
        >
          Get Journal
        </NavLink>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  </div>
</section>

  )
}

export default Dashboard
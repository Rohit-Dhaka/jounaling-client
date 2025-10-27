import React, { useState } from 'react'
import { UseMycontext } from '../../context/context'
import { Link,  useNavigate  } from 'react-router-dom'

const Signup = () => {
    const {signup} = UseMycontext()
    const [formdata , setFormdata] = useState({name:"" , email:"" , password:""})
    const [message , setMessage] = useState('')
    const [bar , setBar] = useState(false)
    const navigate = useNavigate()
    

    const handlSubmit = async (e) =>{
        e.preventDefault()
       try{
         const res  = await signup(formdata)
        setMessage(res.message)
        setBar(true)


        setTimeout(() => {
            setMessage('')
            setBar(false)
            navigate('/login')            
            setFormdata({name:"" , email:"" , password:""})
        }, 2000);


        
       }
       catch(error){
        console.log(error)
        setMessage(error)
        setBar(true)
        setTimeout(() => {
            setMessage("")
            setBar(false)
            navigate('/signup')
            
        }, 2000);
       }
    }
  return (
  <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-red-300 via-red-400 to-red-500 p-4">
  {/* ✅ Success Message */}
 {message && (
     <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white shadow-md rounded-lg px-4 py-2 text-green-600 font-semibold">
    {message}
    {bar && (
        <div className=" h-[2px] bg-blue-800 mt-1 rounded-md  animate-bar"></div>
    )}
  </div>
 )}

  {/* ✅ Signup Form Container */}
  <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
    <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Create Account</h2>

    <form onSubmit={handlSubmit} className="space-y-5">
      {/* Name Input */}
      <div>
        <input
          type="text"
          placeholder="Enter your name"
          value={formdata.name}
          onChange={(e) => setFormdata({ ...formdata, name: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      {/* Email Input */}
      <div>
        <input
          type="email"
          placeholder="Enter your email"
          value={formdata.email}
          onChange={(e) => setFormdata({ ...formdata, email: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      {/* Password Input */}
      <div>
        <input
          type="password"
          placeholder="Enter your password"
          value={formdata.password}
          onChange={(e) => setFormdata({ ...formdata, password: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition duration-200"
      >
        Sign Up
      </button>

      {/* Login Redirect */}
      <p className="text-center text-gray-600 text-sm">
        Already have an account?{" "}
        <Link to="/login" className="text-red-500 hover:underline font-medium">
          Login
        </Link>
      </p>
    </form>
  </div>
</section>

  )
}

export default Signup
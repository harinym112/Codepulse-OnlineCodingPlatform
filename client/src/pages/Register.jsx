import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Register() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  })

  const [role, setRole] = useState("student")

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/auth/register",
        {
          ...formData,
          role
        }
      )

      alert("Registration Successful 🚀")

      navigate("/login")

    } catch (err) {

      console.log(err)

      alert(
        err.response?.data?.detail ||
        "Registration Failed"
      )

    }

  }

  return (

    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 px-4">

      <div className="backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-10 w-full max-w-md">

        <h1 className="text-5xl font-bold text-white text-center mb-2">
          Create Account
        </h1>

        <p className="text-center text-white/80 mb-8">
          Register to continue
        </p>

        {/* ROLE SELECTOR */}

        <div className="flex bg-white/10 rounded-2xl p-2 mb-6 gap-2">

          <button
            type="button"
            onClick={() => setRole("student")}
            className={`flex-1 py-2 rounded-xl font-semibold transition ${
              role === "student"
              ? "bg-white text-black"
              : "text-white"
            }`}
          >
            Student
          </button>

          <button
            type="button"
            onClick={() => setRole("mentor")}
            className={`flex-1 py-2 rounded-xl font-semibold transition ${
              role === "mentor"
              ? "bg-white text-black"
              : "text-white"
            }`}
          >
            Mentor
          </button>

          <button
            type="button"
            onClick={() => setRole("admin")}
            className={`flex-1 py-2 rounded-xl font-semibold transition ${
              role === "admin"
              ? "bg-white text-black"
              : "text-white"
            }`}
          >
            Admin
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          {/* USERNAME */}

          <input
            type="text"
            name="username"
            placeholder="Enter username"
            value={formData.username}
            onChange={handleChange}
            className="w-full p-4 rounded-xl mb-5 bg-white/20 text-white placeholder-white/70 outline-none border border-white/30"
          />

          {/* EMAIL */}

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-4 rounded-xl mb-5 bg-white/20 text-white placeholder-white/70 outline-none border border-white/30"
          />

          {/* PASSWORD */}

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-4 rounded-xl mb-6 bg-white/20 text-white placeholder-white/70 outline-none border border-white/30"
          />

          {/* REGISTER BUTTON */}

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-yellow-400 to-pink-500 text-white font-bold text-lg hover:scale-105 transition duration-300"
          >
            Register as {role}
          </button>

        </form>

      </div>

    </div>

  )

}

export default Register
import { useState } from "react"

import axios from "axios"

import { useNavigate } from "react-router-dom"

function Login() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const [role, setRole] = useState("student")

  // =========================
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }

  // =========================
  // LOGIN FUNCTION
  // =========================

  const handleSubmit = async () => {

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/api/auth/login",
        {
          ...formData,
          role
        }
      )

      // STORE TOKEN

      localStorage.setItem(
        "token",
        res.data.access_token
      )

      // STORE ROLE

      localStorage.setItem(
        "role",
        res.data.role
      )

      // STORE EMAIL

      localStorage.setItem(
        "email",
        formData.email
      )

      alert(
        "Login Successful 🚀"
      )

      // =========================
      // ROLE BASED NAVIGATION
      // =========================

      if (res.data.role === "student") {

        navigate("/dashboard")

      }

      else if (res.data.role === "mentor") {

        navigate("/mentor-dashboard")

      }

      else if (res.data.role === "admin") {

        navigate("/admin-dashboard")

      }

    } catch (err) {

      console.log(err)

      alert(
        err.response?.data?.detail ||
        "Login Failed"
      )

    }

  }

  return (

    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-[#7f5af0] via-[#2cb67d] to-[#3da9fc] px-4">

      {/* CARD */}

      <div className="backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl rounded-[35px] p-10 w-full max-w-md">

        {/* TITLE */}

        <h1 className="text-5xl font-extrabold text-white text-center mb-3">

          Welcome Back 👋

        </h1>

        <p className="text-center text-white/70 mb-8 text-lg">

          Login to continue your coding journey 🚀

        </p>

        {/* ROLE SELECTOR */}

        <div className="flex bg-black/20 rounded-2xl p-2 mb-8 gap-2">

          {/* STUDENT */}

          <button
            type="button"
            onClick={() => setRole("student")}
            className={`flex-1 py-3 rounded-xl font-bold transition duration-300 ${
              role === "student"
              ? "bg-white text-black shadow-lg"
              : "text-white hover:bg-white/10"
            }`}
          >

            Student

          </button>

          {/* MENTOR */}

          <button
            type="button"
            onClick={() => setRole("mentor")}
            className={`flex-1 py-3 rounded-xl font-bold transition duration-300 ${
              role === "mentor"
              ? "bg-white text-black shadow-lg"
              : "text-white hover:bg-white/10"
            }`}
          >

            Mentor

          </button>

          {/* ADMIN */}

          <button
            type="button"
            onClick={() => setRole("admin")}
            className={`flex-1 py-3 rounded-xl font-bold transition duration-300 ${
              role === "admin"
              ? "bg-white text-black shadow-lg"
              : "text-white hover:bg-white/10"
            }`}
          >

            Admin

          </button>

        </div>

        {/* LOGIN FORM */}

        <form>

          {/* EMAIL */}

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-4 rounded-2xl mb-5 bg-white/10 text-white placeholder-white/60 outline-none border border-white/20 focus:border-cyan-300 transition"
          />

          {/* PASSWORD */}

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-4 rounded-2xl mb-8 bg-white/10 text-white placeholder-white/60 outline-none border border-white/20 focus:border-cyan-300 transition"
          />

          {/* LOGIN BUTTON */}

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-bold text-lg hover:scale-[1.02] transition duration-300 shadow-2xl shadow-pink-500/20"
          >

            Login as {role} 🚀

          </button>

        </form>

      </div>

    </div>

  )

}

export default Login
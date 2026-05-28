import { Link, useNavigate } from "react-router-dom"

function Navbar() {

  const navigate = useNavigate()

  const token = localStorage.getItem("token")

  const handleLogout = () => {

    localStorage.removeItem("token")

    navigate("/login")

  }

  return (

    <div className="flex justify-between items-center px-10 py-5 bg-black/30 backdrop-blur-lg text-white">

      <h1 className="text-3xl font-bold">
        CodePulse
      </h1>

      <div className="flex gap-6 items-center">

        <Link
          to="/dashboard"
          className="hover:text-cyan-400 transition"
        >
          Dashboard
        </Link>

        {
          !token ? (

            <>
              <Link
                to="/login"
                className="hover:text-cyan-400 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="hover:text-cyan-400 transition"
              >
                Register
              </Link>
            </>

          ) : (

            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-2 rounded-xl hover:bg-red-600 transition"
            >
              Logout
            </button>

          )
        }

      </div>

    </div>

  )

}

export default Navbar
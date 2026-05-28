import { Link } from "react-router-dom"

function Home() {

  return (

    <div className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full"></div>

      {/* Grid Overlay */}

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Navbar */}

      <nav className="relative z-10 flex justify-between items-center px-8 md:px-16 py-6 border-b border-white/10 backdrop-blur-xl">

        <h1 className="text-3xl font-extrabold tracking-wide">

          <span className="text-cyan-400">
            Code
          </span>

          Pulse 🚀

        </h1>

        <div className="flex gap-4">

          <Link
            to="/login"
            className="px-5 py-2 rounded-xl border border-white/20 hover:bg-white/10 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-xl font-semibold transition shadow-lg shadow-cyan-500/30"
          >
            Get Started
          </Link>

        </div>

      </nav>

      {/* Hero Section */}

      <section className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-8 md:px-16 py-20 gap-16">

        {/* Left Content */}

        <div className="max-w-2xl">

          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-xl">

            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>

            <p className="text-sm text-gray-300">
              Real-time Coding Mentorship Platform
            </p>

          </div>

          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight mb-8">

            Build.
            <span className="text-cyan-400">
              Learn.
            </span>

            Collaborate.

          </h1>

          <p className="text-gray-400 text-xl leading-relaxed mb-10">

            CodePulse is a next-generation coding mentorship platform
            where students solve coding challenges, mentors guide learning,
            and developers collaborate through a powerful online IDE.

          </p>

          <div className="flex flex-wrap gap-6">

            <Link
              to="/register"
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-2xl text-lg font-bold transition shadow-2xl shadow-cyan-500/30"
            >
              Start Coding
            </Link>

            <Link
              to="/login"
              className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-2xl text-lg font-bold transition backdrop-blur-xl"
            >
              Sign In
            </Link>

          </div>

        </div>

        {/* Right Side Editor Mockup */}

        <div className="relative">

          <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-3xl"></div>

          <div className="relative bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden w-[380px] md:w-[500px]">

            {/* Top Bar */}

            <div className="flex items-center gap-2 px-6 py-4 border-b border-white/10 bg-black/20">

              <div className="w-3 h-3 rounded-full bg-red-400"></div>

              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>

              <div className="w-3 h-3 rounded-full bg-green-400"></div>

            </div>

            {/* Fake Code */}

            <div className="p-6 font-mono text-sm text-gray-300 space-y-4">

              <p>
                <span className="text-purple-400">
                  def
                </span>

                {" "}
                solve():

              </p>

              <p className="ml-6">

                <span className="text-cyan-400">
                  nums
                </span>

                {" "}
                = [1, 2, 3, 4]

              </p>

              <p className="ml-6">

                <span className="text-green-400">
                  total
                </span>

                {" "}
                = sum(nums)

              </p>

              <p className="ml-6">

                <span className="text-yellow-400">
                  print
                </span>

                (total)

              </p>

              <p>

                <span className="text-cyan-400">
                  solve()
                </span>

              </p>

              <div className="mt-8 bg-black/40 rounded-xl p-4 border border-green-500/20">

                <p className="text-green-400">
                  Output:
                </p>

                <p className="mt-2">
                  10
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Feature Cards */}

      <section className="relative z-10 px-8 md:px-16 pb-20">

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-3xl p-8 hover:scale-105 transition">

            <h2 className="text-2xl font-bold mb-4 text-cyan-400">
              Multi-Language IDE
            </h2>

            <p className="text-gray-400 leading-relaxed">

              Run Python, C, C++, and Java code instantly with
              real-time compilation and custom input support.

            </p>

          </div>

          <div className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-3xl p-8 hover:scale-105 transition">

            <h2 className="text-2xl font-bold mb-4 text-purple-400">
              Mentor Driven Learning
            </h2>

            <p className="text-gray-400 leading-relaxed">

              Mentors can assign coding problems, review submissions,
              and guide students throughout their learning journey.

            </p>

          </div>

          <div className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-3xl p-8 hover:scale-105 transition">

            <h2 className="text-2xl font-bold mb-4 text-green-400">
              Track Progress
            </h2>

            <p className="text-gray-400 leading-relaxed">

              Analyze coding performance, monitor submissions,
              and build consistency with structured practice.

            </p>

          </div>

        </div>

      </section>

    </div>

  )

}

export default Home
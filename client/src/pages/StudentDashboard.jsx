import { useEffect, useState } from "react"

import axios from "axios"

import { useNavigate } from "react-router-dom"

import {
  Flame,
  BookOpen,
  Trophy,
  Bell,
  Code2,
  ArrowRight,
  Sparkles
} from "lucide-react"

function StudentDashboard() {

  const navigate = useNavigate()

  const [questions, setQuestions] = useState([])

  const [loading, setLoading] =
    useState(true)

  const [streak, setStreak] =
    useState(0)

  const [solvedCount, setSolvedCount] =
    useState(0)

  const email =
    localStorage.getItem("email")

  // =========================
  // FETCH QUESTIONS
  // =========================

  useEffect(() => {

    fetchQuestions()

    handleDailyStreak()

    loadSolvedCount()

  }, [])

  const fetchQuestions = async () => {

    try {

      const res = await axios.get(
        `http://127.0.0.1:8000/api/question/student/${email}`
      )

      setQuestions(res.data)

      setLoading(false)

    } catch (err) {

      console.log(err)

      setLoading(false)

    }

  }

  // =========================
  // STREAK
  // =========================

  const handleDailyStreak = () => {

    const today =
      new Date().toDateString()

    const lastVisit =
      localStorage.getItem("lastVisit")

    let currentStreak =
      Number(
        localStorage.getItem("streak")
      ) || 0

    if (lastVisit !== today) {

      currentStreak += 1

      localStorage.setItem(
        "streak",
        currentStreak
      )

      localStorage.setItem(
        "lastVisit",
        today
      )

    }

    setStreak(currentStreak)

  }

  // =========================
  // SOLVED COUNT
  // =========================

  const loadSolvedCount = () => {

    const solved =
      Number(
        localStorage.getItem(
          "solvedCount"
        )
      ) || 0

    setSolvedCount(solved)

  }

  // =========================
  // SOLVE QUESTION
  // =========================

  const solveQuestion = (question) => {

    localStorage.setItem(
      "currentQuestion",
      JSON.stringify(question)
    )

    navigate("/editor")

  }

  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (

      <div className="min-h-screen bg-[#020617] flex justify-center items-center text-white text-3xl font-bold">

        Loading Dashboard...

      </div>

    )

  }

  return (

    <div className="min-h-screen bg-[#020617] text-white flex overflow-hidden relative">

      {/* BACKGROUND GLOW */}

      <div className="absolute top-[-100px] left-[-100px] w-[350px] h-[350px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[350px] h-[350px] bg-blue-500/10 blur-[120px] rounded-full"></div>

      {/* SIDEBAR */}

      <div className="w-[270px] bg-white/5 border-r border-white/10 backdrop-blur-3xl hidden lg:flex flex-col p-8 z-10">

        <h1 className="text-4xl font-extrabold mb-14">

          <span className="text-cyan-400">
            Code
          </span>

          Pulse 🚀

        </h1>

        <div className="space-y-5">

          {/* DASHBOARD */}

          <div className="flex items-center gap-4 bg-cyan-500/20 text-cyan-400 p-4 rounded-2xl">

            <BookOpen size={22} />

            <p className="font-semibold">
              Dashboard
            </p>

          </div>

          {/* EDITOR */}

          <div
            onClick={() =>
              navigate("/editor")
            }
            className="flex items-center gap-4 hover:bg-white/10 transition p-4 rounded-2xl cursor-pointer"
          >

            <Code2 size={22} />

            <p>
              Code Editor
            </p>

          </div>

          {/* NOTIFICATIONS */}

          <div className="flex items-center gap-4 hover:bg-white/10 transition p-4 rounded-2xl cursor-pointer">

            <Bell size={22} />

            <p>
              Notifications
            </p>

          </div>

          {/* ACHIEVEMENTS */}

          <div className="flex items-center gap-4 hover:bg-white/10 transition p-4 rounded-2xl cursor-pointer">

            <Trophy size={22} />

            <p>
              Achievements
            </p>

          </div>

        </div>

      </div>

      {/* MAIN */}

      <div className="flex-1 p-8 overflow-y-auto relative z-10">

        {/* TOP NAVBAR */}

        <div className="flex justify-between items-center mb-10">

          {/* LEFT */}

          <div>

            <h1 className="text-5xl font-extrabold">

              Welcome Back 👋

            </h1>

            <p className="text-gray-400 text-lg mt-3">

              Ready to crush some coding problems today? 🚀

            </p>

          </div>

          {/* RIGHT PROFILE */}

          <div
            onClick={() =>
              navigate("/profile")
            }
            className="flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-3 rounded-full cursor-pointer transition duration-300 backdrop-blur-xl shadow-2xl"
          >

            {/* AVATAR */}

            <img

              src={`https://avatar.iran.liara.run/public/${Math.floor(Math.random() * 70)}`}

              alt="avatar"

              className="w-14 h-14 rounded-full border-2 border-cyan-400 object-cover"
            />

            {/* NAME */}

            <div className="hidden md:block">

              <h2 className="font-bold text-lg">

                {
                  email?.split("@")[0]
                }

              </h2>

              <p className="text-gray-400 text-sm">

                Student

              </p>

            </div>

          </div>

        </div>

        {/* HERO */}

        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/10 rounded-[35px] p-10 mb-10 shadow-2xl">

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">

            <div>

              <div className="inline-flex items-center gap-2 bg-cyan-500/10 text-cyan-400 px-5 py-2 rounded-full mb-6 border border-cyan-500/20">

                <Sparkles size={18} />

                ACTIVE CODER

              </div>

              <h1 className="text-6xl font-extrabold mb-5 leading-tight">

                Keep Your
                Coding Streak Alive 🔥

              </h1>

              <p className="text-gray-300 text-xl max-w-2xl leading-relaxed">

                Solve problems daily,
                improve your logic,
                and become interview ready.

              </p>

            </div>

            {/* BUTTON */}

            <button
              onClick={() =>
                navigate("/editor")
              }
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:scale-105 transition px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-cyan-500/30"
            >

              Start Coding

            </button>

          </div>

        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

          {/* STREAK */}

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 hover:scale-[1.03] transition duration-300 shadow-xl">

            <div className="flex justify-between items-center mb-5">

              <p className="text-gray-400 text-lg">
                Daily Streak
              </p>

              <Flame
                className="text-orange-400"
                size={30}
              />

            </div>

            <h2 className="text-5xl font-bold text-orange-400">
              {streak}
            </h2>

          </div>

          {/* ASSIGNED */}

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 hover:scale-[1.03] transition duration-300 shadow-xl">

            <div className="flex justify-between items-center mb-5">

              <p className="text-gray-400 text-lg">
                Assigned
              </p>

              <BookOpen
                className="text-cyan-400"
                size={30}
              />

            </div>

            <h2 className="text-5xl font-bold text-cyan-400">
              {questions.length}
            </h2>

          </div>

          {/* SOLVED */}

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 hover:scale-[1.03] transition duration-300 shadow-xl">

            <div className="flex justify-between items-center mb-5">

              <p className="text-gray-400 text-lg">
                Solved
              </p>

              <Trophy
                className="text-green-400"
                size={30}
              />

            </div>

            <h2 className="text-5xl font-bold text-green-400">
              {solvedCount}
            </h2>

          </div>

          {/* NOTIFICATIONS */}

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 hover:scale-[1.03] transition duration-300 shadow-xl">

            <div className="flex justify-between items-center mb-5">

              <p className="text-gray-400 text-lg">
                Notifications
              </p>

              <Bell
                className="text-pink-400"
                size={30}
              />

            </div>

            <h2 className="text-5xl font-bold text-pink-400">
              {questions.length}
            </h2>

          </div>

        </div>

        {/* QUESTIONS */}

        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[35px] p-8 shadow-2xl">

          <div className="flex justify-between items-center mb-10">

            <div>

              <h2 className="text-4xl font-bold mb-3">

                Assigned Questions 📘

              </h2>

              <p className="text-gray-400 text-lg">

                Questions assigned by mentors

              </p>

            </div>

          </div>

          {
            questions.length === 0 ? (

              <div className="text-center py-20">

                <h2 className="text-3xl font-bold mb-4 text-gray-300">

                  No Questions Assigned Yet 🚀

                </h2>

                <p className="text-gray-500 text-lg">

                  Mentor assignments will appear here

                </p>

              </div>

            ) : (

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

                {
                  questions.map((q, index) => (

                    <div
                      key={index}
                      className="bg-black/20 border border-white/10 rounded-[30px] overflow-hidden hover:scale-[1.02] hover:border-cyan-400/30 transition duration-300 shadow-xl"
                    >

                      {
                        q.image && (

                          <img
                            src={q.image}
                            alt="question"
                            className="w-full h-[240px] object-cover"
                          />

                        )
                      }

                      <div className="p-8">

                        <div className="flex justify-between items-center mb-5">

                          <h3 className="text-3xl font-bold">

                            {q.title}

                          </h3>

                          <span className={`px-5 py-2 rounded-2xl text-sm font-bold ${
                            q.difficulty === "Easy"
                            ? "bg-green-500/20 text-green-400"
                            : q.difficulty === "Medium"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                          }`}>

                            {q.difficulty}

                          </span>

                        </div>

                        <p className="text-gray-400 leading-relaxed mb-8 whitespace-pre-wrap">

                          {q.description}

                        </p>

                        <div className="flex justify-between items-center">

                          <p className="text-cyan-400 font-semibold">

                            👨‍🏫 {q.mentorEmail}

                          </p>

                          <button
                            onClick={() =>
                              solveQuestion(q)
                            }
                            className="flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:scale-105 transition px-6 py-3 rounded-2xl font-bold shadow-xl shadow-cyan-500/20"
                          >

                            Solve

                            <ArrowRight size={20} />

                          </button>

                        </div>

                      </div>

                    </div>

                  ))
                }

              </div>

            )
          }

        </div>

      </div>

    </div>

  )

}

export default StudentDashboard
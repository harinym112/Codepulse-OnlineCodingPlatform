import { useEffect, useState } from "react"
import axios from "axios"

import {
  LayoutDashboard,
  FileCode,
  Users,
  Bell,
  PlusCircle,
  BookOpen,
  BarChart3,
  Sparkles
} from "lucide-react"

import { useNavigate } from "react-router-dom"

function MentorDashboard() {

  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [difficulty, setDifficulty] =
    useState("Easy")

  const [assignedStudent,
    setAssignedStudent] =
      useState("")

  const [image, setImage] =
    useState(null)

  const [questions, setQuestions] =
    useState([])

  const [activeTab, setActiveTab] =
    useState("dashboard")

  const mentorEmail =
    localStorage.getItem("email")

  // =========================
  // FETCH QUESTIONS
  // =========================

  useEffect(() => {

    fetchQuestions()

  }, [])

  const fetchQuestions = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/api/question/all"
      )

      setQuestions(res.data)

    } catch (err) {

      console.log(err)

    }

  }

  // =========================
  // CREATE QUESTION
  // =========================

  const createQuestion = async () => {

    try {

      let imageUrl = null

      if (image) {

        imageUrl =
          URL.createObjectURL(image)

      }

      await axios.post(
        "http://127.0.0.1:8000/api/question/create",
        {
          title,
          description,
          difficulty,
          assignedStudent,
          mentorEmail,
          image: imageUrl
        }
      )

      alert(
        "Question Created Successfully 🚀"
      )

      setTitle("")
      setDescription("")
      setDifficulty("Easy")
      setAssignedStudent("")
      setImage(null)

      fetchQuestions()

    } catch (err) {

      console.log(err)

      alert(
        "Failed to create question"
      )

    }

  }

  return (

    <div className="min-h-screen bg-[#020617] text-white flex overflow-hidden relative">

      {/* BACKGROUND GLOW */}

      <div className="absolute top-[-100px] left-[-100px] w-[350px] h-[350px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[350px] h-[350px] bg-blue-500/10 blur-[120px] rounded-full"></div>

      {/* SIDEBAR */}

      <div className="w-[280px] bg-white/5 backdrop-blur-3xl border-r border-white/10 p-8 hidden lg:flex flex-col relative z-10">

        <h1 className="text-4xl font-extrabold mb-14">

          <span className="text-cyan-400">
            Code
          </span>

          Pulse 🚀

        </h1>

        <div className="space-y-4">

          {/* DASHBOARD */}

          <div
            onClick={() =>
              setActiveTab("dashboard")
            }
            className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition duration-300 ${
              activeTab === "dashboard"
              ? "bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/20"
              : "hover:bg-white/10"
            }`}
          >

            <LayoutDashboard size={22} />

            <p className="font-semibold">
              Dashboard
            </p>

          </div>

          {/* QUESTIONS */}

          <div
            onClick={() =>
              setActiveTab("questions")
            }
            className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition duration-300 ${
              activeTab === "questions"
              ? "bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/20"
              : "hover:bg-white/10"
            }`}
          >

            <FileCode size={22} />

            <p>
              Questions
            </p>

          </div>

          {/* STUDENTS */}

          <div
            onClick={() =>
              setActiveTab("students")
            }
            className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition duration-300 ${
              activeTab === "students"
              ? "bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/20"
              : "hover:bg-white/10"
            }`}
          >

            <Users size={22} />

            <p>
              Students
            </p>

          </div>

          {/* NOTIFICATIONS */}

          <div
            onClick={() =>
              setActiveTab("notifications")
            }
            className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition duration-300 ${
              activeTab === "notifications"
              ? "bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/20"
              : "hover:bg-white/10"
            }`}
          >

            <Bell size={22} />

            <p>
              Notifications
            </p>

          </div>

          {/* ANALYTICS */}

          <div
            onClick={() =>
              setActiveTab("analytics")
            }
            className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition duration-300 ${
              activeTab === "analytics"
              ? "bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/20"
              : "hover:bg-white/10"
            }`}
          >

            <BarChart3 size={22} />

            <p>
              Analytics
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

              Mentor Workspace 👨‍🏫

            </h1>

            <p className="text-gray-400 text-lg mt-3">

              Guide students and build the next generation of coders 🚀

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

              src="https://avatar.iran.liara.run/public/boy"

              alt="mentor"

              className="w-14 h-14 rounded-full border-2 border-cyan-400 object-cover"
            />

            {/* DETAILS */}

            <div className="hidden md:block">

              <h2 className="font-bold text-lg">

                {
                  mentorEmail?.split("@")[0]
                }

              </h2>

              <p className="text-gray-400 text-sm">

                Mentor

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

                TOP MENTOR

              </div>

              <h1 className="text-6xl font-extrabold mb-5 leading-tight">

                Inspire.
                Assign.
                Mentor 🚀

              </h1>

              <p className="text-gray-300 text-xl max-w-2xl leading-relaxed">

                Create coding challenges,
                mentor students,
                and shape future developers.

              </p>

            </div>

            <button
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:scale-105 transition px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-cyan-500/30"
            >

              + New Assignment

            </button>

          </div>

        </div>

        {/* ANALYTICS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 hover:scale-[1.03] transition duration-300 shadow-xl">

            <p className="text-gray-400 mb-3">
              Questions Created
            </p>

            <h2 className="text-5xl font-bold text-cyan-400">
              {questions.length}
            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 hover:scale-[1.03] transition duration-300 shadow-xl">

            <p className="text-gray-400 mb-3">
              Students Mentored
            </p>

            <h2 className="text-5xl font-bold text-green-400">

              {
                new Set(
                  questions.map(
                    (q) => q.assignedStudent
                  )
                ).size
              }

            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 hover:scale-[1.03] transition duration-300 shadow-xl">

            <p className="text-gray-400 mb-3">
              Active Problems
            </p>

            <h2 className="text-5xl font-bold text-pink-400">
              {questions.length}
            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 hover:scale-[1.03] transition duration-300 shadow-xl">

            <p className="text-gray-400 mb-3">
              Mentor Score
            </p>

            <h2 className="text-5xl font-bold text-yellow-400">
              98%
            </h2>

          </div>

        </div>

        {/* CREATE QUESTION */}

        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 mb-10 shadow-2xl">

          <div className="flex items-center gap-4 mb-8">

            <PlusCircle
              size={32}
              className="text-cyan-400"
            />

            <h2 className="text-4xl font-bold">
              Create Assignment
            </h2>

          </div>

          <input
            type="text"
            placeholder="Question Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full p-5 rounded-2xl bg-black/30 border border-white/10 mb-5 outline-none focus:border-cyan-400 transition"
          />

          <textarea
            placeholder="Question Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="w-full h-40 p-5 rounded-2xl bg-black/30 border border-white/10 mb-5 outline-none resize-none focus:border-cyan-400 transition"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">

            <select
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value)
              }
              className="p-5 rounded-2xl bg-black/30 border border-white/10 outline-none"
            >

              <option>
                Easy
              </option>

              <option>
                Medium
              </option>

              <option>
                Hard
              </option>

            </select>

            <input
              type="email"
              placeholder="Assign Student Email"
              value={assignedStudent}
              onChange={(e) =>
                setAssignedStudent(e.target.value)
              }
              className="p-5 rounded-2xl bg-black/30 border border-white/10 outline-none"
            />

            <div className="bg-black/30 border border-white/10 rounded-2xl p-4 flex items-center justify-between">

              <div>

                <p className="font-semibold">
                  Upload Image
                </p>

                <p className="text-sm text-gray-400">
                  Optional graph / diagram
                </p>

              </div>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setImage(
                    e.target.files[0]
                  )
                }
                className="text-sm"
              />

            </div>

          </div>

          <button
            onClick={createQuestion}
            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:scale-105 transition px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-green-500/30"
          >

            Create Question 🚀

          </button>

        </div>

        {/* QUESTION LIBRARY */}

        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl">

          <div className="flex items-center gap-4 mb-8">

            <BookOpen
              size={32}
              className="text-cyan-400"
            />

            <h2 className="text-4xl font-bold">
              Question Library
            </h2>

          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            {
              questions.map((q, index) => (

                <div
                  key={index}
                  className="bg-black/20 border border-white/10 rounded-3xl overflow-hidden hover:scale-[1.02] hover:border-cyan-400/30 transition duration-300"
                >

                  {
                    q.image && (

                      <img
                        src={q.image}
                        alt="question"
                        className="w-full h-[220px] object-cover"
                      />

                    )
                  }

                  <div className="p-6">

                    <div className="flex justify-between items-center mb-4">

                      <h3 className="text-2xl font-bold">
                        {q.title}
                      </h3>

                      <span className={`px-4 py-2 rounded-xl text-sm font-bold ${
                        q.difficulty === "Easy"
                        ? "bg-green-500/20 text-green-400"
                        : q.difficulty === "Medium"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                      }`}>

                        {q.difficulty}

                      </span>

                    </div>

                    <p className="text-gray-400 mb-6 whitespace-pre-wrap">
                      {q.description}
                    </p>

                    <div className="flex justify-between items-center">

                      <p className="text-cyan-400">
                        👨‍🎓 {q.assignedStudent}
                      </p>

                      <button className="bg-white/10 hover:bg-white/20 transition px-5 py-2 rounded-xl">
                        View
                      </button>

                    </div>

                  </div>

                </div>

              ))
            }

          </div>

        </div>

      </div>

    </div>

  )

}

export default MentorDashboard
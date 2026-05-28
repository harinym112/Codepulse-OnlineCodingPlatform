import { useEffect, useState } from "react"

import {
  Trophy,
  Flame,
  Code2,
  Medal,
  BookOpen,
  Star,
  Activity,
  Users,
  Brain,
  CheckCircle2
} from "lucide-react"

function Profile() {

  const [role, setRole] =
    useState("student")

  const [email, setEmail] =
    useState("")

  const [solvedCount,
    setSolvedCount] =
      useState(0)

  const [streak, setStreak] =
    useState(0)

  useEffect(() => {

    const storedRole =
      localStorage.getItem("role")

    const storedEmail =
      localStorage.getItem("email")

    const solved =
      Number(
        localStorage.getItem(
          "solvedCount"
        )
      ) || 0

    const currentStreak =
      Number(
        localStorage.getItem(
          "streak"
        )
      ) || 1

    setRole(storedRole)

    setEmail(storedEmail)

    setSolvedCount(solved)

    setStreak(currentStreak)

  }, [])

  // =========================
  // ACHIEVEMENTS
  // =========================

  const achievements = [

    "🚀 Beginner Coder",

    "🔥 Consistency Master",

    "🏆 Problem Solver",

    "💎 CodePulse Explorer"

  ]

  // =========================
  // MENTOR STUDENTS
  // =========================

  const mentorStudents = [

    {
      name: "Hari",
      streak: 12,
      solved: 45
    },

    {
      name: "Akash",
      streak: 7,
      solved: 31
    },

    {
      name: "Priya",
      streak: 18,
      solved: 60
    }

  ]

  // =========================
  // MENTOR ACTIVITIES
  // =========================

  const mentorActivities = [

    "🚀 Assigned Binary Search Problem",

    "🔥 Reviewed DP Submission",

    "📘 Posted Graph Challenge",

    "🏆 Helped students in recursion"

  ]

  return (

    <div className="min-h-screen bg-[#050816] text-white relative overflow-hidden">

      {/* BACKGROUND GLOW */}

      <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] bg-pink-500/10 blur-[120px] rounded-full"></div>

      {/* MAIN */}

      <div className="relative z-10 p-8">

        {/* PROFILE HEADER */}

        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8 shadow-2xl">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

            {/* LEFT */}

            <div className="flex items-center gap-6">

              {/* AVATAR */}

              <img

                src={
                  role === "mentor"

                  ? "https://avatar.iran.liara.run/public/boy"

                  : `https://avatar.iran.liara.run/public/${Math.floor(Math.random() * 70)}`
                }

                alt="avatar"

                className="w-32 h-32 rounded-full border-4 border-cyan-400 shadow-2xl shadow-cyan-500/20 bg-white object-cover hover:scale-105 transition duration-300"
              />

              {/* DETAILS */}

              <div>

                <h1 className="text-5xl font-extrabold">

                  {email?.split("@")[0]}

                </h1>

                <p className="text-gray-400 text-lg mt-2">

                  {
                    role === "mentor"
                    ? "CodePulse Mentor 🚀"
                    : "CodePulse Student 🚀"
                  }

                </p>

                {/* BIO */}

                <p className="text-gray-500 mt-4 max-w-xl leading-relaxed">

                  {
                    role === "mentor"

                    ? "Passionate about mentoring students and helping them crack coding interviews 🚀"

                    : "Passionate coder building consistency and solving real-world problems 🚀"
                  }

                </p>

                {/* BADGES */}

                <div className="flex flex-wrap gap-3 mt-5">

                  <div className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-bold">

                    ACTIVE CODER

                  </div>

                  {
                    role === "mentor" && (

                      <>
                        <div className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold">

                          DSA Expert

                        </div>

                        <div className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-sm font-bold">

                          Interview Coach

                        </div>
                      </>

                    )
                  }

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div className="grid grid-cols-2 gap-5">

              {/* SOLVED / POSTED */}

              <div className="bg-black/30 border border-white/10 rounded-3xl p-6 w-[180px] hover:scale-105 transition duration-300">

                <div className="flex items-center gap-3 mb-3">

                  <Code2
                    className="text-cyan-400"
                  />

                  <h2 className="font-bold">

                    {
                      role === "mentor"
                      ? "Questions"
                      : "Solved"
                    }

                  </h2>

                </div>

                <h1 className="text-4xl font-extrabold text-cyan-400">

                  {
                    role === "mentor"
                    ? 24
                    : solvedCount
                  }

                </h1>

              </div>

              {/* STREAK */}

              <div className="bg-black/30 border border-white/10 rounded-3xl p-6 w-[180px] hover:scale-105 transition duration-300">

                <div className="flex items-center gap-3 mb-3">

                  <Flame
                    className="text-orange-400"
                  />

                  <h2 className="font-bold">

                    Streak

                  </h2>

                </div>

                <h1 className="text-4xl font-extrabold text-orange-400">

                  {streak}

                </h1>

              </div>

            </div>

          </div>

        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

          {/* CARD 1 */}

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 hover:scale-105 transition duration-300">

            <div className="flex items-center gap-3 mb-4">

              <BookOpen className="text-pink-400" />

              <h2 className="text-xl font-bold">

                {
                  role === "mentor"
                  ? "Assignments"
                  : "Submissions"
                }

              </h2>

            </div>

            <h1 className="text-5xl font-extrabold">

              {
                role === "mentor"
                ? 58
                : solvedCount * 2
              }

            </h1>

          </div>

          {/* CARD 2 */}

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 hover:scale-105 transition duration-300">

            <div className="flex items-center gap-3 mb-4">

              <Trophy className="text-yellow-400" />

              <h2 className="text-xl font-bold">

                Achievements

              </h2>

            </div>

            <h1 className="text-5xl font-extrabold">

              {achievements.length}

            </h1>

          </div>

          {/* CARD 3 */}

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 hover:scale-105 transition duration-300">

            <div className="flex items-center gap-3 mb-4">

              <Users className="text-green-400" />

              <h2 className="text-xl font-bold">

                {
                  role === "mentor"
                  ? "Students"
                  : "Rank"
                }

              </h2>

            </div>

            <h1 className="text-5xl font-extrabold">

              {
                role === "mentor"
                ? mentorStudents.length
                : "Bronze"
              }

            </h1>

          </div>

          {/* CARD 4 */}

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 hover:scale-105 transition duration-300">

            <div className="flex items-center gap-3 mb-4">

              <Activity className="text-cyan-400" />

              <h2 className="text-xl font-bold">

                Activity

              </h2>

            </div>

            <h1 className="text-5xl font-extrabold">

              Active

            </h1>

          </div>

        </div>

        {/* MENTOR SECTION */}

        {
          role === "mentor" && (

            <>

              {/* STUDENTS */}

              <div className="mt-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8">

                <div className="flex items-center gap-3 mb-8">

                  <Users className="text-cyan-400" />

                  <h1 className="text-3xl font-bold">

                    Students Under You

                  </h1>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                  {
                    mentorStudents.map((student, index) => (

                      <div
                        key={index}
                        className="bg-black/30 border border-white/10 rounded-3xl p-6 hover:scale-[1.02] transition duration-300"
                      >

                        <div className="flex items-center gap-4 mb-5">

                          <img
                            src={`https://avatar.iran.liara.run/public/${index + 20}`}
                            alt="student"
                            className="w-16 h-16 rounded-full border-2 border-cyan-400"
                          />

                          <div>

                            <h2 className="text-2xl font-bold">

                              {student.name}

                            </h2>

                            <p className="text-gray-400">

                              Active Student

                            </p>

                          </div>

                        </div>

                        <div className="space-y-3">

                          <div className="flex justify-between">

                            <p className="text-gray-400">

                              🔥 Streak

                            </p>

                            <p className="font-bold text-orange-400">

                              {student.streak}
                            </p>

                          </div>

                          <div className="flex justify-between">

                            <p className="text-gray-400">

                              🏆 Solved

                            </p>

                            <p className="font-bold text-cyan-400">

                              {student.solved}
                            </p>

                          </div>

                        </div>

                      </div>

                    ))
                  }

                </div>

              </div>

              {/* MENTOR ACTIVITY */}

              <div className="mt-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8">

                <div className="flex items-center gap-3 mb-8">

                  <Brain className="text-pink-400" />

                  <h1 className="text-3xl font-bold">

                    Mentor Activity

                  </h1>

                </div>

                <div className="space-y-5">

                  {
                    mentorActivities.map((activity, index) => (

                      <div
                        key={index}
                        className="bg-black/30 border border-white/10 rounded-2xl p-5 flex items-center gap-4 hover:scale-[1.01] transition duration-300"
                      >

                        <CheckCircle2
                          className="text-cyan-400"
                        />

                        <p className="text-lg">

                          {activity}

                        </p>

                      </div>

                    ))
                  }

                </div>

              </div>

            </>

          )
        }

        {/* STUDENT ACHIEVEMENTS */}

        {
          role !== "mentor" && (

            <div className="mt-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8">

              <div className="flex items-center gap-3 mb-8">

                <Star className="text-yellow-400" />

                <h1 className="text-3xl font-bold">

                  Achievements

                </h1>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {
                  achievements.map(
                    (achievement, index) => (

                      <div
                        key={index}
                        className="bg-black/30 border border-white/10 rounded-2xl p-5 hover:scale-[1.02] transition duration-300"
                      >

                        <h2 className="text-xl font-semibold">

                          {achievement}

                        </h2>

                      </div>

                    )
                  )
                }

              </div>

            </div>

          )
        }

      </div>

    </div>

  )

}

export default Profile
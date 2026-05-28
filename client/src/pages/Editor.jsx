import {
  useState,
  useEffect
} from "react"

import Editor from "@monaco-editor/react"

import axios from "axios"

import {
  Play,
  Send,
  Terminal,
  Code2,
  Sparkles,
  BookOpen,
  Activity
} from "lucide-react"

function CodeEditor() {

  // =========================
  // STATES
  // =========================

  const [language, setLanguage] =
    useState("python")

  const [code, setCode] =
    useState(
`print("Welcome Guys!! Let's Code here")`
    )

  const [output, setOutput] =
    useState("")

  const [loading, setLoading] =
    useState(false)

  const [input, setInput] =
    useState("")

  const [currentQuestion,
    setCurrentQuestion] =
      useState(null)

  // =========================
  // LOAD QUESTION
  // =========================

  useEffect(() => {

    const storedQuestion =
      localStorage.getItem(
        "currentQuestion"
      )

    if (storedQuestion) {

      setCurrentQuestion(
        JSON.parse(storedQuestion)
      )

    }

  }, [])

  // =========================
  // LANGUAGE TEMPLATES
  // =========================

  const languageTemplates = {

    python:
`print("Comeon Guys!! Let's code here")`,

    c:
`#include <stdio.h>

int main() {

    int a, b;

    scanf("%d %d", &a, &b);

    printf("Sum = %d", a + b);

    return 0;
}`,

    cpp:
`#include <iostream>

using namespace std;

int main() {

    int a, b;

    cin >> a >> b;

    cout << "Sum = " << a + b;

    return 0;
}`,

    java:
`import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();

        int b = sc.nextInt();

        System.out.println("Sum = " + (a + b));

    }

}`

  }

  // =========================
  // CHANGE LANGUAGE
  // =========================

  const handleLanguageChange =
  (lang) => {

    setLanguage(lang)

    setCode(
      languageTemplates[lang]
    )

    setOutput("")
    setInput("")

  }

  // =========================
  // RUN CODE
  // =========================

  const runCode = async () => {

    try {

      setLoading(true)

      setOutput("")

      const res = await axios.post(
        "http://127.0.0.1:8000/api/code/run",
        {
          code,
          language,
          input
        }
      )

      if (res.data.error) {

        setOutput(
          res.data.error
        )

      } else {

        setOutput(
          res.data.output
        )

      }

    } catch (err) {

      console.log(err)

      setOutput(
        "Error running code"
      )

    } finally {

      setLoading(false)

    }

  }

  // =========================
  // SUBMIT SOLUTION
  // =========================

  const submitSolution = async () => {

    try {

      const studentEmail =
        localStorage.getItem(
          "email"
        )

      await axios.post(
        "http://127.0.0.1:8000/api/submission/create",
        {
          studentEmail,

          questionTitle:
            currentQuestion?.title ||
            "Practice Session",

          code,
          language
        }
      )

      alert(
        "Solution Submitted 🚀"
      )

    } catch (err) {

      console.log(err)

      alert(
        "Submission Failed"
      )

    }

  }

  return (

    <div className="min-h-screen bg-[#050816] text-white overflow-hidden relative">

      {/* BACKGROUND GLOW */}

      <div className="absolute top-[-200px] left-[-150px] w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-150px] w-[500px] h-[500px] bg-pink-500/10 blur-[150px] rounded-full"></div>

      {/* TOP NAVBAR */}

      <div className="relative z-10 h-[85px] border-b border-white/10 bg-[#0b1120]/70 backdrop-blur-2xl flex justify-between items-center px-8">

        {/* LEFT */}

        <div className="flex items-center gap-4">

          <div className="p-4 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 shadow-lg shadow-cyan-500/10">

            <Code2
              className="text-cyan-400"
              size={30}
            />

          </div>

          <div>

            <h1 className="text-4xl font-extrabold tracking-wide">

              CodePulse IDE

            </h1>

            <p className="text-sm text-gray-400 mt-1">

              {
                currentQuestion
                ? "Mentor Assigned Problem 🚀"
                : "Practice • Build • Solve 🚀"
              }

            </p>

            <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">

              CODEPULSE PRO IDE

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-4">

          {/* LIVE STATUS */}

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-green-500/10 border border-green-500/20">

            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>

            <span className="text-sm text-green-400 font-semibold">

              Live

            </span>

          </div>

          {/* LANGUAGE */}

          <select
            value={language}
            onChange={(e) =>
              handleLanguageChange(
                e.target.value
              )
            }
            className="bg-[#111827]/80 border border-white/10 px-5 py-3 rounded-2xl outline-none text-white backdrop-blur-xl"
          >

            <option value="python">
              Python
            </option>

            <option value="c">
              C
            </option>

            <option value="cpp">
              C++
            </option>

            <option value="java">
              Java
            </option>

          </select>

          {/* RUN */}

          <button
            onClick={runCode}
            disabled={loading}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition duration-300 ${
              loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600 hover:scale-105 shadow-lg shadow-green-500/20"
            }`}
          >

            <Play size={18} />

            {
              loading
              ? "Running..."
              : "Run Code"
            }

          </button>

          {/* SUBMIT */}

          <button
            onClick={submitSolution}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold bg-gradient-to-r from-pink-500 to-cyan-500 hover:scale-105 transition duration-300 shadow-xl shadow-cyan-500/20"
          >

            <Send size={18} />

            Submit

          </button>

        </div>

      </div>

      {/* CONDITIONAL LAYOUT */}

      <div className={`relative z-10 grid ${
        currentQuestion
        ? "grid-cols-1 lg:grid-cols-[450px_1fr]"
        : "grid-cols-1"
      } h-[calc(100vh-85px)]`}>

        {/* QUESTION PANEL */}

        {
          currentQuestion && (

            <div className="border-r border-white/10 bg-white/5 backdrop-blur-2xl overflow-y-auto">

              <div className="p-8">

                {/* HEADER */}

                <div className="flex items-center gap-4 mb-8">

                  <div className="p-4 rounded-3xl bg-cyan-500/10 border border-cyan-500/20">

                    <BookOpen
                      className="text-cyan-400"
                    />

                  </div>

                  <div>

                    <h2 className="text-3xl font-bold">

                      {currentQuestion.title}

                    </h2>

                    <div className="mt-3">

                      <span className={`px-4 py-1 rounded-xl text-sm font-bold ${
                        currentQuestion.difficulty === "Easy"
                        ? "bg-green-500/20 text-green-400"
                        : currentQuestion.difficulty === "Medium"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                      }`}>

                        {
                          currentQuestion.difficulty
                        }

                      </span>

                    </div>

                  </div>

                </div>

                {/* DESCRIPTION */}

                <div className="bg-black/20 border border-white/10 rounded-3xl p-6 shadow-2xl">

                  <h3 className="text-2xl font-bold mb-5">

                    Problem Description

                  </h3>

                  <p className="text-gray-300 whitespace-pre-wrap leading-8">

                    {
                      currentQuestion.description
                    }

                  </p>

                </div>

                {/* IMAGE */}

                {
                  currentQuestion.image && (

                    <div className="mt-8">

                      <img
                        src={currentQuestion.image}
                        alt="question"
                        className="rounded-3xl border border-white/10 shadow-2xl hover:scale-[1.02] transition duration-300"
                      />

                    </div>

                  )
                }

              </div>

            </div>

          )
        }

        {/* RIGHT SIDE */}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px]">

          {/* EDITOR */}

          <div className="flex flex-col bg-[#0a0f1f]/80 backdrop-blur-xl transition duration-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.08)]">

            {/* MINI BAR */}

            <div className="h-[60px] border-b border-white/10 bg-[#111827]/70 backdrop-blur-xl flex items-center justify-between px-6">

              <div className="flex items-center gap-3">

                <div className="w-3 h-3 rounded-full bg-red-500"></div>

                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>

                <div className="w-3 h-3 rounded-full bg-green-500"></div>

              </div>

              <div className="px-4 py-1 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300">

                main.{language}

              </div>

              <div className="flex items-center gap-2 text-cyan-400 text-sm">

                <Activity size={16} />

                Active Session

              </div>

            </div>

            {/* MONACO */}

            <div className="flex-1 overflow-hidden">

              <Editor
                height="100%"
                language={
                  language === "cpp"
                  ? "cpp"
                  : language
                }
                value={code}
                onChange={(value) =>
                  setCode(value)
                }
                theme="vs-dark"
                options={{
                  fontSize: 16,
                  minimap: {
                    enabled: false
                  },
                  smoothScrolling: true,
                  fontFamily:
                    "'Fira Code', monospace",
                  padding: {
                    top: 20
                  }
                }}
              />

            </div>

          </div>

          {/* OUTPUT PANEL */}

          <div className="border-l border-white/10 bg-white/5 backdrop-blur-2xl flex flex-col">

            {/* INPUT */}

            <div className="p-5 border-b border-white/10">

              <div className="flex items-center gap-3 mb-4">

                <Terminal
                  className="text-cyan-400"
                  size={22}
                />

                <h2 className="text-xl font-bold">

                  Custom Input

                </h2>

              </div>

              <textarea
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                placeholder="Enter test cases..."
                className="w-full h-[220px] bg-black/40 border border-white/10 rounded-2xl p-4 outline-none resize-none text-gray-300 focus:border-cyan-500 transition"
              />

            </div>

            {/* OUTPUT */}

            <div className="flex-1 p-5 overflow-auto">

              <div className="flex items-center gap-3 mb-4">

                <Sparkles
                  className="text-green-400"
                  size={22}
                />

                <h2 className="text-xl font-bold">

                  Output

                </h2>

              </div>

              <div className="bg-black/40 border border-white/10 rounded-2xl p-5 min-h-[300px] overflow-auto shadow-inner">

                <pre className="text-green-400 whitespace-pre-wrap font-mono">

                  {
                    output ||
                    "🚀 Execute your code to see the output here..."
                  }

                </pre>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}

export default CodeEditor
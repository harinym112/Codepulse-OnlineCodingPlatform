import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import Home from "./pages/Home"

import Login from "./pages/Login"

import Register from "./pages/Register"

import Dashboard from "./pages/StudentDashboard"

import MentorDashboard from "./pages/MentorDashboard"

import CodeEditor from "./pages/Editor"

import Profile from "./pages/Profile"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* REGISTER */}

        <Route
          path="/register"
          element={<Register />}
        />

        {/* STUDENT DASHBOARD */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* MENTOR DASHBOARD */}

        <Route
          path="/mentor-dashboard"
          element={<MentorDashboard />}
        />

        {/* CODE EDITOR */}

        <Route
          path="/editor"
          element={<CodeEditor />}
        />
        <Route
          path="/profile"
          element={<Profile />}
        />

      </Routes>

    </BrowserRouter>

  )

}

export default App
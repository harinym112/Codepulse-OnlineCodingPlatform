# 💻 CodePulse — Online Coding Platform

> A full-stack collaborative coding platform for mentors and students — assign coding problems, write and run code live in the browser, and track submissions.

**Stack:** React · Vite · Tailwind CSS · FastAPI · MongoDB · Monaco Editor

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Contributing](#contributing)

---

## Features

- 👨‍🏫 **Mentor Dashboard** — Create and assign coding questions to specific students
- 👨‍🎓 **Student Dashboard** — View assigned questions and jump straight into the editor
- 🖊️ **Live Code Editor** — Monaco Editor (VS Code-powered) with multi-language support
- ▶️ **Code Execution** — Run Python, C, C++, and Java code directly in the browser
- 📬 **Submissions** — Students submit solutions; submissions are tracked per student
- 🔐 **Role-based Auth** — Separate login flows for Mentor and Student roles with JWT
- 📱 **Responsive UI** — Works on desktop and mobile

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS, React Router |
| **Code Editor** | Monaco Editor (`@monaco-editor/react`) |
| **Backend** | FastAPI (Python) |
| **Database** | MongoDB |
| **Auth** | JWT (`python-jose`), bcrypt password hashing |
| **HTTP Client** | Axios |

---

## Project Structure

```
CODEPULSE/
├── client/                         # React frontend
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx            # Landing page
│   │   │   ├── Login.jsx           # Login (Mentor / Student)
│   │   │   ├── Register.jsx        # Registration
│   │   │   ├── Editor.jsx          # Code editor + runner
│   │   │   ├── MentorDashboard.jsx # Create & assign questions
│   │   │   ├── StudentDashboard.jsx# View assigned questions
│   │   │   └── profile.jsx         # User profile
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/                         # FastAPI backend
│   ├── app/
│   │   ├── database/
│   │   │   └── db.py               # MongoDB connection
│   │   ├── middleware/
│   │   │   └── auth_middleware.py  # JWT verification
│   │   ├── models/
│   │   │   ├── user_model.py
│   │   │   ├── question_model.py
│   │   │   └── submission_model.py
│   │   ├── routes/
│   │   │   ├── auth.py             # Register, Login, Profile
│   │   │   ├── code.py             # Code execution engine
│   │   │   ├── question.py         # CRUD for questions
│   │   │   └── submission.py       # Student submissions
│   │   ├── schemas/
│   │   │   ├── user_schema.py
│   │   │   ├── question_schema.py
│   │   │   └── submission_schema.py
│   │   ├── utils/
│   │   │   ├── hash.py             # bcrypt helpers
│   │   │   └── jwt_handler.py      # Token creation
│   │   └── main.py                 # FastAPI app entry point
│   └── requirements.txt
```

---

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.10+
- MongoDB running locally (or MongoDB Atlas URI)
- GCC / G++ / Java installed on the server (for C, C++, Java execution)

---

### 1. Backend Setup

```bash
cd server

# Create and activate virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn app.main:app --reload
```

Backend runs on [http://localhost:8000](http://localhost:8000)

---

### 2. Frontend Setup

```bash
cd client

npm install
npm run dev
```

Frontend runs on [http://localhost:5173](http://localhost:5173)

---

## API Endpoints

### Auth — `/api/auth`

| Method | Route | Description |
|---|---|---|
| POST | `/register` | Register a new user (mentor or student) |
| POST | `/login` | Login and receive JWT token |
| GET | `/profile` | Get current user profile (protected) |

### Code — `/api/code`

| Method | Route | Description |
|---|---|---|
| POST | `/run` | Execute code (Python, C, C++, Java) |

### Questions — `/api/question`

| Method | Route | Description |
|---|---|---|
| POST | `/create` | Create a new question (mentor) |
| GET | `/all` | Get all questions |
| GET | `/student/{email}` | Get questions assigned to a student |

### Submissions — `/api/submission`

| Method | Route | Description |
|---|---|---|
| POST | `/create` | Submit a solution |
| GET | `/student/{email}` | Get all submissions by a student |

---

## Environment Variables

Create a `.env` file inside `server/` with:

```env
MONGO_URI=mongodb://localhost:27017/codepulse
SECRET_KEY=your_secret_key_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

> ⚠️ Never commit your `.env` file. It is listed in `.gitignore`.

---

## Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## License

MIT License — see [LICENSE](LICENSE) for details.

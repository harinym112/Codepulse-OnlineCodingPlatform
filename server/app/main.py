from fastapi import FastAPI
from app.database.db import db
from app.routes.auth import router as auth_router
from fastapi.middleware.cors import CORSMiddleware
from app.routes.code import router as code_router
from app.routes.submission import router as submission_router
from app.routes.question import router as question_router

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_router, prefix="/api/auth")
app.include_router(
    submission_router,
    prefix="/api/submission"
)
app.include_router(
    code_router,
    prefix="/api/code"
)
app.include_router(
    question_router,
    prefix="/api/question"
)

@app.get("/")
async def home():
    return {
        "message": "CodePulse Running Successfully"
    }

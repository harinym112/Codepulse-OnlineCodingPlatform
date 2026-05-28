from fastapi import APIRouter

from app.schemas.question_schema import Question

from app.models.question_model import (
    questions_collection
)

router = APIRouter()


# =========================
# CREATE QUESTION
# =========================

@router.post("/create")

def create_question(data: Question):

    question = data.dict()

    questions_collection.insert_one(
        question
    )

    return {
        "message": "Question Created Successfully"
    }


# =========================
# GET ALL QUESTIONS
# =========================

@router.get("/all")

def get_questions():

    questions = list(

        questions_collection.find(
            {},
            {
                "_id": 0
            }
        )

    )

    return questions


# =========================
# GET QUESTIONS FOR STUDENT
# =========================

@router.get("/student/{email}")

def get_student_questions(email: str):

    questions = list(

        questions_collection.find(
            {
                "assignedStudent": email
            },
            {
                "_id": 0
            }
        )

    )

    return questions
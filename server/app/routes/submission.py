from fastapi import APIRouter

from app.models.submission_model import (
    submissions_collection
)

from datetime import datetime

router = APIRouter()


# =========================
# CREATE SUBMISSION
# =========================

@router.post("/create")

def create_submission(data: dict):

    submission = {

        "studentEmail":
            data["studentEmail"],

        "questionTitle":
            data["questionTitle"],

        "code":
            data["code"],

        "language":
            data["language"],

        "status":
            "Solved",

        "submittedAt":
            datetime.now()
            .strftime(
                "%d-%m-%Y %H:%M"
            )
    }

    submissions_collection.insert_one(
        submission
    )

    return {
        "message":
            "Submission Added"
    }


# =========================
# GET STUDENT SUBMISSIONS
# =========================

@router.get("/student/{email}")

def get_student_submissions(
    email: str
):

    submissions = list(

        submissions_collection.find(
            {
                "studentEmail": email
            },
            {
                "_id": 0
            }
        )

    )

    return submissions
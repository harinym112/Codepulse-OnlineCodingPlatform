from pydantic import BaseModel

class Submission(BaseModel):

    studentId: str
    language: str
    code: str
    output: str
    status: str
from pydantic import BaseModel
from typing import Optional

class Question(BaseModel):

    title: str
    description: str
    difficulty: str

    assignedStudent: str

    mentorEmail: str

    image: Optional[str] = None
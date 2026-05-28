from pydantic import BaseModel


class UserRegister(BaseModel):

    username: str
    email: str
    password: str
    role: str


class UserLogin(BaseModel):

    email: str
    password: str
    role: str

class CodeRequest(BaseModel):

    code: str
    language: str
    input: str = ""
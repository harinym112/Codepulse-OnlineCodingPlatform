from fastapi import Header, HTTPException
from jose import jwt, JWTError

SECRET_KEY = "codepulse_secret_key"
ALGORITHM = "HS256"

def verify_token(
    authorization: str = Header(None)
):

    if authorization is None:
        raise HTTPException(
            status_code=401,
            detail="Token missing"
        )

    try:

        payload = jwt.decode(
            authorization,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        return payload

    except JWTError:

        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )
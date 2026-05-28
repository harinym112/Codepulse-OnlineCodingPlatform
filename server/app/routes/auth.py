from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from app.middleware.auth_middleware import verify_token

from app.utils.jwt_handler import create_access_token

from app.schemas.user_schema import (
    UserRegister,
    UserLogin
)

from app.models.user_model import users_collection

from app.utils.hash import (
    hash_password,
    verify_password
)

router = APIRouter()


# =========================
# REGISTER
# =========================

@router.post("/register")

async def register(user: UserRegister):

    existing_user = users_collection.find_one({
        "email": user.email
    })

    if existing_user:

        raise HTTPException(
            status_code=400,
            detail="User already exists"
        )

    user_dict = user.dict()

    hashed_password = hash_password(
        user.password
    )

    user_dict["password"] = hashed_password

    users_collection.insert_one(
        user_dict
    )

    return {
        "message": "User Registered Successfully"
    }


# =========================
# LOGIN
# =========================

@router.post("/login")

def login(user: UserLogin):

    existing_user = users_collection.find_one({
        "email": user.email
    })

    # USER NOT FOUND

    if not existing_user:

        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    # PASSWORD CHECK

    valid_password = verify_password(
        user.password,
        existing_user["password"]
    )

    if not valid_password:

        raise HTTPException(
            status_code=401,
            detail="Invalid password"
        )

    # ROLE CHECK

    if user.role != existing_user["role"]:

        raise HTTPException(
            status_code=401,
            detail="Invalid role selected"
        )

    # CREATE TOKEN

    token = create_access_token(
        {
            "id": str(existing_user["_id"]),
            "email": existing_user["email"],
            "role": existing_user["role"]
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": existing_user["role"]
    }


# =========================
# PROFILE (PROTECTED)
# =========================

@router.get("/profile")

def profile(
    user_data = Depends(verify_token)
):

    return {
        "message": "Protected route accessed",
        "user": user_data
    }
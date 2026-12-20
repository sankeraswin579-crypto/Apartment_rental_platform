from fastapi import APIRouter, HTTPException, Depends
from ..db import db
from ..schemas import RegisterIn, LoginIn
from ..security import hash_password, verify_password, create_access_token
from ..deps import current_user
from datetime import datetime, timezone

router = APIRouter()

def public_user(user):
    return {"id": str(user["_id"]), "name": user["name"], "email": user["email"], "role": user["role"]}

@router.post("/register", status_code=201)
async def register(data: RegisterIn):
    email = data.email.lower()
    if await db.users.find_one({"email": email}):
        raise HTTPException(status_code=409, detail="Email already registered")
    doc = {"name": data.name, "email": email, "password_hash": hash_password(data.password),
           "role": data.role, "is_active": True, "created_at": datetime.now(timezone.utc)}
    result = await db.users.insert_one(doc)
    doc["_id"] = result.inserted_id
    return {"user": public_user(doc), "access_token": create_access_token(str(result.inserted_id)), "token_type": "bearer"}

@router.post("/login")
async def login(data: LoginIn):
    user = await db.users.find_one({"email": data.email.lower()})
    # Same response for unknown email and wrong password.
    if not user or not verify_password(data.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return {"user": public_user(user), "access_token": create_access_token(str(user["_id"])), "token_type": "bearer"}

@router.get("/me")
async def me(user=Depends(current_user)):
    return public_user(user)

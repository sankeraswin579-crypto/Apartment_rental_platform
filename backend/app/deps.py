from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from bson import ObjectId
from .db import db
from .security import decode_token

bearer = HTTPBearer(auto_error=False)

async def current_user(credentials: HTTPAuthorizationCredentials = Depends(bearer)):
    if not credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    payload = decode_token(credentials.credentials)
    if not payload or not payload.get("sub"):
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    try:
        user = await db.users.find_one({"_id": ObjectId(payload["sub"]), "is_active": True})
    except Exception:
        user = None
    if not user:
        raise HTTPException(status_code=401, detail="User no longer exists")
    return user

def require_role(role: str):
    async def checker(user=Depends(current_user)):
        if user["role"] != role:
            raise HTTPException(status_code=403, detail="Insufficient permissions")
        return user
    return checker

def oid(value):
    try:
        return ObjectId(value)
    except Exception:
        raise HTTPException(status_code=404, detail="Resource not found")

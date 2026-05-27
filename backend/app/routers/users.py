from fastapi import APIRouter, Depends, HTTPException
from app.models import UserResponse
from app.utils.security import get_current_user

router = APIRouter()

@router.get("/me", response_model=UserResponse)
async def read_current_user(current_user=Depends(get_current_user)):
    return current_user

@router.put("/me")
async def update_profile(full_name: str, current_user=Depends(get_current_user)):
    from app.database import db
    await db.users.update_one({"email": current_user.email}, {"$set": {"full_name": full_name}})
    return {"message": "Profile updated successfully."}

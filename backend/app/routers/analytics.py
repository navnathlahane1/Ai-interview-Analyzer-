from fastapi import APIRouter, Depends
from app.utils.security import get_current_user
from app.database import db

router = APIRouter()

@router.get("/dashboard")
async def dashboard_summary(current_user=Depends(get_current_user)):
    total_interviews = await db.interviews.count_documents({"user_id": current_user.id})
    latest = await db.interviews.find_one({"user_id": current_user.id}, sort=[("created_at", -1)])
    latest_score = latest["overall_score"] if latest else 0
    return {
        "total_interviews": total_interviews,
        "latest_score": latest_score,
        "recommendation": "Keep practicing technical and behavioral questions.",
    }

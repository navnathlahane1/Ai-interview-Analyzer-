from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, status, Form
from typing import List, Optional
from app.utils.security import get_current_user
from app.database import db
from app.services.nlp import analyze_transcript
from app.services.speech import analyze_audio
from app.services.vision import analyze_video
from app.services.scoring import build_scores
from app.services.feedback import generate_feedback
from datetime import datetime
from bson import ObjectId
import uuid

router = APIRouter()

@router.post("/upload")
async def upload_interview(
    title: str = Form(...),
    language: str = Form("en"),
    audio_file: Optional[UploadFile] = File(None),
    video_file: Optional[UploadFile] = File(None),
    current_user=Depends(get_current_user),
):
    if not audio_file and not video_file:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Upload audio or video file.")

    record_id = str(uuid.uuid4())
    audio_path = None
    video_path = None

    if audio_file:
        audio_path = f"uploads/{record_id}_{audio_file.filename}"
        with open(audio_path, "wb") as f:
            f.write(await audio_file.read())

    if video_file:
        video_path = f"uploads/{record_id}_{video_file.filename}"
        with open(video_path, "wb") as f:
            f.write(await video_file.read())

    transcript = ""
    audio_metrics = {}
    vision_metrics = {}

    if audio_path:
        audio_metrics = await analyze_audio(audio_path, language)
        transcript = audio_metrics.get("transcript", "")

    if video_path:
        vision_metrics = analyze_video(video_path, language)

    nlp_metrics = analyze_transcript(transcript, language)
    scores = build_scores(nlp_metrics, audio_metrics, vision_metrics)
    feedback = generate_feedback(nlp_metrics, scores)

    emotion_timeline = vision_metrics.get("emotion_timeline", [])

    interview_doc = {
        "user_id": current_user.id,
        "title": title,
        "created_at": datetime.utcnow(),
        "duration_seconds": nlp_metrics.get("duration_seconds", 0.0),
        "transcript": transcript,
        "audio_path": audio_path,
        "video_path": video_path,
        "answers": nlp_metrics.get("answers", []),
        "overall_score": scores["overall_score"],
        "section_scores": scores,
        "feedback": feedback,
        "emotion_timeline": emotion_timeline,
        "audio_metrics": audio_metrics,
        "nlp_metrics": nlp_metrics,
    }

    result = await db.interviews.insert_one(interview_doc)
    await db.users.update_one({"email": current_user.email}, {"$push": {"interview_ids": str(result.inserted_id)}})

    return {"id": str(result.inserted_id), "overall_score": scores["overall_score"], "feedback": feedback}

@router.get("/history")
async def list_interviews(current_user=Depends(get_current_user)):
    cursor = db.interviews.find({"user_id": current_user.id}).sort("created_at", -1)
    items = []
    async for item in cursor:
        item["_id"] = str(item["_id"])
        items.append(item)
    return items

@router.get("/{interview_id}")
async def get_interview(interview_id: str, current_user=Depends(get_current_user)):
    interview = await db.interviews.find_one({"_id": ObjectId(interview_id), "user_id": current_user.id})
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found")
    interview["_id"] = str(interview["_id"])
    return interview

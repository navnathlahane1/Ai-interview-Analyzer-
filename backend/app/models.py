from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import List, Optional


class TokenData(BaseModel):
    email: Optional[str] = None


class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    role: str = "candidate"


class UserCreate(UserBase):
    password: str


class UserDB(UserBase):
    id: str = Field(..., alias="_id")
    hashed_password: str
    created_at: datetime
    interview_ids: List[str] = []

    class Config:
        allow_population_by_field_name = True


class InterviewAnswer(BaseModel):
    question: str
    transcript: str
    language: str
    confidence_score: float
    sentiment: str
    keywords: List[str] = []
    filler_words: List[str] = []
    recommendations: Optional[str] = None


class InterviewRecord(BaseModel):
    id: str = Field(..., alias="_id")
    user_id: str
    title: str
    created_at: datetime
    duration_seconds: float
    transcript: str
    audio_path: Optional[str]
    video_path: Optional[str]
    answers: List[InterviewAnswer] = []
    overall_score: float = 0.0
    section_scores: dict = {}
    feedback: Optional[str] = None
    emotion_timeline: List[dict] = []
    audio_metrics: dict = {}
    nlp_metrics: dict = {}

    class Config:
        allow_population_by_field_name = True

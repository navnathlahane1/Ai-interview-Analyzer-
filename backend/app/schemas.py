from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenPayload(BaseModel):
    sub: str
    exp: int


class UserSignup(BaseModel):
    email: EmailStr
    password: str
    full_name: str


class UserResponse(BaseModel):
    email: EmailStr
    full_name: str
    role: str
    created_at: datetime


class InterviewUpload(BaseModel):
    title: str
    language: str = "en"
    transcript: Optional[str] = None


class InterviewResponse(BaseModel):
    title: str
    overall_score: float
    section_scores: dict
    feedback: str
    created_at: datetime


class AnalyticsResponse(BaseModel):
    overall_score: float
    communication_score: float
    technical_score: float
    confidence_score: float
    expression_score: float
    fluency_score: float
    recommendation: str
    suggestions: List[str]

from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException, status
from fastapi.responses import FileResponse
from app.database import db
from app.auth import verify_password, get_password_hash, create_access_token
from app.services.speech import analyze_audio, transcribe_audio
from app.services.vision import analyze_video
from app.services.nlp import analyze_transcript
from app.services.scoring import build_scores
from app.services.feedback import generate_feedback
from app.services.report import create_pdf_report
from app.utils.security import get_current_user
from app.models import UserCreate
from datetime import datetime
from bson import ObjectId
import os
import uuid

router = APIRouter()

UPLOAD_FOLDER = os.path.join(os.getcwd(), 'backend', 'uploads')
REPORT_FOLDER = os.path.join(UPLOAD_FOLDER, 'reports')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(REPORT_FOLDER, exist_ok=True)

@router.post('/signup')
async def mobile_signup(email: str = Form(...), password: str = Form(...), full_name: str = Form(...)):
    existing = await db.users.find_one({'email': email})
    if existing:
        raise HTTPException(status_code=400, detail='Email already registered')
    hashed_password = get_password_hash(password)
    user = {
        'email': email,
        'full_name': full_name,
        'role': 'candidate',
        'hashed_password': hashed_password,
        'created_at': datetime.utcnow(),
        'interview_ids': [],
    }
    await db.users.insert_one(user)
    return {'message': 'Signup successful', 'email': email, 'full_name': full_name}

@router.post('/login')
async def mobile_login(username: str = Form(...), password: str = Form(...)):
    user = await db.users.find_one({'email': username})
    if not user or not verify_password(password, user['hashed_password']):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Invalid credentials')
    token = create_access_token({'sub': user['email']})
    return {'access_token': token, 'token_type': 'bearer'}

@router.post('/upload-video')
async def upload_video(title: str = Form(...), language: str = Form('en'), video_file: UploadFile = File(...), current_user=Depends(get_current_user)):
    record_id = str(uuid.uuid4())
    video_path = os.path.join(UPLOAD_FOLDER, f'{record_id}_{video_file.filename}')
    with open(video_path, 'wb') as f:
        f.write(await video_file.read())

    vision_metrics = analyze_video(video_path, language)
    transcript = ''
    nlp_metrics = analyze_transcript(transcript, language)
    scores = build_scores(nlp_metrics, {}, vision_metrics)
    feedback = generate_feedback(nlp_metrics, scores)

    report = {
        'user_id': current_user.id,
        'title': title,
        'created_at': datetime.utcnow(),
        'video_path': video_path,
        'transcript': transcript,
        'overall_score': scores['overall_score'],
        'section_scores': scores,
        'feedback': feedback,
        'emotion_timeline': vision_metrics.get('emotion_timeline', []),
        'vision_metrics': vision_metrics,
    }
    result = await db.interview_reports.insert_one(report)
    await db.users.update_one({'email': current_user.email}, {'$push': {'interview_ids': str(result.inserted_id)}})
    return {'report_id': str(result.inserted_id), 'overall_score': scores['overall_score'], 'feedback': feedback}

@router.post('/upload-resume')
async def upload_resume(file: UploadFile = File(...), current_user=Depends(get_current_user)):
    filename = f'{uuid.uuid4()}_{file.filename}'
    resume_path = os.path.join(UPLOAD_FOLDER, filename)
    with open(resume_path, 'wb') as f:
        f.write(await file.read())

    resume_doc = {
        'user_id': current_user.id,
        'filename': file.filename,
        'upload_path': resume_path,
        'uploaded_at': datetime.utcnow(),
    }
    await db.resumes.insert_one(resume_doc)
    return {'message': 'Resume uploaded successfully', 'resume_path': resume_path}

@router.post('/speech-analysis')
async def speech_analysis(audio_file: UploadFile = File(...), language: str = Form('en')):
    audio_path = os.path.join(UPLOAD_FOLDER, f'{uuid.uuid4()}_{audio_file.filename}')
    with open(audio_path, 'wb') as f:
        f.write(await audio_file.read())
    metrics = analyze_audio(audio_path, language)
    analysis = analyze_transcript(metrics.get('transcript', ''), language)
    return {'speech_metrics': metrics, 'nlp_metrics': analysis}

@router.post('/emotion-analysis')
async def emotion_analysis(video_file: UploadFile = File(...), language: str = Form('en')):
    video_path = os.path.join(UPLOAD_FOLDER, f'{uuid.uuid4()}_{video_file.filename}')
    with open(video_path, 'wb') as f:
        f.write(await video_file.read())
    metrics = analyze_video(video_path, language)
    return {'emotion_metrics': metrics}

@router.post('/generate-feedback')
async def mobile_feedback(transcript: str = Form(...), overall_score: float = Form(None)):
    analysis = analyze_transcript(transcript)
    scores = build_scores(analysis, {}, {})
    feedback = generate_feedback(analysis, scores)
    return {'feedback': feedback, 'scores': scores}

@router.post('/interview-score')
async def interview_score(transcript: str = Form(...), language: str = Form('en')):
    nlp_metrics = analyze_transcript(transcript, language)
    scores = build_scores(nlp_metrics, {}, {})
    return {'scores': scores, 'nlp_metrics': nlp_metrics}

@router.get('/download-report/{report_id}')
async def download_report(report_id: str, current_user=Depends(get_current_user)):
    report = await db.interview_reports.find_one({'_id': ObjectId(report_id), 'user_id': current_user.id})
    if not report:
        raise HTTPException(status_code=404, detail='Report not found')
    output_path = os.path.join(REPORT_FOLDER, f'report_{report_id}.pdf')
    create_pdf_report(report, output_path)
    return FileResponse(output_path, filename=f'interview-report-{report_id}.pdf', media_type='application/pdf')

@router.get('/history')
async def mobile_history(current_user=Depends(get_current_user)):
    cursor = db.interview_reports.find({'user_id': current_user.id}).sort('created_at', -1)
    items = []
    async for item in cursor:
        item['_id'] = str(item['_id'])
        items.append(item)
    return items

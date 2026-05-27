# AI Interview Performance Analyzer

A professional, full-stack AI Interview Performance Analyzer built with:

- Backend: Python + FastAPI
- Frontend: React + Tailwind CSS + Chart.js
- Database: MongoDB Atlas / MongoDB
- AI: NLP, speech transcription, facial emotion analysis, AI scoring and feedback

## Project Structure

- `backend/`: FastAPI server, authentication, analytics, AI services, database integration
- `frontend/`: React web application with login, dashboard, upload flow, and analytics interface
- `mobile_app/`: React Native mobile application for Android with video upload and AI feedback
- `docs/`: architecture, deployment, workflow, PPT outline, and research documentation

## Getting Started

### Backend
1. Create and activate a Python environment.
2. Install dependencies: `pip install -r backend/requirements.txt`
3. Copy `backend/.env.example` to `backend/.env` and update the values.
4. Start backend: `uvicorn app.main:app --reload --host 0.0.0.0 --port 8000`

### Frontend
1. `cd frontend`
2. Install packages: `npm install`
3. Start dev server: `npm run dev`
4. Open `http://localhost:3000`

## Deployment

- Backend: Docker, Railway, Render, or any container platform.
- Frontend: Vercel, Netlify, or any static host.
- Database: MongoDB Atlas or hosted MongoDB.

## Key Features

- JWT authentication and user profile management
- Interview upload and history storage
- Speech-to-text / Whisper transcription pipeline
- NLP answer scoring and sentiment analysis
- Voice metrics and facial emotion timeline
- AI-generated feedback and improvement suggestions
- Modern dark dashboard UI with performance cards

For full documentation, see the `docs/` folder.

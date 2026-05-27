# Architecture Overview

## System Layers

- **Frontend**: React + Tailwind UI for authentication, interview upload, analytics dashboard, and report visualization.
- **Backend**: FastAPI for REST APIs, JWT authentication, interview ingestion, AI services, and analytics.
- **Database**: MongoDB stores users, interview sessions, transcripts, analysis metrics, and feedback.
- **AI/ML Services**:
  - NLP analysis using TextBlob, spaCy, and transformers
  - Speech-to-text via OpenAI Whisper or local transcription fallback
  - Computer vision using OpenCV and DeepFace for emotion metrics
  - Scoring service to combine metrics into weighted section scores
  - Feedback service to generate personalized improvement suggestions

## Data Flow

```text
[User Browser] -> [React Frontend] -> [FastAPI Backend] -> [MongoDB]
                          |                |            
                          |                -> [Speech/NLP Services]
                          |                -> [Vision/Emotion Services]
                          |                -> [Scoring & Feedback Engine]
                          |                              
                          -> [JWT Authentication]
```

1. User authenticates with JWT.
2. Frontend sends audio/video upload to backend.
3. Backend stores file and executes speech and vision analysis.
4. Transcript and metrics are processed by NLP and scoring modules.
5. Results are persisted to MongoDB and returned to the frontend.
6. Dashboard loads analytics from the backend and visualizes trends.

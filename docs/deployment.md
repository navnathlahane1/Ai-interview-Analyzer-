# Deployment Guide

## Backend Deployment

1. Build Docker image:
   ```bash
   docker build -t ai-interview-analyzer-backend ./backend
   ```
2. Run container:
   ```bash
   docker run -d --name interview-backend -p 8000:8000 \
     -e MONGO_URI="your_mongo_uri" \
     -e MONGO_DB="interview_analyzer" \
     -e JWT_SECRET_KEY="YOUR_SECRET" \
     ai-interview-analyzer-backend
   ```
3. For Railway/Render:
   - Set `START_COMMAND` to `uvicorn app.main:app --host 0.0.0.0 --port 8000`
   - Configure environment variables for MongoDB and JWT.

## Frontend Deployment

1. Build production assets:
   ```bash
   cd frontend
   npm install
   npm run build
   ```
2. Deploy to Vercel/Netlify with `frontend` as the project directory.
3. Set environment variable `VITE_API_URL` to your deployed backend base URL.

## Database Setup

- Create MongoDB Atlas cluster.
- Whitelist your IP address or allow access from your deployment environment.
- Create database user and obtain the connection string.
- Use `MONGO_URI` in the backend environment file.

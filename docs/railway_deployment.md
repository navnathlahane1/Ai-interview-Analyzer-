# Railway Backend Deployment Guide

## Step 1: Prepare the backend
1. Copy `backend/.env.example` to `backend/.env`.
2. Set the environment variables:
   - `MONGO_URI`: your MongoDB Atlas connection string
   - `MONGO_DB`: `interview_analyzer`
   - `JWT_SECRET_KEY`: secure random string
   - `JWT_ALGORITHM`: `HS256`
   - `ACCESS_TOKEN_EXPIRE_MINUTES`: `120`

## Step 2: Railway setup
1. Create a new Railway project.
2. Connect your GitHub repository or deploy from your local branch.
3. Set the service root to `backend/` if required.
4. Add the `Procfile` from the repo root or backend root.
5. Add environment variables in Railway:
   - `MONGO_URI`
   - `MONGO_DB`
   - `JWT_SECRET_KEY`
   - `JWT_ALGORITHM`
   - `ACCESS_TOKEN_EXPIRE_MINUTES`

## Step 3: Start command
Use the Railway start command:
```bash
uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
```

## Step 4: Verify deployment
1. Open the Railway service URL.
2. Visit `/api` or `/api/auth/login` to verify the API is reachable.
3. Use `curl` or Postman to confirm the backend responds.

## Step 5: Common fixes
- CORS: Ensure frontend and mobile use the correct Railway host.
- Timeouts: Use file upload size limits and async processing.
- MongoDB: Allow Railway IP access or use Atlas network access rules.
- File uploads: Use `multipart/form-data` and confirm API paths.

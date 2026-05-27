from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth, users, interviews, analytics, mobile
from app.utils.exceptions import add_exception_handlers

app = FastAPI(
    title="AI Interview Performance Analyzer API",
    description="Backend API for interview performance scoring, analysis, and reporting.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if "*" else ["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

add_exception_handlers(app)

app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(users.router, prefix="/api/users", tags=["Users"])
app.include_router(interviews.router, prefix="/api/interviews", tags=["Interviews"])
app.include_router(analytics.router, prefix="/api/analytics", tags=["Analytics"])
app.include_router(mobile.router, prefix="/api", tags=["Mobile"])

@app.get("/")
async def root():
    return {"status": "ok", "message": "AI Interview Performance Analyzer API"}

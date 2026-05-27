from pydantic import BaseSettings


class Settings(BaseSettings):
    app_name: str = "AI Interview Performance Analyzer"
    mongo_uri: str = "mongodb://localhost:27017"
    mongo_db: str = "interview_analyzer"
    jwt_secret_key: str = "CHANGE_THIS_SECRET"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 120
    openai_api_key: str = ""
    allowed_origins: str = "http://localhost:3000"

    class Config:
        env_file = ".env"


settings = Settings()

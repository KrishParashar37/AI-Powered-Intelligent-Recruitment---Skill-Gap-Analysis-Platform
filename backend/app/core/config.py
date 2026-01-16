import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "AI Recruitment Platform"
    API_V1_STR: str = "/api/v1"
    
    # DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://user:password@localhost:5432/recruitment_db")
    # Use SQLite for local development without Docker
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./sql_app.db")

    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    
    class Config:
        case_sensitive = True

settings = Settings()

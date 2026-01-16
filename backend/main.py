from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(title="AI Recruitment Platform API")

# CORS middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Update this for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Recruitment Platform API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

from app.routers import communication
app.include_router(communication.router, prefix="/api/communicate", tags=["Communication"])

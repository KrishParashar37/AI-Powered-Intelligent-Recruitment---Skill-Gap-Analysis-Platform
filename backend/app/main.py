from fastapi import FastAPI, UploadFile, File, Form, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from app.core.config import settings
from app.db.session import engine, Base, get_db
from app.services.ai_engine import ai_engine
from app.models import all_models

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.PROJECT_NAME, version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "AI Recruitment Platform API is running"}

@app.post("/api/v1/analyze-resume")
async def analyze_resume(
    file: UploadFile = File(...), 
    db: Session = Depends(get_db)
):
    # 1. Save file temporarily
    file_location = f"temp_{file.filename}"
    with open(file_location, "wb+") as file_object:
        file_object.write(file.file.read())
    
    # 2. Extract Text
    text = await ai_engine.parse_resume_to_text(file_location)
    
    # 3. Extract Info (LLM)
    info = await ai_engine.extract_candidate_info(text)
    
    # 4. Generate Embedding
    embedding = await ai_engine.generate_embedding(text)
    
    # Clean up temp file
    import os
    if os.path.exists(file_location):
        os.remove(file_location)

    return {
        "filename": file.filename,
        "extracted_data": info,
        "preview_text": text[:200]
    }

@app.post("/api/v1/match-job")
async def match_job(
    resume_text: str = Form(...),
    job_description: str = Form(...),
    db: Session = Depends(get_db)
):
    # 1. Embeddings
    resume_emb = await ai_engine.generate_embedding(resume_text)
    job_emb = await ai_engine.generate_embedding(job_description)
    
    # 2. Match Score
    score = await ai_engine.calculate_match_score(resume_emb, job_emb)
    
    # 3. Gap Analysis
    analysis = await ai_engine.analyze_skill_gap(resume_text, job_description)
    
    return {
        "match_score": score,
        "analysis": analysis
    }

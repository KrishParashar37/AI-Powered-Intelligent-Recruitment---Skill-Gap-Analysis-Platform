from sqlalchemy import Column, Integer, String, Text, ForeignKey, JSON, Float, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.session import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String)  # 'candidate' or 'recruiter'
    full_name = Column(String)
    
    # Relationships
    candidate_profile = relationship("CandidateProfile", back_populates="user", uselist=False)
    job_posts = relationship("JobPost", back_populates="recruiter")

class CandidateProfile(Base):
    __tablename__ = "candidate_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    resume_url = Column(String)  # Path to PDF
    
    # AI Extracted Data
    skills = Column(JSON)  # List of skills
    experience_years = Column(Float)
    education_level = Column(String)
    raw_resume_text = Column(Text)
    resume_embedding = Column(JSON) # Vector embedding for resume

    user = relationship("User", back_populates="candidate_profile")
    applications = relationship("Application", back_populates="candidate")

class JobPost(Base):
    __tablename__ = "job_posts"

    id = Column(Integer, primary_key=True, index=True)
    recruiter_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String)
    description = Column(Text)
    requirements = Column(JSON)
    job_embedding = Column(JSON) # Vector embedding for JD
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    recruiter = relationship("User", back_populates="job_posts")
    applications = relationship("Application", back_populates="job_post")

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    job_id = Column(Integer, ForeignKey("job_posts.id"))
    candidate_id = Column(Integer, ForeignKey("candidate_profiles.id"))
    
    # AI Analysis Results
    match_score = Column(Float)
    skill_gap_analysis = Column(Text)  # LLM reasoning
    improvement_suggestions = Column(Text)
    status = Column(String, default="applied")
    applied_at = Column(DateTime(timezone=True), server_default=func.now())

    job_post = relationship("JobPost", back_populates="applications")
    candidate = relationship("CandidateProfile", back_populates="applications")

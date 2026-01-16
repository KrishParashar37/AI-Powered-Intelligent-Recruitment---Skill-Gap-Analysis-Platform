# AI-Powered Intelligent Recruitment & Skill Gap Analysis Platform
## Project Modules & System Architecture

### 1. Authentication & User Management Module
This module handles secure access to the platform for different user roles.
- **Functionality**:
    - **Secure Login**: Role-based entry (Recruiter vs. Candidate) using JWT-ready architecture.
    - **Role Management**: Distinguishes between Job Seekers and Hiring Managers to render appropriate dashboards.
    - **State Management**: Uses React Context API (`AuthContext.js`) to persist user sessions securely.

### 2. AI Resume Parsing & Candidate Module
The core module for job seekers to interact with the AI system.
- **Resume Upload Interface**: Drag-and-drop support for PDF documents.
- **Intelligent Parsing Engine**:
    - Uses **Python pypdf** to extract raw text from complex PDF layouts.
    - **AI Entity Extraction**: Utilizes LLMs (GPT/Gemini) to identify and structure:
        - Technical Skills (Languages, Frameworks)
        - Educational Background
        - Professional Experience (YoE)
- **Personalized Dashboard**: Displays extracted data for user verification.

### 3. Skill Gap Analysis & Recommendation Module
A unique feature that differentiates this project from standard job portals.
- **Gap Detection**:
    - Compares candidate's parsed skills against market trends or specific job descriptions.
    - Identifies "Missing Critical Skills" using Semantic Analysis.
- **Learning Path Generator**:
    - AI generates a personalized study plan (e.g., "Learn Docker to become a Full Stack Dev").
    - Provides specific actionable feedback (e.g., "Add more metrics to your project descriptions").

### 4. Recruiter & ATS Module (Applicant Tracking System)
The administrative side designed to streamline hiring.
- **Smart Job Ranking**:
    - **Semantic Search**: Instead of keyword matching, uses **Vector Embeddings** to understand the *meaning* of a resume.
    - **Relevance Scoring**: Assigns a 0-100% Match Score based on deep content analysis.
- **Candidate Pool Management**:
    - **Pagination**: Efficiently handles large datasets (100+ candidates).
    - **Filtering**: View Applicant details including "Current Role" vs "Applied Role".
- **AI Analytics Summary**:
    - auto-generates a recruiter-friendly summary (e.g., "Strong backend skills, lacks Cloud experience").

### 5. AI Core Engine Module (`ai_engine.py`)
The "Brain" of the application, hosted on the FastAPI backend.
- **Vector Embeddings**: Converts text to high-dimensional vectors (using OpenAI/HuggingFace models) for similarity search.
- **RAG (Retrieval Augmented Generation)**:
    - Context-aware comparisons between Job Descriptions (JD) and Resumes.
- **LLM Integration**:
    - Orchestrates calls to GPT-3.5/4 or Gemini for logical reasoning and natural language explanations.

### 6. Frontend Presentation Module
- **Technology**: React.js with Vite (High Performance).
- **Styling**: Tailwind CSS for modern, responsive, "Glassmorphism" aesthetics.
- **Interactivity**: Framer Motion for smooth animations and transitions.
- **Responsive Design**: Mobile-friendly interfaces for all dashboards.

### 7. Backend & API Module
- **API Architecture**: FASTAPI (Python) for high-performance asynchronous processing.
- **Database Schema**:
    - **Users**: Identity management.
    - **Candidates**: Profile and Resume data.
    - **Jobs**: Job descriptions and embedding vectors.
    - **Applications**: Linking table with Match Scores and AI insights.

## Project Tech Stack Summary

| Component | Technology |
|-----------|------------|
| **Frontend** | React.js, Tailwind CSS, Vite, Lucide React, Framer Motion |
| **Backend** | Python, FastAPI, Pydantic, Uvicorn |
| **AI/ML** | OpenAI API / Google Gemini, LangChain, FAISS (Vector Logic), PyPDF |
| **Database** | PostgreSQL, SQLite (Dev) |
| **DevOps** | Docker, Docker Compose |

---
*Verified for College Project Submission*

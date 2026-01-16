# AI-Powered Intelligent Recruitment & Skill Gap Analysis Platform

An end-to-end AI-integrated recruitment system that automates resume analysis, candidate-job matching, and skill gap identification using LLMs, NLP, and RAG.

## Features

### Candidate Module
- **Resume Parsing**: AI automatically extracts skills, experience, and education from PDF resumes.
- **Skill Gap Analysis**: Identifies missing skills compared to market trends/jobs.
- **Personalized Recommendations**: Suggests learning paths and courses.

### Recruiter Module
- **Automated Ranking**: Ranks candidates based on semantic relevance to the job description.
- **AI Analytics**: Provides summary insights for each candidate.
- **Natural Language Matching**: Uses embeddings for deep semantic understanding, not just keyword matching.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide Icons
- **Backend**: FastAPI (Python)
- **Database**: PostgreSQL (with pgvector support planned for embeddings)
- **AI/ML**: 
  - LLMs (OpenAI/Gemini integrations ready)
  - Embeddings (Vector similarity search)
  - spaCy / Transformers (NLP)
  - FAISS (Vector DB for large scale matching - placeholder)

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js (for local frontend dev)
- Python 3.10+ (for local backend dev)

### Running with Docker (Recommended)

1. **Build and Start Services**
   ```bash
   docker-compose up --build
   ```

2. **Access the Application**
   - Frontend: [http://localhost:5173](http://localhost:5173)
   - Backend API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

### API Keys
To enable real AI features, update `backend/app/core/config.py` or `.env` file with your API keys:
```env
OPENAI_API_KEY=your_key_here
GEMINI_API_KEY=your_key_here
```

## Project Structure

```
├── backend/
│   ├── app/
│   │   ├── api/          # Route handlers
│   │   ├── core/         # Config & Security
│   │   ├── db/           # Database setup
│   │   ├── models/       # SQLAlchemy tables
│   │   └── services/     # AI Logic (ai_engine.py)
│   └── main.py
├── frontend/
│   ├── src/
│   │   ├── components/   # UI Components
│   │   ├── pages/        # Dashboard Views
│   │   └── services/     # API Integration
└── docker-compose.yml
```

## Future Roadmap
- Integration of live Faiss vector store.
- Real-time RAG pipeline for complex queries.
- Authentication & User Roles implementation.

import os
import json
import logging
from typing import List, Dict, Any
from pypdf import PdfReader
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_core.prompts import PromptTemplate
import numpy as np
import faiss

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class AIEngine:
    def __init__(self):
        # API Keys setup
        self.openai_api_key = os.getenv("OPENAI_API_KEY")
        self.gemini_api_key = os.getenv("GEMINI_API_KEY")
        
        # Initialize LLM (OpenAI as primary, fallback to mock if no key)
        if self.openai_api_key:
            self.llm = ChatOpenAI(
                model="gpt-3.5-turbo", 
                temperature=0.2, 
                openai_api_key=self.openai_api_key
            )
            self.embeddings = OpenAIEmbeddings(openai_api_key=self.openai_api_key)
            self.has_creds = True
        else:
            logger.warning("No OpenAI API Key found. logical AI operations will be simulated.")
            self.has_creds = False

    async def parse_resume_to_text(self, pdf_path: str) -> str:
        """
        Real PDF text extraction using pypdf
        """
        try:
            reader = PdfReader(pdf_path)
            text = ""
            for page in reader.pages:
                text += page.extract_text()
            return text if text else "Could not extract text from PDF. It might be scanned."
        except Exception as e:
            logger.error(f"Error parsing PDF: {e}")
            return "Error parsing document."

    async def extract_candidate_info(self, resume_text: str) -> Dict[str, Any]:
        """
        Extract structured data using LLM
        """
        if not self.has_creds:
            return self._mock_extraction(resume_text)

        prompt = f"""
        You are an expert HR AI. Extract the following details from the resume text below and return ONLY valid JSON.
        Keys: "skills" (list of strings), "experience_years" (float), "education_level" (string).
        
        Resume Text:
        {resume_text[:2000]}
        """
        
        try:
            response = self.llm.invoke([HumanMessage(content=prompt)])
            # Naive JSON parsing, in prod use output parsers
            content = response.content.strip()
            if content.startswith("```json"):
                content = content.replace("```json", "").replace("```", "")
            return json.loads(content)
        except Exception as e:
            logger.error(f"LLM Extraction failed: {e}")
            return self._mock_extraction(resume_text)

    async def generate_embedding(self, text: str) -> List[float]:
        """
        Generate vector embedding
        """
        if not self.has_creds:
            # Return random vector of size 1536 (OpenAI standard) for testing
            return np.random.rand(1536).tolist()
            
        try:
            return self.embeddings.embed_query(text)
        except Exception as e:
            logger.error(f"Embedding generation failed: {e}")
            return np.random.rand(1536).tolist()

    async def calculate_match_score(self, resume_embedding: List[float], job_embedding: List[float]) -> float:
        """
        Calculate cosine similarity
        """
        vec1 = np.array(resume_embedding)
        vec2 = np.array(job_embedding)
        
        norm1 = np.linalg.norm(vec1)
        norm2 = np.linalg.norm(vec2)
        
        if norm1 == 0 or norm2 == 0:
            return 0.0
            
        return float(np.dot(vec1, vec2) / (norm1 * norm2))

    async def analyze_skill_gap(self, resume_text: str, job_description: str) -> Dict[str, Any]:
        """
        RAG-style analysis using LLM
        """
        if not self.has_creds:
            return self._mock_analysis()

        prompt = f"""
        Compare the candidate's resume with the job description.
        1. Identify missing critical skills.
        2. Suggest a specific learning path.
        3. Provide specific improvement suggestions.
        
        Return JSON with keys: "missing_skills" (list), "learning_path" (list of objects with 'skill' and 'suggestion'), "improvement_suggestions" (string).

        Resume:
        {resume_text[:1500]}

        Job Description:
        {job_description[:1500]}
        """

        try:
            response = self.llm.invoke([HumanMessage(content=prompt)])
            content = response.content.strip()
            if content.startswith("```json"):
                content = content.replace("```json", "").replace("```", "")
            return json.loads(content)
        except Exception as e:
            logger.error(f"Skill gap analysis failed: {e}")
            return self._mock_analysis()

    # --- Fallback Mock Methods for when API Keys are missing ---
    
    def _mock_extraction(self, text: str):
        # Simple keywords search as fallback
        skills = []
        keywords = ["Python", "Java", "React", "Docker", "AWS", "SQL", "FastAPI", "Machine Learning"]
        for k in keywords:
            if k.lower() in text.lower():
                skills.append(k)
        
        return {
            "skills": skills if skills else ["Unknown"],
            "experience_years": 3.0,
            "education_level": "Degree Detected"
        }

    def _mock_analysis(self):
        return {
            "missing_skills": ["Setup API Key for real analysis"],
            "learning_path": [
                {"skill": "OpenAI API", "suggestion": "Add OPENAI_API_KEY to backend/app/core/config.py"}
            ],
            "improvement_suggestions": "System is running in demo mode. Please configure API keys to unlock full LLM intelligence."
        }

ai_engine = AIEngine()

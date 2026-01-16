# AI-Powered Intelligent Recruitment & Skill Gap Analysis Platform
## Comprehensive Project Report

### 1. Problem Definition
The traditional recruitment process is plagued by inefficiencies for both recruiters and candidates.
*   **For Recruiters**: Manual screening of hundreds of resumes is time-consuming and prone to human error. Traditional Applicant Tracking Systems (ATS) rely on exact keyword matching, often rejecting qualified candidates simply because their resume phrases things differently (e.g., mismatching "Software Engineer" with "Developer").
*   **For Candidates**: The "Resume Black Hole" phenomenon provides no feedback. Candidates rarely know why they were rejected or what specific skills they are missing compared to market demands.
*   **The Solution**: An intelligent system that uses Artificial Intelligence to understand potential, not just keywords, and provides actionable feedback on skill gaps.

### 2. Literature Survey
*   **Legacy Systems**: Standard ATS software uses Boolean logic (AND/OR queries) to filter candidates.
    *   *Limitation*: High false-negative rate; fails to understand context (e.g., a "Python" expert can easily learn "FastAPI", but a keyword system might reject them).
*   **Current State of AI**: Early AI models used simple classification.
*   **Proposed Advancement**: This project leverages **Large Language Models (LLMs)** and **Vector Embeddings** (RAG Architecture) to perform semantic matching. This ensures that "Machine Learning" and "Deep Learning" are recognized as related concepts, significantly improving matching accuracy.

### 3. System Design & Architecture
The system follows a modern **Microservices-ready, Layered Architecture**:
1.  **Presentation Layer (Frontend)**:
    *   Built with **React.js & Vite**.
    *   Provides separate portals for Candidates (Resume Upload, Analytics) and Recruiters (Ranking Dashboard).
2.  **Application Logic Layer (Backend)**:
    *   **FastAPI (Python)**: Handles high-concurrency requests.
    *   **Orchestrator**: Manages data flow between the User, Database, and AI Engine.
3.  **Intelligence Layer (AI Engine)**:
    *   **Preprocessing**: Uses `pypdf` for text extraction.
    *   **Vector Database**: Conceptually uses FAISS/Vector Stores to hold Resume Embeddings.
    *   **LLM Interface**: Integrates with OpenAI/Gemini for reasoning and content generation.
4.  **Data Layer**:
    *   **PostgreSQL**: Stores structured user data, job posts, and application history.

4.  **Advanced Security & Adaptive Authentication Module**
    The platform implements a state-of-the-art **AI-Driven Zero Trust Authentication System** that adapts security requirements based on real-time risk analysis.

#### Authentication Methods:
1.  **Primary Layer**: Password + JWT (JSON Web Tokens).
2.  **Secondary Layer**: SMS OTP (One-Time Password) for verified mobile numbers.
    *   **Use Cases**: First-time Device Login, Password Resets, Medium Risk Login Events.
    *   **Implementation**:
        *   **Backend**: Integrates with robust SMS Gateway APIs (e.g., Twilio/AWS SNS).
        *   **Security Logic**:
            *   **Expiration**: 5-minute strict validity window.
            *   **Retry Policy**: Max 3 attempts before account lockout (prevents brute-force).
            *   **Hashing**: OTPs are hashed (bcrypt) before storage, never stored in plain text.
3.  **Tertiary Layer**: Call OTP (Voice/Video Call) for high-security verification.
    *   **Trigger Conditions**: New Device Login, New Geographic Location (IP), Multiple Failed Password Attempts.
    *   **Workflow**:
        1.  System detects high-risk anomaly.
        2.  Triggers automated voice call via API (Twilio/Exotel).
        3.  OTP is generated server-side, hashed, and stored with short expiry (60s).
        4.  User answers call, Text-to-Speech (TTS) engine reads OTP aloud.
        5.  User enters OTP to verify session.

4.  **Biometric Layer**: AI-Based 3D Face Verification (Unique Feature).
    *   **Trigger Condition**: Activated *only* during "Critical" risk login attempts to prevent unauthorized access.
    *   **Workflow**:
        1.  **Frontend Capture**: User grants camera access; the UI provides real-time feedback frames.
        2.  **Liveness Detection**: AI analyzes video stream for natural blinks and head movements to prevent **Photo Spoofing** and Fake Logins.
        3.  **Backend Verification**:
            *   **Embedding Generation**: Uses **OpenCV** and **DeepFace/FaceNet** to convert the live face image into a 128-dimensional vector.
            *   **Similarity Check**: Computes **Cosine Similarity** between the live vector and the stored registered face vector.
            *   **Threshold Logic**: Access is granted strictly if the match score exceeds the high-confidence threshold (e.g., > 90%).

#### AI Risk Analysis & Login Flow:
The system calculates a "Risk Score" for every login attempt based on IP, device fingerprint, and behavioral patterns.
*   **Step 1: Login Request** (Email + Password)
*   **Step 2: AI Risk Evaluation**
    *   **Low Risk**: System generates JWT $\rightarrow$ **Login Success**.
    *   **Medium Risk**: System triggers **SMS OTP** challenge.
    *   **High Risk**: System triggers strict **Call OTP + Face Verification** challenge.
*   **Step 3: Access Granted** only after successfully passing the required challenges.

### 5. AI Model Integration
The core intelligence is driven by three key AI components:
1.  **Natural Language Processing (NLP)**:
    *   *Tool*: `spaCy` / Custom Transformers.
    *   *Function*: Resume Parsing (Entity Extraction: Name, Skills, Education).
2.  **Semantic Matcher (Embeddings)**:
    *   *Technique*: Converts Text $\rightarrow$ High-Dimensional Vectors.
    *   *Logic*: Computes **Cosine Similarity** between the *Job Description Vector* and *Resume Vector*. This provides a "Match Score" (0-100%) based on meaning, not just words.
3.  **Generative AI (RAG)**:
    *   *Process*: Retrieves specific gaps between the resume and job description.
    *   *Output*: LLM generates human-readable "Learning Paths" and "Improvement Suggestions".

### 5. Implementation Details
*   **Development Environment**: Visual Studio Code, Docker Desktop.
*   **Language Stack**: JavaScript (React) and Python (FastAPI).
*   **UI Framework**: Tailwind CSS for responsive, modern design.
*   **Deployment**: Containerized using Docker for consistency across environments.

### 6. Testing & Results
*   **Functional Testing**: Verified successful login flows, file uploads, and dashboard rendering.
*   **AI Validation**:
    *   Tested with diverse resume formats (PDF).
    *   Verified that candidates with synonymous skills (e.g., "ReactJS" vs "React.js") were correctly ranked together.
*   **Performance**: System processes a standard resume in < 3 seconds.

### 7. Evaluation Metrics
To measure the success of the system, the following metrics were defined:
1.  **Resume-JD Similarity Score**: The primary metric (Cosine Similarity) indicating relevance.
2.  **Skill Extraction Precision**: Accuracy of identifying technical skills vs soft skills.
3.  **Response Time**: Time taken from "Upload" to "Analysis Result" (Target: < 5s).
4.  **User Feedback Rating**: Qualitative score from recruiters regarding the relevance of the Top 10 ranked candidates.

### 8. Conclusion
The "AI-Powered Intelligent Recruitment Platform" successfully bridges the gap between talent acquisition and skill development. By moving beyond keyword matching, it democratizes hiring—helping recruiters find the best fit and helping candidates understand how to improve.

### 9. Future Scope & Enhancements
1.  **Video Interview AI Analysis**:
    *   Analyzing tone, confidence, and non-verbal cues from interview recordings.
2.  **Bias Detection & Mitigation**:
    *   Implementing adversarial networks to ensure the AI ignores gender, race, or name data during ranking.
3.  **Full ATS Integration**:
    *   API connectors for LinkedIn, Greenhouse, and Lever.
4.  **Multilingual Support**:
    *   Parsing resumes in Spanish, French, Hindi, etc., and matching them against English JDs.

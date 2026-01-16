import axios from 'axios';

const API_URL = 'http://localhost:8000/api/v1';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'multipart/form-data', // default for file uploads, can be overridden
    },
});

export const analyzeResume = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/analyze-resume', formData);
    return response.data;
};

export const matchJob = async (resumeText, jobDescription) => {
    const formData = new FormData();
    formData.append('resume_text', resumeText);
    formData.append('job_description', jobDescription);
    const response = await api.post('/match-job', formData);
    return response.data;
};

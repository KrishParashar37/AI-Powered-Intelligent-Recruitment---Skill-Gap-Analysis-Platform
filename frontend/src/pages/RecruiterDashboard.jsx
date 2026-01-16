import React, { useState } from 'react';
import { Search, Briefcase, Users, ChevronRight, Zap } from 'lucide-react';
import { Card, Button, Input } from '../components/ui/components';
import { matchJob } from '../services/api';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const RecruiterDashboard = () => {
    const navigate = useNavigate();
    const [jobDesc, setJobDesc] = useState(`Looking for a Senior Python Developer with experience in FastAPI, Docker, and React. 
Must have:
- 5+ years of Python
- Experience with Microservices
- Knowledge of Kubernetes`);
    const [ranking, setRanking] = useState(false);
    const [rankedCandidates, setRankedCandidates] = useState(null);

    // Generator for 100 mock candidates
    const generateCandidates = () => {
        const currentRoles = [
            "Junior Developer", "Mid-Level Engineer", "Intern", "QA Tester", "System Admin",
            "Data Analyst", "Product Support", "Freelancer", "Consultant", "Research Assistant",
            "Marketing Specialist", "Sales Associate", "HR Assistant", "Accountant"
        ];

        const appliedRoles = [
            "Senior Python Dev", "Frontend Engineer", "Full Stack Dev", "Data Scientist",
            "DevOps Engineer", "Backend Architect", "Product Manager", "UI/UX Designer",
            "Cloud Architect", "Security Specialist", "Mobile Developer", "AI Engineer"
        ];

        const skillsList = ["Python", "React", "Node.js", "AWS", "Docker", "Kubernetes", "Go", "Java", "SQL", "FastAPI", "TensorFlow", "PostgreSQL", "Figma", "Jira"];
        const firstNames = ["James", "Mary", "Robert", "Patricia", "John", "Jennifer", "Michael", "Linda", "David", "Elizabeth", "William", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen"];
        const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin"];

        return Array.from({ length: 100 }, (_, i) => {
            const current = currentRoles[Math.floor(Math.random() * currentRoles.length)];
            const applied = appliedRoles[Math.floor(Math.random() * appliedRoles.length)];

            // Pick 3-5 random skills
            const skillCount = Math.floor(Math.random() * 3) + 3;
            const cSkills = [];
            for (let j = 0; j < skillCount; j++) {
                const s = skillsList[Math.floor(Math.random() * skillsList.length)];
                if (!cSkills.includes(s)) cSkills.push(s);
            }

            const fname = firstNames[Math.floor(Math.random() * firstNames.length)];
            const lname = lastNames[Math.floor(Math.random() * lastNames.length)];

            return {
                id: i + 1,
                name: `${fname} ${lname}`,
                role: current,
                applied_for: applied,
                skills: cSkills.join(", "),
                score: 0,
                // Resume text should reflect their background + ambition
                resume_text: `Current Role: ${current}. Objective: Seeking ${applied} position. Skills: ${cSkills.join(" ")}. Experience in relevant field.`
            };
        });
    };

    const [mockCandidates] = useState(generateCandidates());

    const handleRankCandidates = async () => {
        setRanking(true);

        // Simulate API calls for each candidate to get match score
        const scored = await Promise.all(mockCandidates.map(async (c) => {
            try {
                const data = await matchJob(c.resume_text, jobDesc);
                return { ...c, ...data };
            } catch (e) {
                return { ...c, match_score: 0.5, analysis: { missing_skills: [], improvement_suggestions: "N/A" } };
            }
        }));

        // Sort by score
        scored.sort((a, b) => b.match_score - a.match_score);

        setRankedCandidates(scored);
        setRanking(false);
    };

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Get current candidates
    const currentList = rankedCandidates || mockCandidates; // Show mock list if not ranked yet, or ranked list
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentCandidates = currentList.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(currentList.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div className="container mx-auto px-6 py-12 space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Recruitment Hub</h2>
                    <p className="text-slate-400">AI-Powered Applicant Tracking & Ranking</p>
                </div>
                <div className="flex gap-4">
                    {/* Stats */}
                    <div className="px-4 py-2 bg-slate-900 rounded-lg border border-white/5">
                        <span className="text-slate-400 text-xs uppercase tracking-wider block">Active Jobs</span>
                        <span className="text-2xl font-bold">12</span>
                    </div>
                    <div className="px-4 py-2 bg-slate-900 rounded-lg border border-white/5">
                        <span className="text-slate-400 text-xs uppercase tracking-wider block">Candidates</span>
                        <span className="text-2xl font-bold">{mockCandidates.length}</span>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column: Job Description Input */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="h-full flex flex-col">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-indigo-400" />
                            1. Job Requirements
                        </h3>
                        <p className="text-xs text-slate-500 mb-2">Paste your JD below to start ranking.</p>
                        <textarea
                            className="flex-1 w-full bg-black/20 border border-white/10 rounded-lg p-4 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50 resize-none font-mono"
                            value={jobDesc}
                            onChange={(e) => setJobDesc(e.target.value)}
                            placeholder="Paste job description here..."
                        />
                        <Button className="mt-4 w-full" onClick={handleRankCandidates} disabled={ranking}>
                            {ranking ? "2. AI Ranking in Progress..." : "2. Rank Candidates"}
                        </Button>
                    </Card>
                </div>

                {/* Right Column: Ranked Candidates List */}
                <div className="lg:col-span-2 space-y-4">
                    {!rankedCandidates && !ranking && (
                        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-4 mb-4 text-indigo-200 text-sm">
                            <p>Showing full candidate pool. Click "Rank Candidates" to sort by relevance.</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        {currentCandidates.map((candidate, idx) => (
                            <motion.div
                                key={candidate.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                            >
                                <Card
                                    className="hover:bg-slate-800/50 transition-colors group cursor-pointer border-l-4 relative"
                                    style={{ borderLeftColor: candidate.match_score > 0.85 ? '#4ade80' : candidate.match_score > 0.70 ? '#facc15' : '#f87171' }}
                                    onClick={() => navigate(`/candidate-details/${candidate.id}`)}
                                >
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <h4 className="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors">{candidate.name}</h4>
                                                <span className="px-2 py-0.5 rounded text-xs bg-white/10 text-slate-300">Current: {candidate.role}</span>
                                                <span className="px-2 py-0.5 rounded text-xs bg-indigo-500/20 text-indigo-300 border border-indigo-500/20">Applied: {candidate.applied_for}</span>
                                            </div>
                                            <p className="text-slate-400 text-sm mb-3">Skills: {candidate.skills}</p>

                                            {/* AI Insights Snippet */}
                                            <div className="bg-indigo-500/5 rounded-lg p-3 max-w-xl">
                                                <p className="text-xs text-indigo-300 mb-1 flex items-center gap-1">
                                                    <Zap className="w-3 h-3" /> 4. AI Analysis Summary
                                                </p>
                                                <p className="text-sm text-slate-300">
                                                    {candidate.analysis?.improvement_suggestions || "Wait for ranking to see AI insights."}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            {candidate.match_score > 0 && (
                                                <>
                                                    <div className="text-3xl font-bold text-white mb-1">
                                                        {(candidate.match_score * 100).toFixed(0)}%
                                                    </div>
                                                    <p className="text-xs text-slate-500 uppercase tracking-wider">Match Score</p>
                                                </>
                                            )}
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="mt-4 text-indigo-400 group-hover:text-indigo-300"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/candidate-details/${candidate.id}`);
                                                }}
                                            >
                                                3. View Analytics <ChevronRight className="w-4 h-4 ml-1" />
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* Pagination Controls */}
                    <div className="flex justify-center gap-2 mt-8 pt-4 border-t border-white/5">
                        <Button
                            variant="secondary"
                            disabled={currentPage === 1}
                            onClick={() => paginate(currentPage - 1)}
                            className="w-10 h-10 p-0"
                        >
                            &lt;
                        </Button>
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            // Simple logic to show first 5 pages or sliding window could be added
                            // For now, let's just show dynamic range around current page
                            let p = i + 1;
                            if (totalPages > 5 && currentPage > 3) {
                                p = currentPage - 2 + i;
                            }
                            if (p > totalPages) return null;

                            return (
                                <Button
                                    key={p}
                                    variant={currentPage === p ? 'primary' : 'secondary'}
                                    onClick={() => paginate(p)}
                                    className="w-10 h-10 p-0"
                                >
                                    {p}
                                </Button>
                            );
                        })}
                        <Button
                            variant="secondary"
                            disabled={currentPage === totalPages}
                            onClick={() => paginate(currentPage + 1)}
                            className="w-10 h-10 p-0"
                        >
                            &gt;
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecruiterDashboard;

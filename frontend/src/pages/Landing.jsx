import React from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
    const navigate = useNavigate();
    return (
        <div className="pt-32 container mx-auto px-6">
            <section className="text-center py-20">
                <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium">
                    Next Gen Recruitment
                </div>
                <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">
                    Hire Smarter with <br />
                    <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">Artificial Intelligence</span>
                </h2>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Streamline your hiring process with our advanced AI-powered platform.
                    Automated screening, skill gap analysis, and intelligent matching.
                </p>
                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={() => navigate('/recruiter')}
                        className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-semibold text-lg transition-all shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)] hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.6)]"
                    >
                        Recruiter Portal
                    </button>
                    <button
                        onClick={() => navigate('/candidate')}
                        className="px-8 py-4 bg-slate-800 hover:bg-slate-700 rounded-xl font-semibold text-lg transition-all border border-slate-700"
                    >
                        Candidate Portal
                    </button>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 grid md:grid-cols-3 gap-8">
                {[
                    { title: "Intelligent Parsing", desc: "Extracts key insights from PDF resumes instantly." },
                    { title: "Skill Gap Analysis", desc: "Identifies missing skills and suggests learning paths." },
                    { title: "Smart Ranking", desc: "Ranks candidates based on semantic job relevance." }
                ].map((feature, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/30 transition-colors">
                        <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                        <p className="text-slate-400">{feature.desc}</p>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default Landing;

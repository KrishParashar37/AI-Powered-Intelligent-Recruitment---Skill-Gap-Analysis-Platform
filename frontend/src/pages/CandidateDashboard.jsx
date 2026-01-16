import React from 'react';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, Button } from '../components/ui/components';
import { analyzeResume } from '../services/api';
import { motion } from 'framer-motion';

const CandidateDashboard = () => {
    const [file, setFile] = React.useState(null);
    const [analyzing, setAnalyzing] = React.useState(false);
    const [results, setResults] = React.useState(null);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleAnalyze = async () => {
        if (!file) return;
        setAnalyzing(true);
        try {
            const data = await analyzeResume(file);
            // Simulate slight delay for effect
            setTimeout(() => {
                setResults(data);
                setAnalyzing(false);
            }, 1500);
        } catch (error) {
            console.error("Analysis failed", error);
            setAnalyzing(false);
        }
    };

    return (
        <div className="container mx-auto px-6 py-12 space-y-12">
            <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                    Resume Optimizer
                </h2>
                <p className="text-slate-400 max-w-xl mx-auto">
                    Upload your resume (PDF) to get instant AI feedback on your skills, experience gaps, and formatting.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
                {/* Upload Section */}
                <Card className="min-h-[400px] flex flex-col items-center justify-center border-dashed border-2 border-indigo-500/30 bg-indigo-500/5 hover:bg-indigo-500/10 transition-colors cursor-pointer group relative">
                    <input
                        type="file"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        accept=".pdf"
                        onChange={handleFileChange}
                    />
                    <div className="p-4 bg-indigo-500/10 rounded-full mb-6 group-hover:scale-110 transition-transform">
                        <Upload className="w-8 h-8 text-indigo-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                        {file ? file.name : "Drop your resume here"}
                    </h3>
                    <p className="text-slate-500 text-sm">
                        {file ? "Click Analyze to proceed" : "or click to browse (PDF only)"}
                    </p>

                    {file && (
                        <Button
                            className="mt-8 z-10"
                            onClick={(e) => { e.stopPropagation(); handleAnalyze(); }}
                            disabled={analyzing}
                        >
                            {analyzing ? "Analyzing..." : "Analyze Resume"}
                        </Button>
                    )}
                </Card>

                {/* Results Section */}
                <div className="space-y-6">
                    {analyzing && (
                        <Card className="h-[400px] flex items-center justify-center">
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                                <p className="text-indigo-300 animate-pulse">AI is reading your resume...</p>
                            </div>
                        </Card>
                    )}

                    {!analyzing && !results && (
                        <Card className="h-[400px] flex items-center justify-center opacity-50">
                            <p className="text-slate-500">Analysis results will appear here</p>
                        </Card>
                    )}

                    {results && (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            <Card className="space-y-6">
                                <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                                    <div className="p-3 bg-green-500/10 rounded-lg">
                                        <FileText className="w-6 h-6 text-green-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Analysis Complete</h3>
                                        <p className="text-sm text-slate-400">Extracted from {results.filename}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h4 className="text-sm font-medium text-slate-400 mb-2">Identified Skills</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {results.extracted_data.skills.map((skill, i) => (
                                                <span key={i} className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-sm border border-indigo-500/20">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 rounded-lg bg-black/20">
                                            <p className="text-sm text-slate-400">Experience</p>
                                            <p className="text-xl font-bold text-white">{results.extracted_data.experience_years} Years</p>
                                        </div>
                                        <div className="p-4 rounded-lg bg-black/20">
                                            <p className="text-sm text-slate-400">Education</p>
                                            <p className="text-white font-medium">{results.extracted_data.education_level}</p>
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-lg bg-amber-500/5 border border-amber-500/10">
                                        <h4 className="flex items-center gap-2 text-amber-400 font-medium mb-2">
                                            <AlertCircle className="w-4 h-4" />
                                            AI Suggestion
                                        </h4>
                                        <p className="text-sm text-slate-300">
                                            Based on your profile, consider adding more metrics to your experience section to improve match rates for senior roles.
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CandidateDashboard;

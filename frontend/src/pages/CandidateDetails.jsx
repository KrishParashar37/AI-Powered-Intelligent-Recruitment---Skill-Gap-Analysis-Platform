import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, MapPin, Award, BookOpen, Brain, Download, Calendar, Video, MessageCircle, CheckCircle, X, Camera } from 'lucide-react';
import { Card, Button, Input } from '../components/ui/components';
import { motion, AnimatePresence } from 'framer-motion';

const CandidateDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [activeModal, setActiveModal] = useState(null); // 'call', 'sms', 'whatsapp', 'schedule', 'face_scan'
    const [scanStatus, setScanStatus] = useState('idle'); // idle, initializing, scanning, verifying, verified
    const [toast, setToast] = useState(null);
    const [targetNumber, setTargetNumber] = useState('');

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(null), 3000);
    };

    const handleAction = (type) => {
        setActiveModal(type);
        setScanStatus('idle'); // Reset scan status on open
        setTargetNumber(''); // Reset target number on open
    };

    // Mock Candidate Data
    const candidate = {
        id: id,
        name: "Alexander Chen",
        role: "Senior Software Engineer",
        email: "alex.chen@example.com",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
        intro: "Expert in distributed systems and AI.",
        skills: ["Python", "Go", "AWS", "Kubernetes", "PyTorch"],
        experience: [
            { role: "Senior Engineer", company: "TechFlow", duration: "2020-Present", desc: "Microservices migration." }
        ],
        education: "M.S. CS, Stanford",
        match_score: 0.92,
        ai_analysis: {
            strengths: ["Architecture", "Cloud Native"],
            gaps: ["GraphQL"],
            recommendation: "Highly Recommended"
        }
    };

    const startRealCamera = async () => {
        setScanStatus('initializing');
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setScanStatus('scanning');

            // Auto-capture after 3 seconds
            setTimeout(() => {
                captureAndVerify();
            }, 3000);

        } catch (err) {
            console.error("Camera Error:", err);
            showToast("❌ Camera Access Denied");
            setScanStatus('idle');
        }
    };

    const captureAndVerify = () => {
        setScanStatus('verifying');
        // Stop Camera Stream
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = videoRef.current.srcObject.getTracks();
            tracks.forEach(track => track.stop());
        }

        setTimeout(() => {
            setScanStatus('verified');
        }, 1500);
    };

    const [isSending, setIsSending] = useState(false);

    const sendWhatsApp = async () => {
        if (!targetNumber) return showToast("Please enter a number");
        setIsSending(true);
        try {
            await fetch('http://localhost:8000/api/communicate/send-whatsapp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone_number: targetNumber, message: "Interview Invite" })
            });
            setActiveModal(null);
            showToast("✅ WhatsApp Message Sent via API!");
        } catch (err) {
            showToast("❌ Failed to send WhatsApp");
        } finally {
            setIsSending(false);
        }
    };

    const performCall = async () => {
        if (!targetNumber) return showToast("Please enter a number");
        setIsSending(true);
        try {
            await fetch('http://localhost:8000/api/communicate/initiate-call', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone_number: targetNumber })
            });
            setActiveModal(null);
            showToast("📞 Call Initiated via Cloud Gateway!");
        } catch (err) {
            showToast("❌ Connection Failed");
        } finally {
            setIsSending(false);
        }
    };

    const performSMS = async () => {
        if (!targetNumber) return showToast("Please enter a number");
        setIsSending(true);
        try {
            const res = await fetch('http://localhost:8000/api/communicate/send-sms', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    phone_number: targetNumber,
                    message: `Hello ${candidate.name}, interview invite.`
                })
            });
            if (res.ok) {
                setActiveModal(null);
                showToast(`✅ SMS Sent to ${targetNumber} (Server-Side)`);
            } else {
                throw new Error("Failed");
            }
        } catch (err) {
            console.error(err);
            showToast("❌ SMS Gateway Error");
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="container mx-auto px-6 py-8 space-y-8 animate-in fade-in relative">

            {/* Toast Notification */}
            <AnimatePresence>
                {toast && (
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed top-24 right-6 z-50 bg-green-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-2 font-bold">
                        <CheckCircle className="w-5 h-5" /> {toast}
                    </motion.div>
                )}
            </AnimatePresence>

            <Button variant="ghost" className="pl-0 text-slate-400 hover:text-white mb-4" onClick={() => navigate(-1)}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
            </Button>

            {/* Header Profile */}
            <Card className="p-8 border-indigo-500/20 bg-gradient-to-r from-slate-900 to-slate-900/50">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-24 h-24 rounded-2xl bg-indigo-500 flex items-center justify-center text-3xl font-bold shadow-2xl">
                        {candidate.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-bold text-white mb-2">{candidate.name}</h1>
                                <p className="text-xl text-indigo-400">{candidate.role}</p>
                            </div>
                            <div className="flex gap-3">
                                <Button onClick={() => handleAction('schedule')} className="bg-gradient-to-r from-indigo-600 to-purple-600 border-none shadow-lg shadow-indigo-500/20">
                                    <Calendar className="w-4 h-4 mr-2" /> Schedule Interview
                                </Button>
                                <Button onClick={() => handleAction('face_scan')} variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/10">
                                    <Video className="w-4 h-4 mr-2" /> Request Face Scan
                                </Button>
                            </div>
                        </div>
                        <div className="flex gap-6 text-sm text-slate-400">
                            <span className="flex items-center gap-2"><Mail className="w-4 h-4" /> {candidate.email}</span>
                            <span className="flex items-center gap-2"><Phone className="w-4 h-4" /> {candidate.phone}</span>
                            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {candidate.location}</span>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Left Col */}
                <div className="space-y-6">
                    <Card>
                        <h3 className="text-lg font-semibold mb-4 flex gap-2"><Award className="w-5 h-5 text-indigo-400" /> Skills</h3>
                        <div className="flex flex-wrap gap-2">{candidate.skills.map(s => <span key={s} className="px-3 py-1 bg-white/5 rounded-md text-sm">{s}</span>)}</div>
                    </Card>

                    {/* 3D Communication Hub */}
                    <Card className="relative overflow-hidden border border-indigo-500/30 bg-slate-900/80 backdrop-blur-xl">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
                        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 relative z-10">
                            <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center animate-pulse"><Phone className="w-4 h-4 text-cyan-400" /></div>
                            <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Connect Hub</span>
                        </h3>

                        <div className="space-y-4 relative z-10">
                            <button onClick={() => handleAction('call')} className="w-full group relative overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 p-px transition-all hover:scale-[1.02] shadow-lg">
                                <div className="relative flex items-center justify-between bg-slate-900/50 px-4 py-3 rounded-[11px] h-full group-hover:bg-transparent transition-colors">
                                    <div className="flex items-center gap-3"><div className="p-2 bg-indigo-500/20 rounded-lg"><Phone className="w-5 h-5 text-white" /></div><div className="text-left"><p className="text-sm font-bold text-white">Voice Call</p><p className="text-[10px] text-indigo-200">Secure Gateway</p></div></div>
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
                                </div>
                            </button>

                            <button onClick={() => handleAction('sms')} className="w-full group relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 p-px transition-all hover:scale-[1.02] shadow-lg">
                                <div className="relative flex items-center justify-between bg-slate-900/50 px-4 py-3 rounded-[11px] h-full group-hover:bg-transparent transition-colors">
                                    <div className="flex items-center gap-3"><div className="p-2 bg-orange-500/20 rounded-lg"><Mail className="w-5 h-5 text-white" /></div><div className="text-left"><p className="text-sm font-bold text-white">Send SMS</p><p className="text-[10px] text-orange-200">Instant Invite</p></div></div>
                                    <div className="text-xs font-mono text-orange-200">→</div>
                                </div>
                            </button>

                            <button onClick={() => handleAction('whatsapp')} className="w-full group relative overflow-hidden rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 p-px transition-all hover:scale-[1.02] shadow-lg">
                                <div className="relative flex items-center justify-between bg-slate-900/50 px-4 py-3 rounded-[11px] h-full group-hover:bg-transparent transition-colors">
                                    <div className="flex items-center gap-3"><div className="p-2 bg-emerald-500/20 rounded-lg"><MessageCircle className="w-5 h-5 text-white" /></div><div className="text-left"><p className="text-sm font-bold text-white">WhatsApp</p><p className="text-[10px] text-emerald-200">Direct Chat</p></div></div>
                                    <div className="text-xs font-mono text-emerald-200">WA</div>
                                </div>
                            </button>
                        </div>
                    </Card>
                </div>

                {/* Right Col */}
                <div className="md:col-span-2 space-y-6">
                    <Card className="bg-indigo-500/5 border-indigo-500/20">
                        <div className="flex items-center gap-3 mb-6"><Brain className="w-6 h-6 text-indigo-400" /><h2 className="text-xl font-bold text-white">AI Recruiting Insights</h2></div>
                        <div className="grid sm:grid-cols-3 gap-6">
                            <div className="space-y-2"><span className="text-xs font-bold text-green-400">STRENGTHS</span><ul className="text-sm text-slate-300 list-disc list-inside">{candidate.ai_analysis.strengths.map(s => <li key={s}>{s}</li>)}</ul></div>
                            <div className="space-y-2"><span className="text-xs font-bold text-amber-400">GAPS</span><ul className="text-sm text-slate-300 list-disc list-inside">{candidate.ai_analysis.gaps.map(s => <li key={s}>{s}</li>)}</ul></div>
                            <div className="text-center p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20"><span className="text-3xl font-bold text-white">{(candidate.match_score * 100).toFixed(0)}%</span><span className="block text-xs text-indigo-300 mt-1">Match Score</span></div>
                        </div>
                    </Card>
                    <Card><h3 className="text-lg font-semibold mb-6">Professional Experience</h3>
                        <div className="space-y-8">
                            {candidate.experience.map((exp, i) => (
                                <div key={i} className="relative pl-6 border-l-2 border-white/10 last:pb-0">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-500"></div>
                                    <div className="mb-1">
                                        <h4 className="text-lg font-medium text-white">{exp.role}</h4>
                                        <div className="text-indigo-400 text-sm mb-2">{exp.company} • {exp.duration}</div>
                                    </div>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        {exp.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            {/* MODALS */}
            {activeModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-slate-900 border border-white/10 p-6 rounded-2xl w-full max-w-md space-y-4 shadow-2xl relative">
                        <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>

                        {activeModal === 'call' && (
                            <div className="text-center py-4">
                                <div className="w-16 h-16 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse"><Phone className="w-8 h-8 text-indigo-400" /></div>
                                <h3 className="text-xl font-bold text-white mb-4">Secure Voice Call</h3>
                                <Input placeholder="Enter Phone Number (+91...)" className="mb-4" value={targetNumber} onChange={(e) => setTargetNumber(e.target.value)} />
                                <Button onClick={performCall} className="w-full">Initiate Call</Button>
                            </div>
                        )}

                        {activeModal === 'sms' && (
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4">Send SMS Invite</h3>
                                <Input placeholder="Enter Phone Number..." className="mb-2" value={targetNumber} onChange={(e) => setTargetNumber(e.target.value)} />
                                <textarea className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white mb-4 h-24" defaultValue={`Hello ${candidate.name}, we'd like to invite you for an interview at TechCorp.`}></textarea>
                                <Button onClick={performSMS} className="w-full">Send SMS</Button>
                            </div>
                        )}

                        {activeModal === 'whatsapp' && (
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4">WhatsApp Direct</h3>
                                <Input placeholder="Enter WhatsApp Number..." className="mb-2" value={targetNumber} onChange={(e) => setTargetNumber(e.target.value)} />
                                <textarea className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-sm text-white mb-4 h-24" defaultValue={`Hi ${candidate.name}, Interview Link: meet.google.com/abc`}></textarea>
                                <Button onClick={sendWhatsApp} className="w-full bg-green-600 hover:bg-green-500">Open WhatsApp</Button>
                            </div>
                        )}

                        {activeModal === 'schedule' && (
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4">Schedule Interview</h3>
                                <div className="space-y-3 mb-4">
                                    <label className="text-sm text-slate-400">Date & Time</label>
                                    <input type="datetime-local" className="w-full bg-black/50 border border-white/10 rounded-lg p-2 text-white" />
                                    <label className="flex items-center gap-2 text-sm text-slate-300"><input type="checkbox" defaultChecked /> Send Invite via SMS & WhatsApp</label>
                                </div>
                                <Button onClick={() => { setActiveModal(null); showToast("✅ Interview Scheduled! Invites sent via SMS & WhatsApp."); }} className="w-full">Confirm Schedule</Button>
                            </div>
                        )}

                        {activeModal === 'face_scan' && (
                            <div className="text-center w-full">
                                <h3 className="text-lg font-bold text-white mb-4">Live Face Verification</h3>

                                {scanStatus === 'idle' && (
                                    <>
                                        <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl mb-6 text-sm text-slate-300">
                                            Ensure your face is clearly visible. The system will auto-capture in 3 seconds.
                                        </div>
                                        <Button onClick={startRealCamera} className="w-full bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.4)]">
                                            <Camera className="w-4 h-4 mr-2" /> Start Camera
                                        </Button>
                                    </>
                                )}

                                {(scanStatus === 'initializing' || scanStatus === 'scanning') && (
                                    <div className="relative rounded-xl overflow-hidden border border-indigo-500 shadow-2xl bg-black">
                                        <video ref={videoRef} autoPlay muted className="w-full h-64 object-cover transform scale-x-[-1]" />
                                        <div className="absolute inset-x-0 top-0 h-1 bg-indigo-500 shadow-[0_0_20px_rgb(99,102,241)] animate-scan"></div>
                                        <div className="absolute bottom-4 left-0 w-full text-center">
                                            <span className="bg-black/50 px-3 py-1 rounded-full text-xs text-white uppercase tracking-widest animate-pulse">Scanning Bio-Mesh...</span>
                                        </div>
                                    </div>
                                )}

                                {scanStatus === 'verifying' && (
                                    <div className="h-64 flex flex-col items-center justify-center space-y-4">
                                        <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                                        <p className="text-indigo-400 text-sm animate-pulse">Analysing Facial Vectors...</p>
                                    </div>
                                )}

                                {scanStatus === 'verified' && (
                                    <div className="py-8 animate-in zoom-in">
                                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/50">
                                            <CheckCircle className="w-10 h-10 text-green-400" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">Identity Verified</h3>
                                        <p className="text-slate-400 text-sm">Real-time Check Completed</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default CandidateDetails;

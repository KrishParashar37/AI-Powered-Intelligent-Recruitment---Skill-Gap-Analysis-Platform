import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input } from '../components/ui/components';
import { Send, Lock, Mail } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Authentication State
    const [authStep, setAuthStep] = useState('login'); // 'login', 'sms_otp', 'call_otp', 'face_verify'
    const [riskLevel, setRiskLevel] = useState('low'); // 'low', 'medium', 'high'
    const [verificationStatus, setVerificationStatus] = useState('');

    // Call OTP State
    const [callStatus, setCallStatus] = useState('idle'); // 'idle', 'calling', 'active'
    const [timer, setTimer] = useState(0);

    // Timer Logic
    React.useEffect(() => {
        let interval;
        if (timer > 0) {
            interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [timer]);

    const startVoiceCall = () => {
        setCallStatus('calling');
        // Simulate picking up call logic
        setTimeout(() => {
            setCallStatus('active');
            setTimer(30); // 30s validity/resend timer
        }, 3000);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!email || !password) return;

        // SIMULATE AI RISK ANALYSIS ENGINE
        const randomRisk = Math.random();
        let detectedRisk = 'low';

        // 50% Low, 20% Medium (SMS), 15% High (Voice Call), 15% Critical (Face)
        if (randomRisk > 0.85) detectedRisk = 'critical';
        else if (randomRisk > 0.70) detectedRisk = 'high';
        else if (randomRisk > 0.50) detectedRisk = 'medium';

        console.log(`AI Risk Engine Analysis: ${detectedRisk.toUpperCase()} Risk Detected`);
        setRiskLevel(detectedRisk);

        if (detectedRisk === 'low') {
            completeLogin();
        } else if (detectedRisk === 'medium') {
            setAuthStep('sms_otp');
        } else if (detectedRisk === 'high') {
            setAuthStep('call_otp');
            setCallStatus('idle'); // Ensure we start at idle
        } else {
            setAuthStep('face_verify');
        }
    };

    const verifyOtp = () => {
        completeLogin();
    };

    const verifyFace = () => {
        setVerificationStatus('Initializing Camera & AI Models...');

        setTimeout(() => {
            setVerificationStatus('Checking Liveness (Please Blink)...');
            // Simulate Liveness Check
            setTimeout(() => {
                setVerificationStatus('Generating Face Embeddings (DeepFace)...');
                // Simulate Embedding Generation
                setTimeout(() => {
                    setVerificationStatus('Computing Cosine Similarity (Match > 85%)...');
                    // Simulate Final Match
                    setTimeout(() => {
                        completeLogin();
                    }, 1500);
                }, 1500);
            }, 1500);
        }, 1500);
    };

    const completeLogin = () => {
        login(email, password);
        const from = location.state?.from?.pathname || "/home";
        navigate(from, { replace: true });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#050510] px-6 relative overflow-hidden font-sans">
            {/* 3D Background Elements */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] mix-blend-screen animate-blob"></div>
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[120px] mix-blend-screen animate-blob animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[100px] animate-pulse"></div>

            <Card className="w-full max-w-md p-8 relative z-10 space-y-8 bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(8,_112,_184,_0.7)] rounded-3xl overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/10 before:to-transparent before:pointer-events-none">

                {/* 3D Header Glow */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_20px_rgba(6,182,212,0.8)]"></div>

                <div className="text-center space-y-4 relative">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-lg shadow-indigo-500/50 mb-2 transform hover:scale-110 transition-transform duration-300">
                        <Lock className="w-8 h-8 text-white drop-shadow-md" />
                    </div>
                    <h1 className="text-3xl font-bold text-white tracking-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                        Secure Access
                    </h1>
                    <p className="text-slate-300 text-sm font-medium tracking-wide uppercase opacity-80">AI-Powered Recruitment Core</p>
                </div>

                {authStep === 'login' && (
                    <form onSubmit={handleLogin} className="space-y-6 relative">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-cyan-400 uppercase tracking-widest ml-1">EmailID</label>
                            <div className="relative group">
                                <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
                                <Input
                                    type="email"
                                    placeholder="recruiter@company.com"
                                    className="pl-10 h-11 bg-black/40 border-white/10 focus:border-cyan-500/50 focus:ring-cyan-500/20 rounded-xl text-white placeholder:text-slate-600 shadow-inner"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-cyan-400 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
                                <Input
                                    type="password"
                                    placeholder="••••••••"
                                    className="pl-10 h-11 bg-black/40 border-white/10 focus:border-cyan-500/50 focus:ring-cyan-500/20 rounded-xl text-white placeholder:text-slate-600 shadow-inner"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-12 text-base font-bold bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-transparent rounded-xl transform hover:-translate-y-1 transition-all duration-200"
                        >
                            INITIATE LOGIN SEQUENCE <Send className="w-4 h-4 ml-2" />
                        </Button>

                        <div className="text-center">
                            <span className="text-xs font-mono text-cyan-500/80 animate-pulse">● AI NEURAL ENGINE ACTIVE</span>
                        </div>
                    </form>
                )}

                {authStep === 'sms_otp' && (
                    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
                        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-center shadow-[inset_0_0_20px_rgba(245,158,11,0.1)]">
                            <p className="text-amber-400 font-bold mb-1 drop-shadow-sm">⚠️ MEDIUM RISK DETECTED</p>
                            <p className="text-xs text-amber-200/70">Unusual Location Activity</p>
                        </div>
                        <div className="space-y-3">
                            <label className="text-xs font-semibold text-amber-400 uppercase tracking-widest text-center block">Enter SMS Code</label>
                            <Input type="text" placeholder="• • • • • •" className="text-center tracking-[1em] text-2xl font-mono h-14 bg-black/40 border-amber-500/30 text-white rounded-xl focus:border-amber-500 focus:ring-amber-500/20" />
                        </div>
                        <Button
                            onClick={verifyOtp}
                            className="w-full h-12 font-bold bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 shadow-[0_0_20px_rgba(245,158,11,0.4)] rounded-xl"
                        >
                            VERIFY IDENTITY
                        </Button>

                        <div className="text-center pt-2">
                            <button className="text-xs font-medium text-slate-400 hover:text-white underline decoration-dashed underline-offset-4 transition-colors">
                                Didn't receive code? Resend
                            </button>
                        </div>
                    </div>
                )}

                {authStep === 'call_otp' && (
                    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
                        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-center shadow-[inset_0_0_20px_rgba(239,68,68,0.1)]">
                            <p className="text-red-400 font-extrabold mb-1 drop-shadow-sm">🚨 HIGH SECURITY ALERT</p>
                            <p className="text-xs text-red-200/70">New Device Detected</p>
                        </div>

                        {callStatus === 'idle' && (
                            <div className="text-center space-y-6 py-4">
                                <div className="relative inline-block group cursor-pointer" onClick={startVoiceCall}>
                                    <div className="absolute inset-0 bg-red-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 rounded-full"></div>
                                    <div className="w-24 h-24 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full border-2 border-red-500/30 flex items-center justify-center relative z-10 shadow-2xl group-hover:scale-105 transition-transform duration-300">
                                        <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-orange-600 rounded-full flex items-center justify-center shadow-inner">
                                            <span className="text-4xl filter drop-shadow-lg">📞</span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-white font-bold text-lg mb-1">Secure Voice Channel</p>
                                    <p className="text-slate-400 text-sm max-w-[200px] mx-auto">Click the button above to receive an automated verification call.</p>
                                </div>

                                <Button onClick={startVoiceCall} className="w-full bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-300">
                                    Call My Registered Number
                                </Button>
                            </div>
                        )}

                        {callStatus === 'calling' && (
                            <div className="flex flex-col items-center justify-center py-8 space-y-6">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-green-500/30 rounded-full animate-ping duration-[2000ms]"></div>
                                    <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping delay-75 duration-[2000ms]"></div>
                                    <div className="relative z-10 w-24 h-24 bg-slate-800 rounded-full border-2 border-green-500/50 flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                                        📲
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="text-green-400 font-bold text-lg animate-pulse">CONNECTING...</p>
                                    <p className="text-slate-500 text-sm">Priority Line: +1 (555) ***-9988</p>
                                </div>
                            </div>
                        )}

                        {callStatus === 'active' && (
                            <div className="space-y-4">
                                <div className="text-center p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                                    <p className="text-xs font-bold text-green-400 uppercase tracking-widest animate-pulse">● LIVE CALL ACTIVE</p>
                                </div>
                                <div className="space-y-2">
                                    <Input type="text" placeholder="• • • • • •" className="text-center tracking-[1em] text-2xl font-mono h-14 bg-black/40 border-green-500/30 text-white rounded-xl focus:border-green-500 focus:ring-green-500/20" />
                                </div>

                                <Button onClick={verifyOtp} className="w-full h-12 bg-green-600 hover:bg-green-500 font-bold shadow-[0_0_20px_rgba(34,197,94,0.4)] rounded-xl">
                                    VERIFY VOICE CODE
                                </Button>

                                <div className="text-center pt-2">
                                    {timer > 0 ? (
                                        <p className="text-xs font-mono text-slate-400">Code expires in <span className="text-white font-bold">00:{timer < 10 ? `0${timer}` : timer}</span></p>
                                    ) : (
                                        <Button variant="ghost" onClick={startVoiceCall} className="text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10">
                                            Request New Call
                                        </Button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {authStep === 'face_verify' && (
                    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
                        <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl text-center shadow-[inset_0_0_20px_rgba(168,85,247,0.1)]">
                            <p className="text-purple-400 font-extrabold mb-1 drop-shadow-sm">👁️ CRITICAL RISK</p>
                            <p className="text-xs text-purple-200/70">Biometric Verification Required</p>
                        </div>

                        <div className="h-56 w-full bg-black/60 rounded-2xl border-2 border-dashed border-purple-500/30 flex items-center justify-center relative overflow-hidden group">
                            {/* Face Scan Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent pointer-events-none"></div>
                            <div className="absolute inset-x-0 top-0 h-1 bg-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.5)] animate-scan"></div>

                            {verificationStatus ? (
                                <div className="text-center space-y-4 z-10 w-full px-4">
                                    <div className="w-16 h-16 border-4 border-t-purple-500 border-r-purple-500/30 border-b-purple-500/10 border-l-purple-500/30 rounded-full animate-spin mx-auto"></div>
                                    <div className="bg-black/80 backdrop-blur-md py-2 px-4 rounded-full border border-white/10 inline-block">
                                        <p className="text-purple-300 text-xs font-mono animate-pulse">{verificationStatus}</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center z-10">
                                    <div className="w-20 h-20 bg-slate-800/80 rounded-full mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/10">
                                        <span className="text-4xl">📷</span>
                                    </div>
                                    <p className="text-xs text-slate-400 font-mono">CAMERA FLIGHT CHECK: READY</p>
                                </div>
                            )}
                        </div>

                        <Button
                            onClick={verifyFace}
                            className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 font-bold shadow-[0_0_20px_rgba(168,85,247,0.4)] rounded-xl"
                            disabled={!!verificationStatus}
                        >
                            {verificationStatus ? "PROCESSING..." : "INITIATE FACE SCAN"}
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default Login;

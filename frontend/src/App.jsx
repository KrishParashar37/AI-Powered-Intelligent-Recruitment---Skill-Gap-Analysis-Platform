import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LogOut, User } from 'lucide-react';
import Landing from './pages/Landing';
import CandidateDashboard from './pages/CandidateDashboard';
import RecruiterDashboard from './pages/RecruiterDashboard';
import Login from './pages/Login';
import CandidateDetails from './pages/CandidateDetails';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return null; // or a spinner

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Don't show header on login page
  const location = useLocation();
  if (location.pathname === '/login') return null;

  if (!user) return null; // Or show public header

  return (
    <header className="p-4 border-b border-indigo-500/10 backdrop-blur-sm fixed w-full top-0 z-50 bg-slate-950/80">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/home" className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
          RecruitAI
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/candidate" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Candidate View</Link>
          <Link to="/recruiter" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Recruiter View</Link>

          <div className="h-6 w-px bg-white/10"></div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                <User className="w-4 h-4 text-indigo-400" />
              </div>
              <span className="hidden md:inline">{user.email}</span>
            </div>
            <button
              onClick={() => { logout(); navigate('/login'); }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-red-500/10 hover:text-red-400 text-sm transition-colors text-slate-400"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Sign Out</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500 selection:text-white">
          <Header />
          <main className="pt-20">
            <Routes>
              <Route path="/login" element={<Login />} />

              {/* Protected Routes */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/home" element={
                <ProtectedRoute>
                  <Landing />
                </ProtectedRoute>
              } />
              <Route path="/candidate" element={
                <ProtectedRoute>
                  <CandidateDashboard />
                </ProtectedRoute>
              } />
              <Route path="/recruiter" element={
                <ProtectedRoute>
                  <RecruiterDashboard />
                </ProtectedRoute>
              } />
              <Route path="/candidate-details/:id" element={
                <ProtectedRoute>
                  <CandidateDetails />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

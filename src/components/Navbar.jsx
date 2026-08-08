import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  BrainCircuit, 
  User, 
  LogOut, 
  ChevronDown, 
  Bell, 
  Menu, 
  X,
  Flame,
  Award,
  Cpu
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ toggleSidebar, isSidebarOpen }) {
  const { user, logoutUser, activeModel, openModelModal } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 py-3 transition-all duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left Section: Mobile Toggle & Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors md:hidden"
            aria-label="Toggle Sidebar"
          >
            {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-200">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-indigo-100 to-indigo-400 bg-clip-text text-transparent">
                  CODEX
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  AI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide">Interview Simulator</p>
            </div>
          </Link>
        </div>

        {/* Right Section: User Profile & Actions */}
        <div className="flex items-center gap-3 lg:gap-5">
          {/* Active AI Model Pill Button */}
          <button
            onClick={openModelModal}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-950/40 hover:bg-indigo-950/70 border border-indigo-500/30 text-xs transition-colors cursor-pointer"
            title="Click to configure AI Model"
          >
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-300 font-semibold">{activeModel?.name || 'Gemini 1.5 Pro'}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </button>

          {/* Quick Readiness Score Pill */}
          {user && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs">
              <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
              <span className="text-slate-400 font-medium">Readiness:</span>
              <span className="font-bold text-indigo-400">{user.readinessScore || 78}%</span>
            </div>
          )}

          {/* Quick Practice CTA */}
          <Link
            to="/interview/new"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-xs tracking-wide shadow-md shadow-indigo-600/20 hover:shadow-indigo-500/35 transition-all duration-200"
          >
            <Sparkles className="w-4 h-4" />
            <span>Start Practice</span>
          </Link>

          {/* User Menu */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all duration-200"
              >
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                  alt={user.name}
                  className="w-9 h-9 rounded-lg object-cover ring-2 ring-indigo-500/30"
                />
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold text-slate-200 line-clamp-1">{user.name}</p>
                  <p className="text-[10px] text-slate-400 line-clamp-1">{user.role || 'Candidate'}</p>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {dropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  onClick={() => setDropdownOpen(false)}
                >
                  <div className="px-4 py-2.5 border-b border-slate-800">
                    <p className="text-xs font-bold text-white">{user.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                  </div>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      openModelModal();
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-cyan-300 hover:bg-slate-800/70 transition-colors"
                  >
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <span>AI Model Settings</span>
                  </button>

                  <Link
                    to="/profile"
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 transition-colors"
                  >
                    <User className="w-4 h-4 text-indigo-400" />
                    <span>Candidate Profile</span>
                  </Link>

                  <Link
                    to="/performance"
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 transition-colors"
                  >
                    <Award className="w-4 h-4 text-cyan-400" />
                    <span>Performance Stats</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition-colors border-t border-slate-800 mt-1"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}


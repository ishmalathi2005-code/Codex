import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Code2, 
  Users, 
  Flame, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Target, 
  BrainCircuit,
  Award,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { interviewService } from '../api/interviewService';

export default function Dashboard() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await interviewService.getHistory();
        setHistory(data);
      } catch (err) {
        console.error('Failed to load history:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const readinessScore = user?.readinessScore || 78;

  return (
    <div className="space-y-8">
      {/* Welcome Banner & Readiness Overview */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-950 border border-indigo-500/20 p-6 sm:p-8">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-8 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>AI Interview Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Hello, {user?.name || 'Candidate'}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Target Role: <span className="text-indigo-400 font-semibold">{user?.role || 'Software Engineer'}</span>. Ready to sharpen your technical coding and behavioral responses?
            </p>
          </div>

          {/* Readiness Score Badge */}
          <div className="flex items-center gap-4 bg-slate-900/80 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-slate-800 shadow-xl shrink-0">
            <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600/15 border border-indigo-500/30">
              <span className="text-2xl font-black text-indigo-400">{readinessScore}%</span>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">AI Readiness Score</p>
              <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold mt-0.5">
                <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Job Ready (Top 15%)</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Based on {user?.interviewsCompleted || 12} practice sessions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/20">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Interviews Completed</p>
            <p className="text-xl font-bold text-white mt-0.5">{user?.interviewsCompleted || 12}</p>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/20">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Practice Time</p>
            <p className="text-xl font-bold text-white mt-0.5">{user?.hoursPracticed || 18.5} hrs</p>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Avg Evaluation</p>
            <p className="text-xl font-bold text-white mt-0.5">84 / 100</p>
          </div>
        </div>
      </div>

      {/* Quick Launch Cards */}
      <div>
        <h2 className="text-sm uppercase font-bold tracking-wider text-slate-400 mb-4">Launch New AI Interview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Technical Card */}
          <Link
            to="/interview/new?type=Technical"
            className="group relative overflow-hidden p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 group-hover:scale-110 transition-transform">
                <Code2 size={28} />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                Code & System Design
              </span>
            </div>

            <h3 className="text-lg font-bold text-white mt-4 group-hover:text-indigo-300 transition-colors">
              Technical Interview
            </h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Real-time coding questions, architecture design scenarios, live timers, and speech/text answer editor.
            </p>

            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 mt-5">
              <span>Start Technical Round</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* HR Behavioral Card */}
          <Link
            to="/interview/new?type=HR"
            className="group relative overflow-hidden p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 group-hover:scale-110 transition-transform">
                <Users size={28} />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                STAR Method & Communication
              </span>
            </div>

            <h3 className="text-lg font-bold text-white mt-4 group-hover:text-emerald-300 transition-colors">
              HR & Behavioral Interview
            </h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Conversational AI interviewer, audio recorder visualizer, leadership scenarios, and STAR analysis.
            </p>

            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mt-5">
              <span>Start HR Round</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>

      {/* Recent History & Skill Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Interview History */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm uppercase font-bold tracking-wider text-slate-400">Recent Interview Sessions</h2>
            <Link to="/history" className="text-xs font-semibold text-indigo-400 hover:underline flex items-center gap-1">
              <span>View All</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          <div className="space-y-3">
            {history.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="glass-card p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${
                    item.type === 'HR'
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                      : 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400'
                  }`}>
                    {item.type === 'HR' ? <Users size={20} /> : <Code2 size={20} />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-white">{item.tech || item.type} Interview</h4>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                        {item.difficulty}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                      {item.aiFeedback || 'Completed with comprehensive AI feedback.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 border-t sm:border-t-0 border-slate-800 pt-2 sm:pt-0">
                  <div className="text-right">
                    <p className="text-xs font-bold text-indigo-400">{item.overallScore}% Score</p>
                    <p className="text-[10px] text-slate-400">
                      {new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <Link
                    to={`/interview/results/${item.id}`}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
                  >
                    View Report
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Proficiency Widget */}
        <div className="space-y-4">
          <h2 className="text-sm uppercase font-bold tracking-wider text-slate-400">Skill Proficiency</h2>
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">React & Frontend</span>
                <span className="text-indigo-400">88%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full" style={{ width: '88%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Node.js & Backend</span>
                <span className="text-cyan-400">82%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: '82%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">System Design</span>
                <span className="text-emerald-400">76%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '76%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Behavioral (STAR)</span>
                <span className="text-amber-400">84%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '84%' }} />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <Link
                to="/improvement"
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-indigo-400 text-xs font-semibold transition-colors"
              >
                <Target size={14} />
                <span>View Skill Recommendations</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Target, 
  Sparkles, 
  BookOpen, 
  CheckSquare, 
  Square, 
  Code2, 
  ExternalLink, 
  PlayCircle,
  Award
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SkillImprovement() {
  const { user } = useAuth();
  const [completedTasks, setCompletedTasks] = useState([0]);

  const recommendations = [
    {
      id: 0,
      title: 'React Concurrent Mode & Fiber Architecture',
      category: 'React / Frontend',
      impact: 'High Impact',
      description: 'Understand interruptible rendering, useTransition, and how Fiber prioritizes high-frequency state updates.',
      resources: ['React Official Docs - Concurrent Rendering', 'Deep Dive into React Fiber Tree Diffing'],
    },
    {
      id: 1,
      title: 'Distributed System Design: Idempotency & Queue Retries',
      category: 'System Design',
      impact: 'High Impact',
      description: 'Practice designing message consumers with unique idempotency keys and exponential backoff retry strategies.',
      resources: ['Designing Data-Intensive Applications Ch. 11', 'System Design Interview Guide'],
    },
    {
      id: 2,
      title: 'STAR Method for High-Pressure Conflict Stories',
      category: 'HR / Behavioral',
      impact: 'Medium Impact',
      description: 'Formulate 2 concrete stories demonstrating technical compromise when refactoring legacy codebases.',
      resources: ['Behavioral Interview Story Framework Sheet'],
    },
  ];

  const toggleTask = (id) => {
    if (completedTasks.includes(id)) {
      setCompletedTasks(completedTasks.filter((t) => t !== id));
    } else {
      setCompletedTasks([...completedTasks, id]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">AI Skill Improvement Roadmap</h1>
          <p className="text-xs text-slate-400 mt-1">Actionable recommendations tailored to boost your candidate readiness score</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Tailored for {user?.role || 'Software Engineer'}</span>
        </div>
      </div>

      {/* Target Roadmap Card */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-400" />
            <h2 className="text-sm font-bold text-white">Target Skill Path Progress</h2>
          </div>
          <span className="text-xs font-bold text-indigo-400">
            {completedTasks.length} of {recommendations.length} Tasks Completed
          </span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-300"
            style={{ width: `${(completedTasks.length / recommendations.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Action Items List */}
      <div className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Recommended Action Items</h2>

        <div className="space-y-4">
          {recommendations.map((item) => {
            const isDone = completedTasks.includes(item.id);
            return (
              <div
                key={item.id}
                className={`glass-panel p-6 rounded-3xl border transition-all ${
                  isDone ? 'border-slate-800 opacity-70 bg-slate-950/40' : 'border-indigo-900/40 bg-slate-900/60'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleTask(item.id)}
                      className="mt-1 text-slate-400 hover:text-indigo-400 transition-colors"
                    >
                      {isDone ? <CheckSquare className="w-5 h-5 text-emerald-400" /> : <Square className="w-5 h-5" />}
                    </button>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className={`text-sm font-bold ${isDone ? 'line-through text-slate-400' : 'text-white'}`}>
                          {item.title}
                        </h3>
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold">
                          {item.category}
                        </span>
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-semibold">
                          {item.impact}
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed pt-1">{item.description}</p>
                    </div>
                  </div>
                </div>

                {/* Recommended Reading Links */}
                <div className="mt-4 pt-3 border-t border-slate-800/80 pl-8 space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-400">Curated Learning Resources:</p>
                  {item.resources.map((res, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-indigo-300 hover:underline cursor-pointer">
                      <BookOpen size={12} className="text-indigo-400" />
                      <span>{res}</span>
                      <ExternalLink size={10} className="text-slate-400" />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Direct Practice Action CTA */}
      <div className="glass-panel p-6 rounded-3xl border border-indigo-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-white">Ready to test your upgraded skills?</h3>
          <p className="text-xs text-slate-400 mt-1">Start a fresh AI simulation targeting your weak spots.</p>
        </div>
        <Link
          to="/interview/new"
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 transition-all shrink-0"
        >
          <PlayCircle size={16} />
          <span>Launch Practice Session</span>
        </Link>
      </div>
    </div>
  );
}

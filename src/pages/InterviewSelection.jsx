import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Code2, 
  Users, 
  Sparkles, 
  PlayCircle, 
  Check, 
  Flame, 
  Layers, 
  Zap,
  ArrowRight,
  Cpu
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function InterviewSelection() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'Technical';
  const { activeModel, openModelModal } = useAuth();

  const [type, setType] = useState(initialType);
  const [technology, setTechnology] = useState('React');
  const [difficulty, setDifficulty] = useState('Medium');
  const navigate = useNavigate();

  const techOptions = [
    { name: 'React', description: 'Hooks, Virtual DOM, Fiber, State Management' },
    { name: 'Node.js', description: 'Event Loop, Async I/O, Streams, Express APIs' },
    { name: 'Python', description: 'Decorators, Generators, Asyncio, Data Structures' },
    { name: 'System Design', description: 'Scalability, Load Balancers, Microservices, Caching' },
    { name: 'SQL', description: 'Queries, Indexing, Transactions, Query Optimization' },
    { name: 'Data Structures', description: 'Arrays, Graphs, Dynamic Programming, Trees' },
  ];

  const difficulties = [
    { label: 'Easy', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
    { label: 'Medium', color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10' },
    { label: 'Hard', color: 'text-rose-400 border-rose-500/30 bg-rose-500/10' },
  ];

  const handleStart = () => {
    const sessionId = `sim_${Date.now()}`;
    const params = new URLSearchParams({ tech: technology, difficulty });
    if (type === 'HR') {
      navigate(`/interview/hr/${sessionId}?${params.toString()}`);
    } else {
      navigate(`/interview/technical/${sessionId}?${params.toString()}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Configure AI Simulator</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Select Interview Mode & Setup</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">Customize your technology stack, difficulty target, and interview style</p>
        </div>

        {/* Active Model Pill Banner */}
        <button
          onClick={openModelModal}
          className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900 border border-indigo-500/30 hover:border-indigo-500/60 transition-all text-left cursor-pointer group shrink-0"
        >
          <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 group-hover:scale-105 transition-transform">
            <Cpu size={18} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">AI Engine</p>
            <p className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
              {activeModel?.name || 'Gemini 1.5 Pro'}
            </p>
          </div>
        </button>
      </div>

      {/* 1. Interview Type Selection */}
      <div className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Step 1: Choose Interview Type</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            onClick={() => setType('Technical')}
            className={`cursor-pointer p-5 rounded-2xl border transition-all ${
              type === 'Technical'
                ? 'bg-indigo-950/40 border-indigo-500 shadow-lg shadow-indigo-500/20 ring-1 ring-indigo-500'
                : 'glass-card border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-xl bg-indigo-600/20 text-indigo-400">
                <Code2 size={24} />
              </div>
              {type === 'Technical' && (
                <span className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-white">
                  <Check size={14} />
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-white mt-4">Technical & Coding Round</h3>
            <p className="text-xs text-slate-400 mt-1">
              AI questions, live timer, code solution editor, and technical evaluation.
            </p>
          </div>

          <div
            onClick={() => setType('HR')}
            className={`cursor-pointer p-5 rounded-2xl border transition-all ${
              type === 'HR'
                ? 'bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-500'
                : 'glass-card border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-xl bg-emerald-600/20 text-emerald-400">
                <Users size={24} />
              </div>
              {type === 'HR' && (
                <span className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                  <Check size={14} />
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-white mt-4">HR & Behavioral Round</h3>
            <p className="text-xs text-slate-400 mt-1">
              Conversational avatar, voice speech recorder, STAR framework evaluation.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Tech Selection (Only for Technical) */}
      {type === 'Technical' && (
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Step 2: Choose Primary Tech Domain</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {techOptions.map((item) => {
              const isSelected = technology === item.name;
              return (
                <div
                  key={item.name}
                  onClick={() => setTechnology(item.name)}
                  className={`cursor-pointer p-4 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-slate-900 border-indigo-500 ring-1 ring-indigo-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <p className="text-xs font-bold text-white flex items-center justify-between">
                    <span>{item.name}</span>
                    {isSelected && <Check size={14} className="text-indigo-400" />}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Difficulty Target */}
      <div className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {type === 'Technical' ? 'Step 3: Select Difficulty' : 'Step 2: Select Difficulty Target'}
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {difficulties.map((diff) => {
            const isSelected = difficulty === diff.label;
            return (
              <button
                key={diff.label}
                type="button"
                onClick={() => setDifficulty(diff.label)}
                className={`py-3 px-4 rounded-xl text-xs font-bold transition-all border ${
                  isSelected
                    ? `${diff.color} ring-2 ring-indigo-500/50 shadow-md`
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800'
                }`}
              >
                {diff.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Launch CTA */}
      <div className="pt-4 border-t border-slate-800 flex justify-end">
        <button
          onClick={handleStart}
          className="flex items-center gap-3 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-extrabold text-sm tracking-wide shadow-xl shadow-indigo-600/30 transition-all hover:scale-[1.02]"
        >
          <PlayCircle size={20} />
          <span>Launch AI Interview Simulator</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}


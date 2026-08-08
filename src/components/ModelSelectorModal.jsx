import React, { useState } from 'react';
import { 
  Cpu, 
  Sparkles, 
  X, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  Key, 
  Sliders, 
  Bot,
  BrainCircuit
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AI_MODELS = [
  {
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'Google DeepMind',
    recommended: true,
    badge: 'Deep Reasoning',
    description: 'Best for complex system design, deep algorithm analysis, and architectural review.',
    latency: 'Fast (~1.2s)',
    contextWindow: '2M tokens',
    color: 'from-indigo-500 to-cyan-400',
  },
  {
    id: 'gemini-1.5-flash',
    name: 'Gemini 1.5 Flash',
    provider: 'Google DeepMind',
    badge: 'Ultra Fast',
    description: 'Optimized for high-speed voice responses, rapid HR behavioral rounds, and live feedback.',
    latency: 'Instant (~0.4s)',
    contextWindow: '1M tokens',
    color: 'from-amber-400 to-amber-600',
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    badge: 'Code Specialist',
    description: 'Versatile multi-modal model for code refactoring and detailed STAR method feedback.',
    latency: 'Normal (~1.8s)',
    contextWindow: '128k tokens',
    color: 'from-emerald-400 to-teal-600',
  },
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    badge: 'Strict Accuracy',
    description: 'Exceptional nuance detection, strict edge-case analysis, and bug hunting.',
    latency: 'Fast (~1.4s)',
    contextWindow: '200k tokens',
    color: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'deepseek-r1',
    name: 'CODEX DeepSeek R1',
    provider: 'DeepSeek',
    badge: 'Reasoning Specialist',
    description: 'Chain-of-thought mathematical logic and data structures specialist.',
    latency: 'Moderate (~2.1s)',
    contextWindow: '64k tokens',
    color: 'from-blue-500 to-indigo-500',
  },
];

export const PERSONAS = [
  { id: 'strict_faang', label: 'Strict FAANG Architect', desc: 'Demands production scale, edge cases, and optimal space/time complexity.' },
  { id: 'tech_lead', label: 'Friendly Tech Lead', desc: 'Collaborative, gives hints when stuck, focuses on clean readable code.' },
  { id: 'hr_recruiter', label: 'Senior HR Specialist', desc: 'Evaluates communication clarity, STAR methodology, and team culture fit.' },
];

export default function ModelSelectorModal({ isOpen, onClose }) {
  const { activeModel, setActiveModel, persona, setPersona, strictness, setStrictness } = useAuth();
  const [apiKey, setApiKey] = useState(localStorage.getItem('codex_custom_api_key') || '');
  const [keySaved, setKeySaved] = useState(false);

  if (!isOpen) return null;

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    localStorage.setItem('codex_custom_api_key', apiKey);
    setKeySaved(true);
    setTimeout(() => setKeySaved(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel p-6 sm:p-8 rounded-3xl border border-indigo-500/30 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white tracking-tight flex items-center gap-2">
                <span>Configure AI Interviewer Model</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold uppercase">
                  Model Menu
                </span>
              </h2>
              <p className="text-xs text-slate-400">Select the LLM engine powering questions & live evaluation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Model Cards Selector Grid */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
            1. Select AI Model Engine
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {AI_MODELS.map((model) => {
              const isSelected = activeModel.id === model.id;
              return (
                <div
                  key={model.id}
                  onClick={() => setActiveModel(model)}
                  className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 ${
                    isSelected
                      ? 'bg-slate-900 border-indigo-500 ring-2 ring-indigo-500/40 shadow-lg shadow-indigo-500/10'
                      : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white">{model.name}</span>
                        {model.recommended && (
                          <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            Recommended
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400">{model.provider}</p>
                    </div>

                    {isSelected ? (
                      <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-slate-700 shrink-0" />
                    )}
                  </div>

                  <p className="text-[11px] text-slate-300 mt-2.5 leading-snug line-clamp-2">
                    {model.description}
                  </p>

                  <div className="flex items-center gap-3 text-[10px] text-slate-400 mt-3 pt-2 border-t border-slate-800/60">
                    <span className="flex items-center gap-1">
                      <Zap size={10} className="text-amber-400" />
                      {model.latency}
                    </span>
                    <span>•</span>
                    <span>{model.contextWindow}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Persona & Evaluation Strictness */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              2. Interviewer Persona
            </label>
            <div className="space-y-2">
              {PERSONAS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPersona(p.id)}
                  className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all ${
                    persona === p.id
                      ? 'bg-indigo-950/40 border-indigo-500 text-white font-semibold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="font-bold">{p.label}</div>
                  <div className="text-[10px] opacity-80 line-clamp-1">{p.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              3. Evaluation Strictness
            </label>
            <div className="space-y-2">
              {[
                { id: 'standard', label: 'Standard Balanced', desc: 'Fair scoring with constructive feedback' },
                { id: 'faang_strict', label: 'FAANG Unforgiving', desc: 'Strict deduction for non-optimal code' },
                { id: 'forgiving', label: 'Encouraging / Junior', desc: 'Focuses on foundational concepts & encouragement' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStrictness(s.id)}
                  className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all ${
                    strictness === s.id
                      ? 'bg-cyan-950/40 border-cyan-500 text-white font-semibold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="font-bold">{s.label}</div>
                  <div className="text-[10px] opacity-80 line-clamp-1">{s.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Optional Custom API Key */}
        <div className="pt-2 border-t border-slate-800 space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Key size={12} className="text-amber-400" />
            <span>Optional Custom API Key Override</span>
          </label>
          <div className="flex gap-2">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Paste your Google Gemini or OpenAI API Key..."
              className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={handleSaveApiKey}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
            >
              {keySaved ? 'Saved!' : 'Save Key'}
            </button>
          </div>
          <p className="text-[10px] text-slate-400">Default CODEX high-throughput API endpoints are active if left blank.</p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all"
          >
            Apply Model Configuration
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Code2, RotateCcw, Copy, Check } from 'lucide-react';

export default function CodeEditor({ value, onChange, starterCode, language = 'javascript' }) {
  const [copied, setCopied] = React.useState(false);

  const handleReset = () => {
    if (starterCode) {
      onChange(starterCode);
    } else {
      onChange('');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lineCount = Math.max(8, value ? value.split('\n').length : 8);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-xl">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-indigo-400" />
          <span className="font-mono text-xs font-semibold text-slate-300 uppercase tracking-wider">
            {language} Solution Workspace
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title="Copy Code"
          >
            {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
            <span className="text-[11px]">{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title="Reset to starter snippet"
          >
            <RotateCcw size={12} />
            <span className="text-[11px]">Reset</span>
          </button>
        </div>
      </div>

      {/* Code Textarea with Line Numbers */}
      <div className="relative flex font-mono text-xs">
        {/* Line Numbers column */}
        <div className="select-none py-3 px-3 text-right bg-slate-900/60 border-r border-slate-800/80 text-slate-400 font-mono">
          {Array.from({ length: lineCount }).map((_, i) => (
            <div key={i} className="leading-6">{i + 1}</div>
          ))}
        </div>

        {/* Editor input */}
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="// Type your technical response or code solution here..."
          className="w-full h-64 p-3 bg-transparent text-slate-100 placeholder-slate-400 focus:outline-none resize-none leading-6 font-mono selection:bg-indigo-600/40"
          spellCheck="false"
        />
      </div>
    </div>
  );
}

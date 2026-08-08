import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

export default function QuestionProgress({ currentIndex, totalQuestions, onSelectIndex }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto py-2 px-1">
      {Array.from({ length: totalQuestions }).map((_, idx) => {
        const isCompleted = idx < currentIndex;
        const isCurrent = idx === currentIndex;

        return (
          <button
            key={idx}
            onClick={() => onSelectIndex && onSelectIndex(idx)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 shrink-0 ${
              isCurrent
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 ring-2 ring-indigo-400/50'
                : isCompleted
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : isCurrent ? (
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            ) : (
              <Circle className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span>Q{idx + 1}</span>
          </button>
        );
      })}
    </div>
  );
}

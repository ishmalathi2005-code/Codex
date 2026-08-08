import React, { useState, useEffect } from 'react';
import { Clock, Pause, Play, AlertTriangle } from 'lucide-react';

export default function Timer({ initialSeconds = 300, onTimeUp, onTick }) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    let interval = null;
    if (isRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => {
          const next = prev - 1;
          if (onTick) onTick(next);
          if (next <= 0 && onTimeUp) {
            onTimeUp();
          }
          return next;
        });
      }, 1000);
    } else if (secondsLeft === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft, onTimeUp, onTick]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isWarning = secondsLeft < 60;

  return (
    <div
      className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl border transition-all duration-200 ${
        isWarning
          ? 'bg-rose-950/40 border-rose-500/50 text-rose-300 animate-pulse'
          : 'bg-slate-900 border-slate-800 text-slate-200'
      }`}
    >
      {isWarning ? (
        <AlertTriangle className="w-4 h-4 text-rose-400" />
      ) : (
        <Clock className="w-4 h-4 text-indigo-400" />
      )}
      
      <span className="font-mono text-xs font-bold tracking-wider">
        {formatTime(secondsLeft)}
      </span>

      <button
        onClick={() => setIsRunning(!isRunning)}
        className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
        title={isRunning ? 'Pause Timer' : 'Resume Timer'}
      >
        {isRunning ? <Pause size={12} /> : <Play size={12} />}
      </button>
    </div>
  );
}

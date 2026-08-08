import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Square, Play, RefreshCw, Volume2, CheckCircle2 } from 'lucide-react';

export default function VoiceRecorder({ onRecordComplete, onTranscriptGenerated }) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordTime, setRecordTime] = useState(0);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordTime((t) => t + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleStartRecording = () => {
    setIsRecording(true);
    setRecordTime(0);
    setHasRecorded(false);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setHasRecorded(true);

    const simulatedTranscript = "In my previous experience, I focused on building scalable component patterns, maintaining state clarity with custom hooks, and ensuring thorough error boundaries across complex asynchronous operations.";

    if (onRecordComplete) onRecordComplete({ durationSeconds: recordTime });
    if (onTranscriptGenerated) onTranscriptGenerated(simulatedTranscript);
  };

  const formatSecs = (s) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Mic className={`w-4 h-4 ${isRecording ? 'text-rose-400 animate-pulse' : 'text-indigo-400'}`} />
          <span className="text-xs font-semibold text-slate-200">
            {isRecording ? 'Recording Live Speech...' : hasRecorded ? 'Voice Answer Recorded' : 'Voice Input Simulator'}
          </span>
        </div>
        <span className="font-mono text-xs font-semibold text-slate-400">
          {formatSecs(recordTime)}
        </span>
      </div>

      {/* Waveform visualizer */}
      <div className="h-12 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center justify-center gap-1.5 px-4">
        {isRecording ? (
          <div className="flex items-center gap-1.5 h-full">
            <span className="w-1.5 bg-indigo-500 rounded-full animate-pulse-wave-1"></span>
            <span className="w-1.5 bg-cyan-400 rounded-full animate-pulse-wave-2"></span>
            <span className="w-1.5 bg-indigo-400 rounded-full animate-pulse-wave-3"></span>
            <span className="w-1.5 bg-emerald-400 rounded-full animate-pulse-wave-4"></span>
            <span className="w-1.5 bg-indigo-500 rounded-full animate-pulse-wave-2"></span>
            <span className="w-1.5 bg-cyan-300 rounded-full animate-pulse-wave-1"></span>
          </div>
        ) : hasRecorded ? (
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium">
            <CheckCircle2 size={16} />
            <span>Audio waveform captured (Ready to evaluate)</span>
          </div>
        ) : (
          <p className="text-xs text-slate-400">Click Record to answer via speech input</p>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        {!isRecording ? (
          <button
            onClick={handleStartRecording}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-md shadow-indigo-600/25 transition-all"
          >
            <Mic size={14} />
            <span>{hasRecorded ? 'Re-record Speech' : 'Start Recording'}</span>
          </button>
        ) : (
          <button
            onClick={handleStopRecording}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs shadow-md shadow-rose-600/25 transition-all"
          >
            <Square size={14} />
            <span>Stop & Convert to Text</span>
          </button>
        )}

        {hasRecorded && !isRecording && (
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
          >
            {isPlaying ? <Volume2 size={14} className="text-cyan-400" /> : <Play size={14} />}
            <span>{isPlaying ? 'Playing Audio...' : 'Play Recording'}</span>
          </button>
        )}
      </div>
    </div>
  );
}

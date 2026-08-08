import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  BarChart3, 
  TrendingUp, 
  FileCheck, 
  RefreshCw, 
  ArrowRight, 
  Target,
  Clock,
  Code2,
  Users
} from 'lucide-react';
import { interviewService } from '../api/interviewService';

export default function InterviewResults() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const data = await interviewService.getHistoryById(id);
        setReport(data);
      } catch (err) {
        console.error('Error fetching report:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin" />
        <p className="text-xs text-slate-400 font-semibold">Generating AI Performance Evaluation Report...</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-sm text-slate-400">Report not found.</p>
        <Link to="/dashboard" className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (score >= 70) return 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10';
    return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 rounded-3xl border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-indigo-400 mb-1">
            <Sparkles size={12} />
            <span>AI Evaluation Report</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            {report.tech || report.type} Interview Results
          </h1>
          <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
            <span>Difficulty: <strong className="text-slate-200">{report.difficulty}</strong></span>
            <span>•</span>
            <span>Duration: <strong className="text-slate-200">{Math.round((report.durationSeconds || 300) / 60)} mins</strong></span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/interview/new"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors"
          >
            <RefreshCw size={14} />
            <span>Try Again</span>
          </Link>
          <Link
            to="/improvement"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-600/30 transition-colors"
          >
            <Target size={14} />
            <span>Skill Recommendations</span>
          </Link>
        </div>
      </div>

      {/* Overall Score & Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Overall Score Big Badge */}
        <div className="md:col-span-5 glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col items-center justify-center text-center space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Overall AI Performance</p>
          
          <div className="relative flex items-center justify-center w-28 h-28 rounded-3xl bg-indigo-600/15 border-2 border-indigo-500/40">
            <span className="text-4xl font-black text-indigo-400">{report.overallScore}%</span>
          </div>

          <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getScoreColor(report.overallScore)}`}>
            {report.overallScore >= 85 ? 'Strong Hire Recommendation' : report.overallScore >= 70 ? 'Proficient Candidate' : 'Needs Targeted Practice'}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="md:col-span-7 glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Core Competency Evaluation</h3>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Technical Accuracy & Depth</span>
                <span className="text-indigo-400">{report.scores?.accuracy || 85}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${report.scores?.accuracy || 85}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Communication & Structure</span>
                <span className="text-cyan-400">{report.scores?.communication || 88}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900">
                <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${report.scores?.communication || 88}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300">Problem Solving & Architecture</span>
                <span className="text-emerald-400">{report.scores?.problemSolving || 80}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900">
                <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${report.scores?.problemSolving || 80}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Detailed Feedback & Strengths/Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
          <h3 className="text-xs font-bold text-emerald-400 flex items-center gap-2 uppercase tracking-wider">
            <CheckCircle2 size={16} />
            <span>Key Strengths Identified</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-300">
            {(report.strengths || ['Good architectural pattern understanding', 'Clear structured delivery']).map((s, i) => (
              <li key={i} className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <span className="text-emerald-400 font-bold">•</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses / Growth Areas */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
          <h3 className="text-xs font-bold text-amber-400 flex items-center gap-2 uppercase tracking-wider">
            <Target size={16} />
            <span>Areas for Improvement</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-300">
            {(report.weaknesses || ['Provide more concrete edge case details', 'Quantify metrics in stories']).map((w, i) => (
              <li key={i} className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <span className="text-amber-400 font-bold">•</span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Detailed AI Feedback Paragraph */}
      <div className="glass-panel p-6 rounded-3xl border border-indigo-900/40 space-y-3 bg-gradient-to-b from-indigo-950/20 to-slate-950">
        <h3 className="text-xs font-bold text-indigo-300 flex items-center gap-2 uppercase tracking-wider">
          <Sparkles size={16} className="text-amber-400" />
          <span>AI Executive Summary & Feedback</span>
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          {report.aiFeedback}
        </p>
      </div>

      {/* Question Breakdown Accordion / List */}
      {report.answers && report.answers.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Question-by-Question Response Analysis
          </h3>

          <div className="space-y-4">
            {report.answers.map((ans, idx) => (
              <div key={idx} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white">
                    Q{idx + 1}: {ans.questionTitle || `Question ${idx + 1}`}
                  </h4>
                  <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
                    {ans.score || 85}% Score
                  </span>
                </div>

                <p className="text-xs text-slate-400">{ans.questionText}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Candidate Answer:</p>
                    <pre className="text-xs text-slate-200 font-mono whitespace-pre-wrap">{ans.userAnswer}</pre>
                  </div>

                  <div className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-900/40">
                    <p className="text-[10px] uppercase font-bold text-indigo-300 mb-1">AI Model Ideal Reference:</p>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">{ans.idealAnswer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Users, Bot, Mic, Sparkles, ChevronRight, CheckCircle2, Award } from 'lucide-react';
import Timer from '../components/Timer';
import QuestionProgress from '../components/QuestionProgress';
import VoiceRecorder from '../components/VoiceRecorder';
import { interviewService } from '../api/interviewService';

export default function HRInterview() {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [textAnswer, setTextAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [startTime] = useState(Date.now());

  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const qList = await interviewService.getQuestions('HR', 'General HR', 'Medium');
        setQuestions(qList);
      } catch (err) {
        console.error('Failed to load HR questions:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  const currentQ = questions[currentIndex];

  const handleNext = () => {
    // Save current answer
    if (currentQ) {
      setAnswers((prev) => ({
        ...prev,
        [currentQ.id]: textAnswer || 'Audio response submitted.',
      }));
    }
    setTextAnswer('');

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleSubmitSession();
    }
  };

  const handleSubmitSession = async () => {
    setSubmitting(true);
    const durationSeconds = Math.round((Date.now() - startTime) / 1000);

    const formattedAnswers = questions.map((q) => ({
      questionId: q.id,
      questionTitle: q.title,
      questionText: q.question,
      text: answers[q.id] || textAnswer || 'Detailed behavioral audio answer.',
      hasAudio: true,
    }));

    try {
      const report = await interviewService.submitInterview({
        type: 'HR',
        tech: 'Behavioral & Leadership',
        difficulty: 'Medium',
        answers: formattedAnswers,
        durationSeconds,
      });
      navigate(`/interview/results/${report.id}`);
    } catch (err) {
      console.error(err);
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-emerald-500/30 border-t-emerald-500 animate-spin" />
        <p className="text-xs text-slate-400 font-semibold">Initializing AI HR Conversational Avatar...</p>
      </div>
    );
  }

  if (!currentQ) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Session Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-600/20 border border-emerald-500/30 text-emerald-400">
            <Users size={20} />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white flex items-center gap-2">
              <span>HR Behavioral Simulation</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                STAR Method Focus
              </span>
            </h1>
            <p className="text-[11px] text-slate-400">Behavioral Question {currentIndex + 1} of {questions.length}</p>
          </div>
        </div>

        <Timer initialSeconds={300} onTimeUp={handleNext} />
      </div>

      <QuestionProgress
        currentIndex={currentIndex}
        totalQuestions={questions.length}
        onSelectIndex={(idx) => setCurrentIndex(idx)}
      />

      {/* AI Interviewer Avatar Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 text-center">
        <div className="relative inline-block">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-600 to-cyan-500 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/20 ring-4 ring-emerald-500/20">
            <Bot size={40} className="text-white animate-pulse" />
          </div>
          <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center text-[10px] text-white font-bold">
            ✓
          </span>
        </div>

        <div className="max-w-2xl mx-auto space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            AI Interviewer Speaking
          </span>
          <h2 className="text-lg font-bold text-white leading-snug">{currentQ.title}</h2>
          <p className="text-sm text-slate-200 leading-relaxed font-sans">{currentQ.question}</p>
        </div>

        {/* STAR framework helper pill */}
        <div className="inline-flex items-center gap-4 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
          <Award size={16} className="text-amber-400 shrink-0" />
          <span>Tip: Structure your answer using <strong>S</strong>ituation, <strong>T</strong>ask, <strong>A</strong>ction, <strong>R</strong>esult.</span>
        </div>
      </div>

      {/* Answer Submission Options */}
      <div className="space-y-4">
        <VoiceRecorder
          onTranscriptGenerated={(transcript) => {
            setTextAnswer((prev) => (prev ? prev + '\n' + transcript : transcript));
          }}
        />

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-300">
            Written Notes / Supplementary Response (Optional)
          </label>
          <textarea
            value={textAnswer}
            onChange={(e) => setTextAnswer(e.target.value)}
            placeholder="Type any additional context or points for the AI evaluator..."
            className="w-full h-28 p-3 rounded-2xl bg-slate-900 border border-slate-800 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-emerald-500 resize-none"
          />
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
          className="px-4 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs font-semibold hover:bg-slate-800 disabled:opacity-40"
        >
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={submitting}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-500 hover:from-emerald-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all"
        >
          {submitting ? (
            <span>Evaluating Audio Responses...</span>
          ) : (
            <>
              <span>{currentIndex === questions.length - 1 ? 'Finish & View HR Feedback' : 'Next HR Question'}</span>
              <ChevronRight size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

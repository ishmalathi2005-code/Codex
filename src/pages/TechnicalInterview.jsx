import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Code2, 
  Lightbulb, 
  ChevronRight, 
  Send, 
  HelpCircle, 
  Sparkles, 
  CheckCircle2,
  FileCode,
  Mic
} from 'lucide-react';
import Timer from '../components/Timer';
import QuestionProgress from '../components/QuestionProgress';
import CodeEditor from '../components/CodeEditor';
import VoiceRecorder from '../components/VoiceRecorder';
import { interviewService } from '../api/interviewService';
import Toast from '../components/Toast';

export default function TechnicalInterview() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const tech = searchParams.get('tech') || 'React';
  const difficulty = searchParams.get('difficulty') || 'Medium';

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [inputMode, setInputMode] = useState('code'); // 'code' | 'voice'
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [startTime] = useState(Date.now());
  const [toast, setToast] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const qList = await interviewService.getQuestions('Technical', tech, difficulty);
        setQuestions(qList);
        // Initialize starter answers
        const initialMap = {};
        qList.forEach((q) => {
          initialMap[q.id] = q.starterCode || '';
        });
        setAnswers(initialMap);
      } catch (err) {
        console.error('Failed to load questions:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [tech, difficulty]);

  const currentQ = questions[currentIndex];

  const handleAnswerChange = (val) => {
    if (!currentQ) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: val,
    }));
  };

  const handleNext = () => {
    setShowHint(false);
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
      text: answers[q.id] || '',
    }));

    try {
      const report = await interviewService.submitInterview({
        type: 'Technical',
        tech,
        difficulty,
        answers: formattedAnswers,
        durationSeconds,
      });
      navigate(`/interview/results/${report.id}`);
    } catch (err) {
      setToast({ message: 'Submission failed. Please try again.', type: 'error' });
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin" />
        <p className="text-xs text-slate-400 font-semibold">Generating AI Technical Questions for {tech} ({difficulty})...</p>
      </div>
    );
  }

  if (!currentQ) return null;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Top Session Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400">
            <Code2 size={20} />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white flex items-center gap-2">
              <span>{tech} Technical Simulation</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">
                {difficulty}
              </span>
            </h1>
            <p className="text-[11px] text-slate-400">Question {currentIndex + 1} of {questions.length}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Timer initialSeconds={360} onTimeUp={handleNext} />
        </div>
      </div>

      {/* Progress Bar Component */}
      <QuestionProgress
        currentIndex={currentIndex}
        totalQuestions={questions.length}
        onSelectIndex={(idx) => setCurrentIndex(idx)}
      />

      {/* Main Split Grid: Left Question Box / Right Editor Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Question Details & Hints */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-indigo-400">
              <Sparkles size={12} />
              <span>AI Question Prompt</span>
            </div>

            <h2 className="text-base font-bold text-white leading-snug">{currentQ.title}</h2>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">{currentQ.question}</p>

            {/* Expected Concepts */}
            {currentQ.expectedPoints && (
              <div className="pt-3 border-t border-slate-800/80 space-y-2">
                <p className="text-[11px] font-semibold text-slate-400">Key Evaluation Areas:</p>
                <ul className="space-y-1 text-xs text-slate-300">
                  {currentQ.expectedPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-indigo-400 mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* AI Hint Drawer Toggle */}
            <div className="pt-3 border-t border-slate-800">
              <button
                onClick={() => setShowHint(!showHint)}
                className="flex items-center gap-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
              >
                <Lightbulb size={14} />
                <span>{showHint ? 'Hide AI Hint' : 'Need an AI Hint?'}</span>
              </button>

              {showHint && currentQ.hints && (
                <div className="mt-2.5 p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-200 text-xs animate-in fade-in duration-200">
                  <p className="font-medium">💡 Hint: {currentQ.hints[0]}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Code Editor & Voice Input Switcher */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
              <button
                onClick={() => setInputMode('code')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  inputMode === 'code'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileCode size={14} />
                <span>Code Response</span>
              </button>

              <button
                onClick={() => setInputMode('voice')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  inputMode === 'voice'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Mic size={14} />
                <span>Voice Answer</span>
              </button>
            </div>
          </div>

          {inputMode === 'code' ? (
            <CodeEditor
              value={answers[currentQ.id] || ''}
              onChange={handleAnswerChange}
              starterCode={currentQ.starterCode}
              language={tech.toLowerCase() === 'python' ? 'python' : 'javascript'}
            />
          ) : (
            <VoiceRecorder
              onTranscriptGenerated={(transcript) => {
                const updated = (answers[currentQ.id] || '') + '\n\n// Voice Transcript:\n' + transcript;
                handleAnswerChange(updated);
              }}
            />
          )}

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs font-semibold hover:bg-slate-800 disabled:opacity-40 transition-colors"
            >
              Previous
            </button>

            <button
              onClick={handleNext}
              disabled={submitting}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all"
            >
              {submitting ? (
                <span>Submitting Evaluation...</span>
              ) : (
                <>
                  <span>{currentIndex === questions.length - 1 ? 'Finish & Evaluate' : 'Next Question'}</span>
                  <ChevronRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

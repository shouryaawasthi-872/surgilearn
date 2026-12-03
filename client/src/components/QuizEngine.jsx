import { useState, useEffect } from 'react';
import { CheckCircle2, Clock, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import api from '../services/api';
import useAuthStore from '../store/useAuthStore';

export default function QuizEngine({ surgeryId, questions = [] }) {
  const { user } = useAuthStore();
  const [answers, setAnswers] = useState({});
  const [showHints, setShowHints] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (submitted || questions.length === 0) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [submitted, questions.length]);

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 text-sm text-slate-500">
        No quiz questions available for this procedure yet.
      </div>
    );
  }

  const score = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correctAnswer ? acc + 1 : acc),
    0
  );

  const handleSubmit = async () => {
    setSubmitted(true);
    if (user && surgeryId) {
      await api.post('/study/quiz', { surgeryId, score, total: questions.length }).catch(() => {});
    }
  };

  const handleReset = () => {
    setAnswers({});
    setShowHints({});
    setSubmitted(false);
    setSeconds(0);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-5 py-3">
        <span className="text-sm font-semibold">
          Procedure Quiz ({questions.length} Questions)
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Clock className="w-4 h-4" />
          {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
        </span>
      </div>

      {questions.map((q, idx) => {
        const selected = answers[idx];
        const isCorrect = selected === q.correctAnswer;

        return (
          <div
            key={q._id || idx}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">
                {idx + 1}. {q.question}
              </p>
              {q.hint && !submitted && (
                <button
                  onClick={() => setShowHints((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className="inline-flex items-center gap-1 text-xs text-medical-600 dark:text-medical-400 shrink-0"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  Hint
                </button>
              )}
            </div>

            {showHints[idx] && !submitted && (
              <div className="text-xs p-2.5 rounded-xl bg-medical-50 dark:bg-medical-900/30 text-medical-700 dark:text-medical-300">
                Hint: {q.hint}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {q.options?.map((opt) => {
                const active = selected === opt;
                let btnStyle =
                  'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800';
                if (submitted) {
                  if (opt === q.correctAnswer) {
                    btnStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300';
                  } else if (active && !isCorrect) {
                    btnStyle = 'border-red-400 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300';
                  }
                } else if (active) {
                  btnStyle = 'border-medical-600 bg-medical-50 dark:bg-medical-900/30 text-medical-700 dark:text-medical-300';
                }

                return (
                  <button
                    key={opt}
                    disabled={submitted}
                    onClick={() => setAnswers((prev) => ({ ...prev, [idx]: opt }))}
                    className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition-colors ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div
                className={`text-xs p-3 rounded-xl flex items-start gap-2 ${
                  isCorrect
                    ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                    : 'bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-semibold">
                    {isCorrect ? 'Correct!' : `Correct answer: ${q.correctAnswer}.`}
                  </span>{' '}
                  {q.explanation}
                </div>
              </div>
            )}
          </div>
        );
      })}

      <div className="flex items-center justify-between pt-2">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            className="px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white text-sm font-medium"
          >
            Submit Quiz
          </button>
        ) : (
          <div className="flex items-center gap-4">
            <span className="text-base font-bold text-slate-900 dark:text-white">
              Score: {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
            </span>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium"
            >
              <RotateCcw className="w-4 h-4" />
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

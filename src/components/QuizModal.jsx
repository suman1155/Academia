import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle, 
  AlertCircle, 
  HelpCircle, 
  Award, 
  ArrowRight, 
  Loader2,
  Sparkles
} from 'lucide-react';

export default function QuizModal({ skillId, skillName, studentId, onClose, onQuizCompleted }) {
  const [loading, setLoading] = useState(true);
  const [quizData, setQuizData] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchQuiz();
  }, [skillId]);

  const fetchQuiz = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/quiz/${skillId}`);
      if (!res.ok) {
        throw new Error('Verification quiz not yet authored for this skill. Try REST API, Docker, or Python!');
      }
      const data = await res.json();
      setQuizData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (questionIndex, optionIndex) => {
    if (result) return; // Prevent changing after submission
    setUserAnswers(prev => ({
      ...prev,
      [questionIndex]: optionIndex
    }));
  };

  const handleSubmit = async () => {
    if (!quizData) return;
    const answeredCount = Object.keys(userAnswers).length;
    if (answeredCount < quizData.questions.length) {
      alert(`Please answer all ${quizData.questions.length} questions before submitting.`);
      return;
    }

    setSubmitting(true);
    try {
      const answersArray = quizData.questions.map((_, idx) => userAnswers[idx]);
      const res = await fetch('/api/quiz/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId,
          skillId,
          userAnswers: answersArray
        })
      });
      const data = await res.json();
      setResult(data);
      if (data.passed && onQuizCompleted) {
        onQuizCompleted(data);
      }
    } catch (err) {
      alert('Error submitting quiz: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl transition-all">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Skill Verification Assessment
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Verify knowledge of <span className="font-semibold text-indigo-600 dark:text-indigo-400">{skillName}</span> to upgrade to a Verified ✅ credential
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {loading && (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-500">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
              <p className="text-sm">Loading verified assessment rubric...</p>
            </div>
          )}

          {error && (
            <div className="p-5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm">Assessment Not Available</h4>
                  <p className="text-xs mt-1 text-amber-700 dark:text-amber-400">{error}</p>
                </div>
              </div>
            </div>
          )}

          {quizData && !result && (
            <div className="space-y-6">
              <div className="p-3.5 bg-indigo-50/60 dark:bg-indigo-950/30 rounded-xl border border-indigo-100 dark:border-indigo-800/40 text-xs text-indigo-700 dark:text-indigo-300 flex items-center justify-between">
                <span>📝 Passing threshold: 66% (2 of 3 correct answers)</span>
                <span className="font-medium">Industry Standard MCQs</span>
              </div>

              {quizData.questions.map((q, qIdx) => (
                <div key={q.id || qIdx} className="space-y-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                  <div className="flex items-start gap-2.5">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center justify-center">
                      {qIdx + 1}
                    </span>
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                      {q.question}
                    </h4>
                  </div>

                  <div className="space-y-2 pl-8">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = userAnswers[qIdx] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(qIdx, optIdx)}
                          className={`w-full text-left p-3 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-3 border ${
                            isSelected
                              ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 font-semibold shadow-sm'
                              : 'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                            isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-400'
                          }`}>
                            {isSelected ? '✓' : String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Results Screen */}
          {result && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border text-center space-y-3 ${
                result.passed 
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/70 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/70 text-rose-900 dark:text-rose-200'
              }`}>
                <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center text-white text-2xl shadow-lg bg-gradient-to-tr from-indigo-600 to-emerald-500">
                  {result.passed ? '🎉' : '📚'}
                </div>
                <h4 className="text-xl font-extrabold">
                  {result.passed ? 'Skill Verification Passed!' : 'Assessment Incomplete'}
                </h4>
                <p className="text-sm">
                  You scored <span className="font-bold text-base">{result.scorePct}%</span> ({result.correctCount} of {result.totalQuestions} correct)
                </p>
                {result.passed ? (
                  <p className="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-900/50 py-1.5 px-3 rounded-full inline-block">
                    ✅ Verified Badge Added to your Profile! Your job match percentages have increased.
                  </p>
                ) : (
                  <p className="text-xs text-rose-700 dark:text-rose-300 bg-rose-100/70 dark:bg-rose-900/50 py-1.5 px-3 rounded-full inline-block">
                    Review the explanations below and check out our recommended courses before retrying.
                  </p>
                )}
              </div>

              {/* Explanations */}
              <div className="space-y-4">
                <h5 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                  Question Breakdown & Verified Explanations
                </h5>
                {result.feedback.map((item, idx) => (
                  <div key={idx} className={`p-4 rounded-xl border text-xs space-y-2 ${
                    item.isCorrect 
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40' 
                      : 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/40'
                  }`}>
                    <div className="flex items-center justify-between font-semibold">
                      <span className="text-slate-800 dark:text-slate-200">Q{idx + 1}: {item.question}</span>
                      <span className={item.isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                        {item.isCorrect ? '✅ Correct' : '❌ Incorrect'}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 bg-white/60 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200/50 dark:border-slate-800">
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400">Technical Context: </span>
                      {item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          >
            {result ? 'Close' : 'Cancel'}
          </button>

          {!result && quizData && (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-indigo-500/20 transition-all disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Evaluating...</span>
                </>
              ) : (
                <>
                  <span>Submit Assessment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          )}

          {result && (
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md"
            >
              Done & View Updated Readiness
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

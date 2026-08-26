import React, { useState, useEffect } from 'react';
import { useProgress } from '../context/ProgressContext';
import { CheckCircle2, XCircle, Trophy, RotateCcw, ArrowRight, Sparkles, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export function QuizModal({ quiz, topicId, onClose, onNextTopic }) {
  const { saveQuizScore } = useProgress();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQ = quiz.questions[currentIdx];
  const totalQ = quiz.questions.length;

  const handleSelect = (idx) => {
    if (isSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);

    const isCorrect = selectedOption === currentQ.correctIndex;
    setUserAnswers((prev) => [...prev, { questionIndex: currentIdx, selected: selectedOption, isCorrect }]);
  };

  const handleNext = () => {
    if (currentIdx < totalQ - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      // Quiz Finished! Calculate Score
      const correctCount = userAnswers.filter((a) => a.isCorrect).length + (selectedOption === currentQ.correctIndex ? 1 : 0);
      const scorePct = Math.round((correctCount / totalQ) * 100);
      saveQuizScore(topicId, scorePct);

      if (scorePct >= 80) {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
      setQuizCompleted(true);
    }
  };

  const handleRetake = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setUserAnswers([]);
    setQuizCompleted(false);
  };

  // Final total correct count
  const finalCorrectCount = userAnswers.filter((a) => a.isCorrect).length;
  const finalScorePercentage = Math.round((finalCorrectCount / totalQ) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-6 my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!quizCompleted ? (
          <>
            {/* Quiz Title & Progress Dots */}
            <div className="space-y-3 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <h2 className="text-lg font-bold text-slate-100">{quiz.title}</h2>
              </div>

              {/* Progress Dots */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">
                  Question {currentIdx + 1} of {totalQ}
                </span>
                <div className="flex items-center gap-1.5">
                  {quiz.questions.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        idx === currentIdx
                          ? 'bg-yellow-400 ring-4 ring-yellow-400/20 scale-110'
                          : idx < currentIdx
                          ? 'bg-emerald-400'
                          : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Animated Question Slide */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <h3 className="text-base sm:text-lg font-semibold text-slate-100 leading-snug">
                  {currentQ.question}
                </h3>

                {/* Multiple Choice Options */}
                <div className="space-y-2.5">
                  {currentQ.options.map((optionText, optIdx) => {
                    let btnStyle = 'bg-slate-950/80 border-slate-800 text-slate-200 hover:border-slate-700 hover:bg-slate-800/60';
                    let icon = null;

                    if (selectedOption === optIdx) {
                      btnStyle = 'bg-yellow-400/10 border-yellow-400 text-yellow-300 font-semibold';
                    }

                    if (isSubmitted) {
                      if (optIdx === currentQ.correctIndex) {
                        btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
                        icon = <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
                      } else if (selectedOption === optIdx) {
                        btnStyle = 'bg-rose-500/20 border-rose-500 text-rose-300 font-bold';
                        icon = <XCircle className="w-5 h-5 text-rose-400 shrink-0" />;
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        disabled={isSubmitted}
                        onClick={() => handleSelect(optIdx)}
                        className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm transition-all duration-200 flex items-center justify-between gap-3 ${btnStyle}`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-lg bg-slate-800/80 border border-slate-700/80 flex items-center justify-center font-mono text-xs text-slate-400 font-bold shrink-0">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{optionText}</span>
                        </span>
                        {icon}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Card upon Submission */}
                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl border text-xs leading-relaxed space-y-1 ${
                        selectedOption === currentQ.correctIndex
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                          : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                      }`}
                    >
                      <strong className="block font-bold">
                        {selectedOption === currentQ.correctIndex ? 'Correct! 🎉' : 'Incorrect ❌'}
                      </strong>
                      <p className="text-slate-300">{currentQ.explanation}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between border-t border-slate-800 pt-4">
              <button
                onClick={onClose}
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                Cancel Quiz
              </button>

              {!isSubmitted ? (
                <button
                  disabled={selectedOption === null}
                  onClick={handleSubmitAnswer}
                  className="px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold text-xs shadow-md disabled:opacity-40 transition-all"
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold text-xs shadow-md transition-all"
                >
                  {currentIdx < totalQ - 1 ? 'Next Question' : 'View Results'} <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </>
        ) : (
          /* Results Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6 py-4"
          >
            <div className="inline-flex p-4 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 mb-2">
              <Trophy className="w-10 h-10" />
            </div>

            <h2 className="text-2xl font-extrabold text-slate-100">Quiz Completed!</h2>

            {/* Animated Circular Progress Score Ring */}
            <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-800 fill-none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * finalScorePercentage) / 100}
                  strokeLinecap="round"
                  className={`fill-none transition-all duration-1000 ${
                    finalScorePercentage >= 80 ? 'text-emerald-400' : 'text-yellow-400'
                  }`}
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-3xl font-extrabold text-slate-100 font-mono">
                  {finalScorePercentage}%
                </span>
                <span className="block text-[11px] text-slate-400 font-medium">
                  {finalCorrectCount}/{totalQ} Correct
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              {finalScorePercentage >= 80
                ? 'Outstanding work! You have thoroughly mastered this module.'
                : 'Good effort! Review the method cards and retake the quiz to boost your score.'}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={handleRetake}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> Retake Quiz
              </button>
              
              {onNextTopic && (
                <button
                  onClick={() => {
                    onClose();
                    onNextTopic();
                  }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold text-xs shadow-lg transition-colors"
                >
                  Continue to Next Module <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 text-xs font-semibold transition-colors"
              >
                Back to Topics
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

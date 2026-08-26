import React, { useState } from 'react';
import { FINAL_QUIZ } from '../data/quizzesData';
import { QuizModal } from '../components/QuizModal';
import { Trophy, Sparkles, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export function FinalQuizPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="flex items-center justify-between text-xs font-mono">
        <Link to="/" className="flex items-center gap-1.5 text-slate-400 hover:text-yellow-400 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Return to Home
        </Link>
        <span className="text-yellow-400 font-bold">Certification Challenge</span>
      </div>

      <div className="text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 mx-auto flex items-center justify-center">
          <Trophy className="w-8 h-8" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-100">
          JSMethods Master Certification Quiz
        </h1>
        <p className="text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
          Test your comprehensive knowledge across all 10 JavaScript modules — Variables, Operators, Strings, Numbers, Arrays, Objects, Functions, DOM, Async JS, and JSON/Map/Set.
        </p>
      </div>

      {/* Render Full Quiz Modal Inline */}
      <QuizModal
        quiz={FINAL_QUIZ}
        topicId="final"
        onClose={() => navigate('/')}
        onNextTopic={null}
      />
    </div>
  );
}

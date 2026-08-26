import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { TOPICS, TOPIC_CARDS_DATA } from '../data/topicsData';
import { TOPIC_QUIZZES } from '../data/quizzesData';
import { useProgress } from '../context/ProgressContext';
import { MethodCard } from '../components/MethodCard';
import { DomSandbox } from '../components/DomSandbox';
import { AsyncTimelineVisualizer } from '../components/AsyncTimelineVisualizer';
import { QuizModal } from '../components/QuizModal';
import {
  ArrowLeft,
  Trophy,
  Search,
  Code2,
  ChevronRight
} from 'lucide-react';

export function TopicPage() {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const { exploredCards, quizScores } = useProgress();
  const [searchQuery, setSearchQuery] = useState('');
  const [showQuizModal, setShowQuizModal] = useState(false);

  const topic = TOPICS.find((t) => t.id === topicId);
  const cards = TOPIC_CARDS_DATA[topicId] || [];
  const quiz = TOPIC_QUIZZES[topicId];

  if (!topic) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Topic Not Found</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">The requested module does not exist.</p>
        <Link to="/" className="inline-block px-4 py-2 bg-yellow-400 text-slate-950 font-bold rounded-xl text-xs">
          Return Home
        </Link>
      </div>
    );
  }

  // Calculate tried progress for this module
  const triedCount = cards.filter((c) => exploredCards.includes(c.id)).length;
  const progressPct = cards.length > 0 ? Math.round((triedCount / cards.length) * 100) : 0;
  const bestQuizScore = quizScores[topicId];

  // Filter cards by search query
  const filteredCards = cards.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.explanation.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.signature.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group cards by category if applicable (e.g., Arrays mutating vs non-mutating)
  const mutatingCards = filteredCards.filter((c) => c.category === 'Mutating Methods');
  const nonMutatingCards = filteredCards.filter((c) => c.category === 'Non-Mutating Methods');
  const hasCategories = mutatingCards.length > 0 && nonMutatingCards.length > 0;

  // Next topic navigation helper
  const currentTopicIdx = TOPICS.findIndex((t) => t.id === topicId);
  const nextTopic = TOPICS[currentTopicIdx + 1];

  const handleNextTopic = () => {
    if (nextTopic) {
      navigate(`/topic/${nextTopic.id}`);
      window.scrollTo(0, 0);
    } else {
      navigate('/final-quiz');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Top Breadcrumb & Navigation */}
      <div className="flex items-center justify-between text-xs font-mono">
        <Link
          to="/"
          className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-yellow-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Modules
        </Link>
        <span className="text-slate-500">
          Module {currentTopicIdx + 1} of {TOPICS.length}
        </span>
      </div>

      {/* Module Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-yellow-400/20 dark:bg-yellow-400/10 border border-yellow-500/30 dark:border-yellow-400/30 text-yellow-700 dark:text-yellow-400 text-[11px] font-mono font-semibold">
                Module {currentTopicIdx + 1}
              </span>
              {bestQuizScore !== undefined && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-[11px] font-mono font-semibold">
                  Quiz High Score: {bestQuizScore}%
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              {topic.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {topic.intro}
            </p>
          </div>

          {/* Module Progress Card & Quiz CTA */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-4 shrink-0 w-full md:w-72 shadow-inner">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-600 dark:text-slate-400">Cards Tried</span>
                <span className="text-yellow-600 dark:text-yellow-400 font-bold">
                  {triedCount}/{cards.length} ({progressPct}%)
                </span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-yellow-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {quiz && (
              <button
                onClick={() => setShowQuizModal(true)}
                className="w-full py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <Trophy className="w-4 h-4" /> Take Topic Quiz
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Special Feature Embedded Sandboxes */}
      {topicId === 'dom' && <DomSandbox />}
      {topicId === 'async' && <AsyncTimelineVisualizer />}

      {/* Search / Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
          <Code2 className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
          <span>Interactive Concept & Method Cards</span>
          <span className="text-xs font-mono font-normal text-slate-500">({filteredCards.length})</span>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter methods (e.g. slice)..."
            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-yellow-400"
          />
        </div>
      </div>

      {/* Method Cards List */}
      <div className="space-y-6">
        {hasCategories ? (
          <>
            {/* Mutating Methods Section */}
            {mutatingCards.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-rose-500/20 text-rose-600 dark:text-rose-400 font-bold text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  <span>Mutating Methods (Modifies Original Array)</span>
                </div>
                <div className="space-y-4">
                  {mutatingCards.map((card) => (
                    <MethodCard key={card.id} card={card} />
                  ))}
                </div>
              </div>
            )}

            {/* Non-Mutating Methods Section */}
            {nonMutatingCards.length > 0 && (
              <div className="space-y-4 pt-6">
                <div className="flex items-center gap-2 pb-2 border-b border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span>Non-Mutating Methods (Returns New Array)</span>
                </div>
                <div className="space-y-4">
                  {nonMutatingCards.map((card) => (
                    <MethodCard key={card.id} card={card} />
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          /* Standard Flat Cards List */
          filteredCards.map((card, idx) => (
            <MethodCard key={card.id} card={card} defaultExpanded={idx === 0} />
          ))
        )}

        {filteredCards.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-xs font-mono">
            No methods match your filter query "{searchQuery}".
          </div>
        )}
      </div>

      {/* Next Topic Navigation Footer */}
      <div className="pt-10 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <Link
          to="/"
          className="text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          ← All Modules
        </Link>

        {nextTopic ? (
          <Link
            to={`/topic/${nextTopic.id}`}
            onClick={() => window.scrollTo(0, 0)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-yellow-400 hover:text-yellow-600 dark:hover:text-yellow-400 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all shadow-sm"
          >
            Next Module: {nextTopic.title} <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link
            to="/final-quiz"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold text-xs shadow-md transition-colors"
          >
            Take Final Master Certification Quiz <Trophy className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Quiz Modal Render */}
      {showQuizModal && quiz && (
        <QuizModal
          quiz={quiz}
          topicId={topicId}
          onClose={() => setShowQuizModal(false)}
          onNextTopic={handleNextTopic}
        />
      )}
    </div>
  );
}

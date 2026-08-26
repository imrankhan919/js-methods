import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TOPICS, TOPIC_CARDS_DATA } from '../data/topicsData';
import { useProgress } from '../context/ProgressContext';
import {
  Code2,
  Trophy,
  Sparkles,
  ArrowRight,
  Variable,
  Calculator,
  Type,
  Hash,
  ListFilter,
  Box,
  Layout,
  Clock,
  Database
} from 'lucide-react';
import { motion } from 'framer-motion';

// Map icon string name to Lucide component
const ICON_MAP = {
  Variable,
  Calculator,
  Type,
  Hash,
  ListFilter,
  Box,
  Code2,
  Layout,
  Clock,
  Database
};

export function LandingPage() {
  const { exploredCards, quizScores } = useProgress();
  
  // Typing effect simulation string
  const typingSnippets = [
    'const learnJS = true;',
    'async function fetchData() { ... }',
    'const doubled = arr.map(n => n * 2);',
    'document.querySelector("#app");',
    'const { name, role } = user;'
  ];

  const [currentTextIdx, setCurrentTextIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = typingSnippets[currentTextIdx];
    const speed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        if (displayText === fullText) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setCurrentTextIdx((prev) => (prev + 1) % typingSnippets.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTextIdx]);

  return (
    <div className="space-y-20 pb-16">
      
      {/* 1. Animated Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
        
        {/* Animated JS Background Elements & Gradient Blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-yellow-500/20 to-amber-500/10 rounded-full blur-3xl opacity-60 animate-pulse" />
          <div className="absolute -top-10 left-10 text-yellow-500/10 dark:text-yellow-500/10 font-mono text-9xl font-black select-none pointer-events-none">
            &#123;&#125;
          </div>
          <div className="absolute bottom-5 right-10 text-yellow-500/10 dark:text-yellow-500/10 font-mono text-9xl font-black select-none pointer-events-none">
            =&gt;
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-slate-900/90 border border-yellow-500/40 dark:border-yellow-500/30 shadow-md text-xs font-semibold text-yellow-700 dark:text-yellow-400"
          >
            <Sparkles className="w-4 h-4 text-yellow-500 dark:text-yellow-400" />
            <span>Interactive JavaScript Playground & Visualizer</span>
          </motion.div>

          {/* Title & Tagline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 max-w-4xl mx-auto leading-tight"
          >
            Learn JavaScript — <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-500 dark:from-yellow-300 dark:via-yellow-400 dark:to-amber-500 bg-clip-text text-transparent">
              From Variables to Async, Interactively
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Master JavaScript methods, DOM manipulation, promises, and functional concepts with real sandboxed code execution and interactive visualizers.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <Link
              to="/topic/variables-datatypes"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black text-sm tracking-wide shadow-xl shadow-yellow-400/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              Start Learning <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/final-quiz"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-bold text-sm hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Trophy className="w-4 h-4 text-yellow-500 dark:text-yellow-400" /> Take Certification Quiz
            </Link>
          </motion.div>

          {/* Typing Code Block Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-xl mx-auto mt-8 rounded-2xl bg-slate-950 border border-slate-800 p-4 shadow-2xl text-left font-mono text-xs text-yellow-300 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span className="text-slate-600">&gt;</span>
              <span>{displayText}</span>
              <span className="w-2 h-4 bg-yellow-400 animate-pulse"></span>
            </div>
            <span className="text-[10px] text-slate-500 font-sans uppercase tracking-wider">Live JS</span>
          </motion.div>

        </div>
      </section>

      {/* 2. Grid of Topic Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            Explore Core Curriculum Modules
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Click any module to dive into interactive methods, live execution playgrounds, and instant quizzes.
          </p>
        </div>

        {/* Staggered Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOPICS.map((topic, index) => {
            const IconComponent = ICON_MAP[topic.icon] || Code2;
            const cards = TOPIC_CARDS_DATA[topic.id] || [];
            const triedCardsCount = cards.filter((c) => exploredCards.includes(c.id)).length;
            const topicScore = quizScores[topic.id];

            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link
                  to={`/topic/${topic.id}`}
                  className="block h-full group p-6 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-yellow-400/60 dark:hover:border-yellow-400/50 hover:bg-slate-50 dark:hover:bg-slate-900 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${topic.color} flex items-center justify-center text-slate-950 shadow-md group-hover:scale-110 transition-transform`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      {topicScore !== undefined && (
                        <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-2.5 py-1 rounded-full">
                          Quiz: {topicScore}%
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {topic.shortDesc}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom Progress */}
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 mt-6 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500 dark:text-slate-400">
                      <strong className="text-yellow-600 dark:text-yellow-400">{triedCardsCount}</strong>/{cards.length} tried
                    </span>
                    <span className="text-slate-600 dark:text-slate-400 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 font-sans font-semibold flex items-center gap-1 transition-colors">
                      Learn <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

    </div>
  );
}

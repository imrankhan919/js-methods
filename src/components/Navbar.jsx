import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { TOPICS, TOPIC_CARDS_DATA } from '../data/topicsData';
import {
  Sun,
  Moon,
  Menu,
  X,
  Trophy,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const { exploredCards, isDarkMode, toggleTheme } = useProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  // Calculate overall modules progress
  const totalModules = TOPICS.length;
  const exploredModulesCount = TOPICS.filter((t) => {
    const cards = TOPIC_CARDS_DATA[t.id] || [];
    return cards.some((c) => exploredCards.includes(c.id));
  }).length;

  const progressPercentage = Math.round((exploredModulesCount / totalModules) * 100);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-950/85 border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-yellow-400 flex items-center justify-center font-bold text-slate-950 text-lg shadow-md group-hover:scale-105 transition-transform">
            JS
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              JSMethods <span className="text-yellow-600 dark:text-yellow-400 font-mono text-sm px-1.5 py-0.5 rounded bg-yellow-400/20 dark:bg-yellow-400/10 border border-yellow-500/30 dark:border-yellow-400/20">Playground</span>
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">Learn JavaScript Interactively</p>
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              location.pathname === '/' ? 'text-yellow-600 dark:text-yellow-400 font-bold' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            Home
          </Link>

          {/* Topics Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onBlur={() => setTimeout(() => setDropdownOpen(false), 200)}
              className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white py-2"
            >
              Modules <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 mt-1 w-64 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-50 max-h-96 overflow-y-auto"
                >
                  {TOPICS.map((topic) => {
                    const cards = TOPIC_CARDS_DATA[topic.id] || [];
                    const triedCount = cards.filter((c) => exploredCards.includes(c.id)).length;
                    const isDone = cards.length > 0 && triedCount === cards.length;

                    return (
                      <Link
                        key={topic.id}
                        to={`/topic/${topic.id}`}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        <span className="truncate">{topic.title}</span>
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 shrink-0" />
                        ) : triedCount > 0 ? (
                          <span className="text-[10px] bg-yellow-400/20 text-yellow-700 dark:text-yellow-300 px-1.5 py-0.5 rounded font-mono font-bold">
                            {triedCount}/{cards.length}
                          </span>
                        ) : null}
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/final-quiz"
            className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-yellow-600 dark:text-slate-300 dark:hover:text-yellow-400 transition-colors"
          >
            <Trophy className="w-4 h-4 text-yellow-500 dark:text-yellow-400" />
            Final Quiz
          </Link>
        </nav>

        {/* Right Section: Progress & Theme Toggle */}
        <div className="flex items-center gap-4">
          
          {/* Progress Bar Badge */}
          <div className="hidden lg:flex items-center gap-3 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 px-3 py-1.5 rounded-full">
            <div className="text-xs font-mono font-medium text-slate-600 dark:text-slate-300">
              <span className="text-yellow-600 dark:text-yellow-400 font-bold">{exploredModulesCount}</span>/{totalModules} Modules
            </div>
            <div className="w-20 bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-yellow-500 to-amber-400 h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Dark / Light Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700/60 transition-colors shadow-sm"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle dark/light theme"
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 text-yellow-400 fill-yellow-400/20" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700 fill-slate-700/20" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-4"
          >
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/50">
              <span className="text-xs text-slate-600 dark:text-slate-300">Overall Modules Explored</span>
              <span className="text-xs font-mono font-bold text-yellow-600 dark:text-yellow-400">
                {exploredModulesCount}/{totalModules} ({progressPercentage}%)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-1">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium text-sm"
              >
                Home
              </Link>
              <Link
                to="/final-quiz"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-yellow-600 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium text-sm flex items-center gap-2"
              >
                <Trophy className="w-4 h-4" /> Final Master Quiz
              </Link>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">Modules</p>
              <div className="grid grid-cols-1 gap-1 max-h-60 overflow-y-auto">
                {TOPICS.map((topic) => (
                  <Link
                    key={topic.id}
                    to={`/topic/${topic.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white text-xs flex items-center justify-between"
                  >
                    <span>{topic.title}</span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {(TOPIC_CARDS_DATA[topic.id] || []).length} cards
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

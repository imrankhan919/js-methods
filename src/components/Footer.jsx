import React from 'react';
import { Link } from 'react-router-dom';
import { TOPICS } from '../data/topicsData';
import { ExternalLink, Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 py-12 px-4 sm:px-6 lg:px-8 mt-20 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-yellow-400 flex items-center justify-center font-bold text-slate-950 text-base shadow-sm">
              JS
            </div>
            <span className="font-extrabold text-xl text-slate-900 dark:text-slate-100 tracking-tight">
              JSMethods <span className="text-yellow-600 dark:text-yellow-400 font-mono text-sm">Playground</span>
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
            An interactive, animated educational platform designed to teach JavaScript from ground zero — from basic variables and strings to DOM manipulation and async Promises.
          </p>

          {/* Eskillsweb LLP Footer Branding */}
          <div className="pt-2">
            <a
              href="https://www.instagram.com/eskillsweb/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 hover:text-yellow-600 dark:hover:text-yellow-400 hover:border-yellow-400/40 transition-all duration-300 group shadow-sm"
            >
              {/* Eskillsweb Logo Icon */}
              <div className="w-4 h-4 rounded bg-gradient-to-tr from-yellow-400 to-amber-500 flex items-center justify-center text-[9px] font-black text-slate-950 group-hover:scale-110 transition-transform">
                E
              </div>
              <span>Built by <strong className="text-slate-900 dark:text-slate-200 group-hover:text-yellow-600 dark:group-hover:text-yellow-400">Eskillsweb LLP</strong></span>
              <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-yellow-600 dark:group-hover:text-yellow-400" />
            </a>
          </div>
        </div>

        {/* Quick Module Links */}
        <div>
          <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider mb-4">Core Modules</h3>
          <ul className="space-y-2 text-xs">
            {TOPICS.slice(0, 5).map((t) => (
              <li key={t.id}>
                <Link to={`/topic/${t.id}`} className="hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider mb-4">Advanced Topics</h3>
          <ul className="space-y-2 text-xs">
            {TOPICS.slice(5).map((t) => (
              <li key={t.id}>
                <Link to={`/topic/${t.id}`} className="hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors">
                  {t.title}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link to="/final-quiz" className="text-yellow-600 dark:text-yellow-400 font-semibold hover:underline flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Final Master Quiz
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto border-t border-slate-200 dark:border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} JSMethods Playground. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Designed for JavaScript learners worldwide
        </p>
      </div>
    </footer>
  );
}

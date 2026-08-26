import React, { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { Play, Check, ChevronDown, Copy, Terminal, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function MethodCard({ card, defaultExpanded = false }) {
  const { exploredCards, markCardExplored } = useProgress();
  const isExplored = exploredCards.includes(card.id);
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  // Playground state
  const initialInputs = card.inputConfigs
    ? card.inputConfigs.reduce((acc, cfg) => ({ ...acc, [cfg.key]: cfg.defaultValue }), {})
    : {};

  const [inputValues, setInputValues] = useState(initialInputs);
  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleInputChange = (key, val) => {
    setInputValues((prev) => ({ ...prev, [key]: val }));
  };

  const handleRun = async () => {
    setIsRunning(true);
    markCardExplored(card.id);

    try {
      if (typeof card.run === 'function') {
        const res = await card.run(inputValues);
        setOutput(res);
      } else {
        setOutput({ result: 'Executed standard sample code.', explanation: 'Card executed successfully.' });
      }
    } catch (err) {
      setOutput({ result: `Runtime Error: ${err.message}`, explanation: 'An exception occurred during execution.' });
    } finally {
      setIsRunning(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(card.example);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      layout
      className={`rounded-2xl border transition-all duration-300 ${
        isExpanded
          ? 'bg-white dark:bg-slate-900/90 border-yellow-500/50 dark:border-yellow-500/40 shadow-xl shadow-yellow-500/5'
          : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md'
      }`}
    >
      {/* Card Header (Clickable Accordion Trigger) */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-5 flex items-center justify-between cursor-pointer select-none group"
      >
        <div className="flex items-center gap-3 pr-4 overflow-hidden">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                {card.name}
              </h3>
              {card.category && (
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-yellow-700 dark:text-yellow-400 border border-slate-200 dark:border-slate-700">
                  {card.category}
                </span>
              )}
              {isExplored && (
                <span className="flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-2 py-0.5 rounded-full font-medium">
                  <Check className="w-3 h-3" /> Tried
                </span>
              )}
            </div>
            <code className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-1 truncate max-w-xl">
              {card.signature}
            </code>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-yellow-600 dark:text-yellow-400' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Accordion Content Body */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="px-5 pb-6 border-t border-slate-200 dark:border-slate-800/60 pt-4 space-y-5"
          >
            {/* Plain English Explanation */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong className="text-yellow-700 dark:text-yellow-400 font-semibold block text-xs uppercase tracking-wider mb-1">
                Plain English Explanation:
              </strong>
              {card.explanation}
            </div>

            {/* Code Example Box */}
            <div className="relative rounded-xl bg-slate-950 border border-slate-800 overflow-hidden font-mono text-xs shadow-inner">
              <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-slate-400">
                <span className="text-[11px] flex items-center gap-1.5 font-sans">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block"></span>
                  <span className="ml-2 font-mono text-slate-400">example.js</span>
                </span>
                <button
                  onClick={copyCode}
                  className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-yellow-400 transition-colors"
                  title="Copy code"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="p-4 text-slate-200 overflow-x-auto leading-relaxed whitespace-pre font-mono">
                {card.example}
              </pre>
            </div>

            {/* Interactive Live Playground */}
            <div className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950/70 border border-slate-800 text-slate-100 space-y-4 shadow-inner">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-yellow-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    Live Interactive Playground
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                  Real JS Execution
                </span>
              </div>

              {/* Dynamic Input Controls */}
              {card.inputConfigs && card.inputConfigs.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {card.inputConfigs.map((cfg) => (
                    <div key={cfg.key} className="space-y-1">
                      <label className="text-[11px] font-medium text-slate-300 block">
                        {cfg.label}
                      </label>
                      {cfg.type === 'select' ? (
                        <select
                          value={inputValues[cfg.key] || ''}
                          onChange={(e) => handleInputChange(cfg.key, e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-yellow-400"
                        >
                          {cfg.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={cfg.type || 'text'}
                          value={inputValues[cfg.key] || ''}
                          onChange={(e) => handleInputChange(cfg.key, e.target.value)}
                          placeholder={cfg.placeholder || ''}
                          className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs font-mono rounded-lg px-3 py-2 focus:outline-none focus:border-yellow-400"
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Run Button */}
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={handleRun}
                  disabled={isRunning}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold text-xs shadow-md hover:shadow-yellow-400/20 active:scale-95 transition-all disabled:opacity-50"
                >
                  {isRunning ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Running...
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-slate-950" /> Run Playground
                    </>
                  )}
                </button>

                <span className="text-[11px] text-slate-400 italic">
                  Pressing Run tracks module progress
                </span>
              </div>

              {/* Console Output Pane */}
              <AnimatePresence>
                {output && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="mt-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono border-b border-slate-800 pb-1">
                      <span className="text-yellow-400 font-semibold">Console Output:</span>
                      <span>Execution Status: OK</span>
                    </div>
                    <div className="font-mono text-xs text-emerald-400 break-all leading-relaxed pt-1">
                      {output.result}
                    </div>
                    {output.explanation && (
                      <p className="text-[11px] text-slate-400 pt-1 italic">
                        💡 {output.explanation}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, FastForward, Clock, Layers, Cpu, Terminal, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ASYNC_PRESETS = [
  {
    id: 'event-loop-demo',
    title: 'Sync vs Microtask vs Macrotask',
    code: `console.log("1: Sync Start");

setTimeout(() => {
  console.log("4: setTimeout (Macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("3: Promise (Microtask)");
});

console.log("2: Sync End");`,
    steps: [
      {
        step: 1,
        title: 'Step 1: Execute console.log("1: Sync Start")',
        callStack: ['console.log("1: Sync Start")'],
        webApi: [],
        microtask: [],
        macrotask: [],
        console: ['1: Sync Start'],
        explanation: 'Synchronous line pushed onto Call Stack, executed immediately, and popped off.'
      },
      {
        step: 2,
        title: 'Step 2: setTimeout(..., 0) registered',
        callStack: ['setTimeout(...)'],
        webApi: ['Timer (0ms)'],
        microtask: [],
        macrotask: [],
        console: ['1: Sync Start'],
        explanation: 'setTimeout is passed to Web APIs to manage timer countdown.'
      },
      {
        step: 3,
        title: 'Step 3: Web API moves setTimeout callback to Macrotask Queue',
        callStack: [],
        webApi: [],
        microtask: [],
        macrotask: ['cb: console.log("4: setTimeout")'],
        console: ['1: Sync Start'],
        explanation: 'Timer resolves immediately (0ms) and places callback into the Macrotask Queue.'
      },
      {
        step: 4,
        title: 'Step 4: Promise.resolve().then(...) registered',
        callStack: ['Promise.then(...)'],
        webApi: [],
        microtask: ['cb: console.log("3: Promise")'],
        macrotask: ['cb: console.log("4: setTimeout")'],
        console: ['1: Sync Start'],
        explanation: 'Promise callback is queued directly into the high-priority Microtask Queue.'
      },
      {
        step: 5,
        title: 'Step 5: Execute console.log("2: Sync End")',
        callStack: ['console.log("2: Sync End")'],
        webApi: [],
        microtask: ['cb: console.log("3: Promise")'],
        macrotask: ['cb: console.log("4: setTimeout")'],
        console: ['1: Sync Start', '2: Sync End'],
        explanation: 'Last synchronous statement executes. Call Stack becomes empty.'
      },
      {
        step: 6,
        title: 'Step 6: Event Loop drains Microtask Queue FIRST',
        callStack: ['cb: console.log("3: Promise")'],
        webApi: [],
        microtask: [],
        macrotask: ['cb: console.log("4: setTimeout")'],
        console: ['1: Sync Start', '2: Sync End', '3: Promise (Microtask)'],
        explanation: 'Event Loop pops microtask onto Call Stack BEFORE touching macrotasks!'
      },
      {
        step: 7,
        title: 'Step 7: Event Loop executes Macrotask Queue',
        callStack: ['cb: console.log("4: setTimeout")'],
        webApi: [],
        microtask: [],
        macrotask: [],
        console: ['1: Sync Start', '2: Sync End', '3: Promise (Microtask)', '4: setTimeout (Macrotask)'],
        explanation: 'Call Stack is clear, microtasks empty, now macrotask callback executes!'
      }
    ]
  }
];

export function AsyncTimelineVisualizer() {
  const preset = ASYNC_PRESETS[0];
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentStep = preset.steps[currentStepIdx];

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentStepIdx((prev) => {
          if (prev < preset.steps.length - 1) {
            return prev + 1;
          } else {
            setIsPlaying(false);
            return prev;
          }
        });
      }, 1600);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIdx(0);
  };

  const handleNext = () => {
    if (currentStepIdx < preset.steps.length - 1) {
      setCurrentStepIdx((prev) => prev + 1);
    }
  };

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-6 shadow-2xl">
      
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Clock className="w-5 h-5 text-yellow-400 animate-pulse" /> Animated Event Loop & Call Stack Visualizer
          </h2>
          <p className="text-xs text-slate-400">
            Step through the execution sequence to see how Synchronous code, Microtasks (Promises), and Macrotasks (setTimeout) flow through the JavaScript runtime.
          </p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold text-xs transition-colors"
          >
            {isPlaying ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-slate-950" />}
            {isPlaying ? 'Pause' : 'Auto Play'}
          </button>

          <button
            onClick={handleNext}
            disabled={currentStepIdx >= preset.steps.length - 1}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium disabled:opacity-40 transition-colors"
          >
            Step <FastForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Step Indicator Banner */}
      <div className="p-3.5 rounded-xl bg-slate-950 border border-yellow-500/30 flex items-center justify-between">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-yellow-400 font-bold block">
            {currentStep.title} (Step {currentStep.step} of {preset.steps.length})
          </span>
          <p className="text-xs text-slate-300 mt-0.5">{currentStep.explanation}</p>
        </div>
        <div className="text-right font-mono text-xs text-slate-400">
          Step {currentStepIdx + 1}/{preset.steps.length}
        </div>
      </div>

      {/* Interactive Architecture Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
        
        {/* 1. Call Stack */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between text-yellow-400 font-sans font-bold border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4" /> Call Stack
            </span>
            <span className="text-[10px] text-slate-500 font-mono">LIFO</span>
          </div>
          <div className="min-h-24 flex flex-col justify-end space-y-1.5">
            <AnimatePresence mode="popLayout">
              {currentStep.callStack.length > 0 ? (
                currentStep.callStack.map((item, i) => (
                  <motion.div
                    key={item + i}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="p-2 rounded bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-center font-bold"
                  >
                    {item}
                  </motion.div>
                ))
              ) : (
                <div className="text-[11px] text-slate-600 text-center italic py-6">Stack Empty</div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 2. Web APIs */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between text-blue-400 font-sans font-bold border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> Web APIs
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Timer/Fetch</span>
          </div>
          <div className="min-h-24 flex flex-col justify-center space-y-1.5">
            {currentStep.webApi.length > 0 ? (
              currentStep.webApi.map((item, i) => (
                <div key={i} className="p-2 rounded bg-blue-500/20 border border-blue-500/40 text-blue-300 text-center">
                  {item}
                </div>
              ))
            ) : (
              <div className="text-[11px] text-slate-600 text-center italic py-6">No active Web APIs</div>
            )}
          </div>
        </div>

        {/* 3. Microtask Queue */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between text-purple-400 font-sans font-bold border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Microtask Queue
            </span>
            <span className="text-[10px] text-purple-400 font-mono font-bold">Priority High</span>
          </div>
          <div className="min-h-24 flex flex-col justify-center space-y-1.5">
            {currentStep.microtask.length > 0 ? (
              currentStep.microtask.map((item, i) => (
                <div key={i} className="p-2 rounded bg-purple-500/20 border border-purple-500/40 text-purple-300 text-center font-bold animate-pulse">
                  {item}
                </div>
              ))
            ) : (
              <div className="text-[11px] text-slate-600 text-center italic py-6">Queue Empty</div>
            )}
          </div>
        </div>

        {/* 4. Macrotask Queue */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between text-amber-400 font-sans font-bold border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Macrotask Queue
            </span>
            <span className="text-[10px] text-slate-500 font-mono">FIFO</span>
          </div>
          <div className="min-h-24 flex flex-col justify-center space-y-1.5">
            {currentStep.macrotask.length > 0 ? (
              currentStep.macrotask.map((item, i) => (
                <div key={i} className="p-2 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-center">
                  {item}
                </div>
              ))
            ) : (
              <div className="text-[11px] text-slate-600 text-center italic py-6">Queue Empty</div>
            )}
          </div>
        </div>
      </div>

      {/* Output Console Result Bar */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs font-sans">
          <span className="text-emerald-400 font-bold flex items-center gap-1.5">
            <Terminal className="w-4 h-4" /> Event Loop Log Output
          </span>
          <span className="text-slate-500 font-mono text-[10px]">Real-time Log Stack</span>
        </div>
        <div className="space-y-1 font-mono text-xs text-emerald-300">
          {currentStep.console.length > 0 ? (
            currentStep.console.map((line, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-slate-600 font-sans text-[10px]">{idx + 1}.</span>
                <span>{line}</span>
              </div>
            ))
          ) : (
            <span className="text-slate-600 italic">No output yet...</span>
          )}
        </div>
      </div>
    </div>
  );
}

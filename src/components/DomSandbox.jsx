import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Layout, Sparkles, Check, Code } from 'lucide-react';
import { motion } from 'framer-motion';

const PRESETS = [
  {
    id: 'selecting',
    title: 'Selecting Elements',
    html: `<div id="card" class="box">
  <h2 id="heading">Hello DOM!</h2>
  <p class="subtitle">Select me with querySelector</p>
</div>`,
    css: `.box { padding: 20px; border-radius: 12px; background: #1e293b; color: white; text-align: center; font-family: sans-serif; }
#heading { color: #f7df1e; transition: transform 0.3s; }
.subtitle { color: #94a3b8; font-size: 14px; }`,
    js: `// Select element by ID and update style
const heading = document.getElementById("heading");
heading.textContent = "Selected & Transformed! 🚀";
heading.style.color = "#38bdf8";
heading.style.transform = "scale(1.1)";`
  },
  {
    id: 'modifying',
    title: 'Modifying Content & Styles',
    html: `<div className="card">
  <p id="status-text">Status: Pending</p>
  <button id="toggle-btn" style="padding: 8px 16px; background: #f7df1e; border: none; border-radius: 6px; font-weight: bold; cursor: pointer;">Complete Task</button>
</div>`,
    css: `.card { padding: 20px; background: #0f172a; border: 1px solid #334155; border-radius: 10px; color: white; font-family: sans-serif; }
.completed { color: #4ade80 !important; font-weight: bold; }`,
    js: `const status = document.getElementById("status-text");
const btn = document.getElementById("toggle-btn");

btn.addEventListener("click", () => {
  status.textContent = "Status: Completed ✅";
  status.classList.add("completed");
  btn.style.background = "#4ade80";
  btn.textContent = "Done!";
});`
  },
  {
    id: 'toggling-classes',
    title: 'ClassList Toggle',
    html: `<div id="box" class="theme-card">
  <h3>Interactive Class Toggle</h3>
  <p>Click button to toggle .dark-mode class</p>
  <button id="theme-btn">Toggle Theme</button>
</div>`,
    css: `.theme-card { padding: 20px; border-radius: 12px; background: #f8fafc; color: #0f172a; border: 2px solid #cbd5e1; font-family: sans-serif; transition: all 0.4s; }
.theme-card.dark-mode { background: #0f172a; color: #f8fafc; border-color: #f7df1e; }
#theme-btn { padding: 8px 16px; border-radius: 6px; cursor: pointer; background: #3b82f6; color: white; border: none; font-weight: bold; margin-top: 10px; }`,
    js: `const box = document.getElementById("box");
const btn = document.getElementById("theme-btn");

btn.addEventListener("click", () => {
  box.classList.toggle("dark-mode");
});`
  },
  {
    id: 'creating-nodes',
    title: 'Creating & Appending Elements',
    html: `<div class="container">
  <h3>Todo List</h3>
  <ul id="task-list" style="list-style: none; padding: 0;">
    <li style="padding: 6px 0; border-b: 1px solid #334155;">Existing Task 1</li>
  </ul>
  <button id="add-btn" style="padding: 8px 12px; background: #f7df1e; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">+ Add Item</button>
</div>`,
    css: `.container { padding: 20px; background: #1e293b; color: white; font-family: sans-serif; border-radius: 10px; }`,
    js: `const list = document.getElementById("task-list");
const addBtn = document.getElementById("add-btn");
let count = 2;

addBtn.addEventListener("click", () => {
  const newItem = document.createElement("li");
  newItem.textContent = "New Task " + count++;
  newItem.style.color = "#f7df1e";
  newItem.style.padding = "6px 0";
  list.appendChild(newItem);
});`
  },
  {
    id: 'events',
    title: 'Event Handling',
    html: `<div className="event-box" style="padding: 20px; background: #0f172a; border-radius: 12px; color: white; text-align: center; font-family: sans-serif;">
  <h3>Click Counter Event</h3>
  <h1 id="counter-val" style="font-size: 36px; color: #f7df1e; margin: 10px 0;">0</h1>
  <button id="inc-btn" style="padding: 10px 20px; background: #22c55e; color: white; font-weight: bold; border: none; border-radius: 8px; cursor: pointer;">Increment +1</button>
</div>`,
    css: ``,
    js: `const val = document.getElementById("counter-val");
const btn = document.getElementById("inc-btn");
let count = 0;

btn.addEventListener("click", () => {
  count++;
  val.textContent = count;
});`
  }
];

export function DomSandbox() {
  const [activePreset, setActivePreset] = useState(PRESETS[0]);
  const [code, setCode] = useState(activePreset.js);
  const [srcDoc, setSrcDoc] = useState('');

  const updateIframeContent = (jsCode) => {
    const fullHtml = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { margin: 0; padding: 16px; background: #0b0f19; font-family: sans-serif; box-sizing: border-box; }
    ${activePreset.css}
  </style>
</head>
<body>
  ${activePreset.html}
  <script>
    try {
      ${jsCode}
    } catch(err) {
      console.error(err);
      document.body.innerHTML += '<div style="color:#ef4444; margin-top:10px; font-family:monospace; font-size:12px;">Error: ' + err.message + '</div>';
    }
  </script>
</body>
</html>`;
    setSrcDoc(fullHtml);
  };

  useEffect(() => {
    setCode(activePreset.js);
    updateIframeContent(activePreset.js);
  }, [activePreset]);

  const handleRun = () => {
    updateIframeContent(code);
  };

  const handleReset = () => {
    setCode(activePreset.js);
    updateIframeContent(activePreset.js);
  };

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-6 shadow-2xl">
      
      {/* Header & Presets Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Layout className="w-5 h-5 text-yellow-400" /> Dedicated Live DOM Sandbox
          </h2>
          <p className="text-xs text-slate-400">
            Write JavaScript DOM code on the left and see real HTML element modifications render instantly in the isolated preview on the right.
          </p>
        </div>

        {/* Preset Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => setActivePreset(preset)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                activePreset.id === preset.id
                  ? 'bg-yellow-400 text-slate-950 font-bold shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {preset.title}
            </button>
          ))}
        </div>
      </div>

      {/* Split-View Editor & Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Side: Code Editor */}
        <div className="space-y-3 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-yellow-400 flex items-center gap-1.5">
              <Code className="w-4 h-4" /> Editable DOM Script
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleReset}
                className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
                title="Reset code to original preset"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                onClick={handleRun}
                className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold text-xs transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" /> Run DOM Code
              </button>
            </div>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="w-full h-80 bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-yellow-300 focus:outline-none focus:border-yellow-400/80 leading-relaxed resize-none shadow-inner"
          />

          <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
            <span className="text-slate-300 font-bold block">Base HTML Template:</span>
            <pre className="text-slate-500 overflow-x-auto whitespace-pre-wrap">{activePreset.html}</pre>
          </div>
        </div>

        {/* Right Side: Isolated Live Iframe Preview */}
        <div className="space-y-3 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Sandboxed Rendered Preview
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Isolated iframe srcDoc</span>
          </div>

          <div className="w-full h-80 rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-inner relative">
            <iframe
              title="DOM Live Sandbox Preview"
              srcDoc={srcDoc}
              sandbox="allow-scripts"
              className="w-full h-full border-none"
            />
          </div>

          <div className="p-3 rounded-lg bg-slate-800/40 border border-slate-800 text-xs text-slate-400 leading-relaxed">
            💡 <strong className="text-slate-200">How it works:</strong> Clicking element buttons inside the live preview pane fires real DOM event listeners attached by your script!
          </div>
        </div>
      </div>
    </div>
  );
}

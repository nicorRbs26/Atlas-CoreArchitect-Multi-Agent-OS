'use client';

import { useState } from 'react';
import { CodeSnippet } from '@/lib/types';
import { Terminal, Play, Loader2, Sparkles, CheckCircle2, AlertTriangle, Code, Shield } from 'lucide-react';

interface CodeSandboxProps {
  snippets: CodeSnippet[];
}

export default function CodeSandbox({ snippets }: CodeSandboxProps) {
  const [selectedSnippet, setSelectedSnippet] = useState<CodeSnippet>(snippets[0]);
  const [code, setCode] = useState<string>(snippets[0].code);
  const [language, setLanguage] = useState<'python' | 'javascript' | 'typescript' | 'html'>(snippets[0].language);
  const [output, setOutput] = useState<string>(snippets[0].output || '');
  const [executionTime, setExecutionTime] = useState<number | undefined>(snippets[0].executionTime);
  const [aiReview, setAiReview] = useState<string>('');
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const handleSelectSnippet = (snip: CodeSnippet) => {
    setSelectedSnippet(snip);
    setCode(snip.code);
    setLanguage(snip.language);
    setOutput(snip.output || '');
    setExecutionTime(snip.executionTime);
    setAiReview('');
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput('Compiling and executing code in sandbox...');
    setAiReview('');

    try {
      const res = await fetch('/api/gemini/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language }),
      });

      const data = await res.json();
      if (res.ok) {
        setOutput(data.output);
        setExecutionTime(data.executionTime);
        setAiReview(data.aiReview);
      } else {
        setOutput(`Error: ${data.error}`);
      }
    } catch (err: any) {
      setOutput(`Network Error: ${err.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 pb-12">
      {/* Snippet Library Sidebar */}
      <div className="lg:col-span-1 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span>Code Templates</span>
          </h3>
          <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            {snippets.length}
          </span>
        </div>

        <div className="space-y-2">
          {snippets.map((snip) => {
            const isSelected = selectedSnippet.id === snip.id;
            return (
              <button
                key={snip.id}
                onClick={() => handleSelectSnippet(snip)}
                className={`w-full text-left p-3 rounded-xl transition-all border ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-600/20 border-cyan-500/40 text-white shadow-md'
                    : 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <h4 className="text-sm font-semibold truncate mb-1">{snip.title}</h4>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-700 text-slate-300 uppercase tracking-wider">
                  {snip.language}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editor & Execution Workspace */}
      <div className="lg:col-span-3 space-y-6">
        {/* Editor Box */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <Code className="w-5 h-5 text-cyan-400" />
              <h2 className="text-lg font-bold text-white">{selectedSnippet.title}</h2>
            </div>

            <div className="flex items-center space-x-3">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="python">Python 3.11</option>
                <option value="javascript">JavaScript (ESNext)</option>
                <option value="typescript">TypeScript</option>
                <option value="html">HTML5</option>
              </select>

              <button
                onClick={handleRunCode}
                disabled={isRunning}
                className="flex items-center space-x-2 px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-50 transition-all"
              >
                {isRunning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{isRunning ? 'Executing...' : 'Run Code'}</span>
              </button>
            </div>
          </div>

          {/* Textarea Code Editor */}
          <div className="pt-4">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={12}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-cyan-300 focus:outline-none focus:border-cyan-500 leading-relaxed resize-y"
              spellCheck={false}
            />
          </div>
        </div>

        {/* Output & AI Review Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Console Output */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span>Execution Console</span>
                </h3>
                {executionTime !== undefined && (
                  <span className="text-xs text-slate-400 font-mono">Time: {executionTime}s</span>
                )}
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-300 whitespace-pre-wrap leading-relaxed min-h-[160px] max-h-64 overflow-y-auto">
                {output || 'Click "Run Code" to execute snippet in sandbox.'}
              </div>
            </div>
          </div>

          {/* Gemini AI Review & Diagnostics */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>AI Code Review & Diagnostics</span>
                </h3>
                <span className="text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  CoreArchitect + QA
                </span>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-purple-200 whitespace-pre-wrap leading-relaxed min-h-[160px] max-h-64 overflow-y-auto">
                {aiReview || 'Run code to generate AI architectural review, bug diagnostics, and optimization recommendations.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

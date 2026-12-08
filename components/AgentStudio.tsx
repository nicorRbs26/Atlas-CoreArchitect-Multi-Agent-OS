'use client';

import { useState } from 'react';
import { AgentConfig } from '@/lib/types';
import { Cpu, Sparkles, Code, Play, Check, Copy, Settings, Send, Loader2 } from 'lucide-react';

interface AgentStudioProps {
  agents: AgentConfig[];
  onUpdateAgent: (updatedAgent: AgentConfig) => void;
}

export default function AgentStudio({ agents, onUpdateAgent }: AgentStudioProps) {
  const [selectedAgent, setSelectedAgent] = useState<AgentConfig>(agents[0]);
  const [activeTab, setActiveTab] = useState<'profile' | 'json' | 'test'>('profile');
  const [jsonText, setJsonText] = useState<string>(JSON.stringify(agents[0], null, 2));
  const [testPrompt, setTestPrompt] = useState<string>('Analyze the current project state and outline the critical milestones.');
  const [testResponse, setTestResponse] = useState<string>('');
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleSelectAgent = (agent: AgentConfig) => {
    setSelectedAgent(agent);
    setJsonText(JSON.stringify(agent, null, 2));
    setTestResponse('');
  };

  const handleSaveJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      onUpdateAgent(parsed);
      setSelectedAgent(parsed);
      alert('Agent JSON configuration updated successfully!');
    } catch (e: any) {
      alert(`Invalid JSON format: ${e.message}`);
    }
  };

  const handleTestAgent = async () => {
    setIsExecuting(true);
    setTestResponse('');
    try {
      const res = await fetch('/api/gemini/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemPrompt: selectedAgent.system_prompt,
          prompt: testPrompt,
          model: selectedAgent.model,
          temperature: selectedAgent.temperature,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setTestResponse(data.text);
      } else {
        setTestResponse(`Error: ${data.error}`);
      }
    } catch (err: any) {
      setTestResponse(`Network Error: ${err.message}`);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 pb-12">
      {/* Agent List Sidebar */}
      <div className="lg:col-span-1 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>AI Agents Library</span>
          </h3>
          <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            {agents.length}
          </span>
        </div>

        <div className="space-y-2">
          {agents.map((agent) => {
            const isSelected = selectedAgent.id === agent.id;
            return (
              <button
                key={agent.id}
                onClick={() => handleSelectAgent(agent)}
                className={`w-full text-left p-3 rounded-xl transition-all flex items-center space-x-3 border ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-600/20 border-cyan-500/40 text-white shadow-md'
                    : 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm ${isSelected ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/30' : 'bg-slate-700 text-slate-300'}`}>
                  {agent.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold truncate">{agent.name}</h4>
                  <p className="text-xs text-slate-400 truncate">{agent.role}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Agent Details & Configuration Workspace */}
      <div className="lg:col-span-3 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-cyan-500/20">
              {selectedAgent.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-bold text-white">{selectedAgent.name}</h2>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {selectedAgent.status}
                </span>
              </div>
              <p className="text-xs text-slate-400">{selectedAgent.role} • Model: {selectedAgent.model} • Temp: {selectedAgent.temperature}</p>
            </div>
          </div>

          {/* Sub-tabs */}
          <div className="flex bg-slate-800/80 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${activeTab === 'profile' ? 'bg-cyan-500 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              Profile & Prompt
            </button>
            <button
              onClick={() => setActiveTab('json')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${activeTab === 'json' ? 'bg-cyan-500 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              JSON Config
            </button>
            <button
              onClick={() => setActiveTab('test')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${activeTab === 'test' ? 'bg-cyan-500 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              Test Agent
            </button>
          </div>
        </div>

        {/* Tab 1: Profile & System Prompt */}
        {activeTab === 'profile' && (
          <div className="space-y-6 pt-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">Description</h3>
              <p className="text-sm text-slate-200 bg-slate-800/50 border border-slate-700/60 p-4 rounded-xl leading-relaxed">
                {selectedAgent.description}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">System Prompt Instructions</h3>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-cyan-300 leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto">
                {selectedAgent.system_prompt}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">Authorized Tools</h3>
              <div className="flex flex-wrap gap-2">
                {selectedAgent.tools.map((tool, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: JSON Config Editor */}
        {activeTab === 'json' && (
          <div className="space-y-4 pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Edit agent JSON configuration schema below:</span>
              <div className="flex space-x-2">
                <button
                  onClick={handleCopyJson}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200 hover:bg-slate-700 transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
                  <span>{copied ? 'Copied!' : 'Copy JSON'}</span>
                </button>
                <button
                  onClick={handleSaveJson}
                  className="px-4 py-1.5 rounded-lg bg-cyan-500 text-white text-xs font-semibold hover:bg-cyan-400 transition-all shadow-md shadow-cyan-500/20"
                >
                  Save Changes
                </button>
              </div>
            </div>

            <textarea
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              rows={14}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-cyan-300 focus:outline-none focus:border-cyan-500 leading-relaxed"
            />
          </div>
        )}

        {/* Tab 3: Test Agent Sandbox */}
        {activeTab === 'test' && (
          <div className="space-y-6 pt-6">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Test Prompt / Task for {selectedAgent.name}
              </label>
              <textarea
                value={testPrompt}
                onChange={(e) => setTestPrompt(e.target.value)}
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                placeholder="Enter prompt for this agent..."
              />
              <div className="mt-3 flex justify-end">
                <button
                  onClick={handleTestAgent}
                  disabled={isExecuting}
                  className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-50 transition-all"
                >
                  {isExecuting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>{isExecuting ? 'Executing Agent...' : 'Send to Agent'}</span>
                </button>
              </div>
            </div>

            {testResponse && (
              <div>
                <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Agent Response Output</h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-cyan-200 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                  {testResponse}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

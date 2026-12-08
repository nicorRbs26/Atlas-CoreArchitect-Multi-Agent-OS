'use client';

import { AgentConfig, Workflow, CodeSnippet } from '@/lib/types';
import { Cpu, GitBranch, Terminal, Layers, ArrowRight, CheckCircle2, Play, Activity, Sparkles, Shield, AlertCircle } from 'lucide-react';

interface DashboardHomeProps {
  agents: AgentConfig[];
  workflows: Workflow[];
  snippets: CodeSnippet[];
  setActiveTab: (tab: string) => void;
  onRunWorkflow: (workflowId: string) => void;
}

export default function DashboardHome({ agents, workflows, snippets, setActiveTab, onRunWorkflow }: DashboardHomeProps) {
  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 -mb-8 w-80 h-80 rounded-full bg-purple-500/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Atlas Multi-Agent OS & Compiler Engine</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            System Architecture & <br />
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Autonomous Agent Orchestration
            </span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Design multi-agent workflows, inspect agent JSON configurations, generate system diagrams with Mermaid, and compile/test code in real-time powered by Gemini 2.5.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('workflows')}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium text-sm shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-indigo-500 transition-all"
            >
              <span>Run Workflows</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('compiler')}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm hover:bg-slate-700 transition-all"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>Open Code Sandbox</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Active Agents</p>
            <h3 className="text-2xl font-bold text-white mt-1">{agents.length}</h3>
            <span className="text-xs text-emerald-400 flex items-center mt-1">
              <CheckCircle2 className="w-3 h-3 mr-1" /> All systems operational
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Cpu className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Workflows</p>
            <h3 className="text-2xl font-bold text-white mt-1">{workflows.length}</h3>
            <span className="text-xs text-indigo-400 flex items-center mt-1">
              <Activity className="w-3 h-3 mr-1" /> Pipeline ready
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <GitBranch className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Compiler Snippets</p>
            <h3 className="text-2xl font-bold text-white mt-1">{snippets.length}</h3>
            <span className="text-xs text-emerald-400 flex items-center mt-1">
              <CheckCircle2 className="w-3 h-3 mr-1" /> Python & JS Runtimes
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Terminal className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Security & AI</p>
            <h3 className="text-2xl font-bold text-white mt-1">Secured</h3>
            <span className="text-xs text-cyan-400 flex items-center mt-1">
              <Shield className="w-3 h-3 mr-1" /> Gemini 2.5 Flash
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Shield className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Sections Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Specialized Agents */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white">Specialized AI Agents</h2>
              <p className="text-xs text-slate-400">CoreArchitect, Producer, GameDirector, QAOverlord, DevOpsDynamo</p>
            </div>
            <button
              onClick={() => setActiveTab('agents')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-medium flex items-center space-x-1"
            >
              <span>View All ({agents.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {agents.slice(0, 4).map((agent) => (
              <div
                key={agent.id}
                className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 hover:border-cyan-500/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-sm">
                      {agent.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                        {agent.name}
                      </h4>
                      <p className="text-xs text-slate-400">{agent.role}</p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50"></span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-2 mt-2">{agent.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Workflows & Quick Actions */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white">Workflows</h2>
              <button
                onClick={() => setActiveTab('workflows')}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-medium flex items-center space-x-1"
              >
                <span>Manage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-4">
              {workflows.map((wf) => (
                <div key={wf.id} className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
                  <h4 className="text-sm font-semibold text-white mb-1">{wf.name}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-3">{wf.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {wf.steps.length} Steps
                    </span>
                    <button
                      onClick={() => {
                        setActiveTab('workflows');
                        onRunWorkflow(wf.id);
                      }}
                      className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/30 text-xs font-medium transition-all"
                    >
                      <Play className="w-3 h-3" />
                      <span>Run Pipeline</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            <button
              onClick={() => setActiveTab('architecture')}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600/30 to-indigo-600/30 border border-purple-500/40 text-purple-200 text-xs font-semibold hover:bg-purple-600/40 transition-all flex items-center justify-center space-x-2"
            >
              <Layers className="w-4 h-4 text-purple-400" />
              <span>View System Architecture & Mermaid Diagrams</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

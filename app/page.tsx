'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import DashboardHome from '@/components/DashboardHome';
import AgentStudio from '@/components/AgentStudio';
import WorkflowOrchestrator from '@/components/WorkflowOrchestrator';
import CodeSandbox from '@/components/CodeSandbox';
import ArchitectureStudio from '@/components/ArchitectureStudio';
import { DEFAULT_AGENTS, INITIAL_WORKFLOWS, INITIAL_DIAGRAMS, INITIAL_SNIPPETS } from '@/lib/agents';
import { AgentConfig, Workflow, CodeSnippet, ArchitectureDiagram } from '@/lib/types';

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [agents, setAgents] = useState<AgentConfig[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('atlas_agents');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return DEFAULT_AGENTS;
  });
  const [workflows, setWorkflows] = useState<Workflow[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('atlas_workflows');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_WORKFLOWS;
  });
  const [snippets] = useState<CodeSnippet[]>(INITIAL_SNIPPETS);
  const [diagrams] = useState<ArchitectureDiagram[]>(INITIAL_DIAGRAMS);

  useEffect(() => {
    try {
      localStorage.setItem('atlas_agents', JSON.stringify(agents));
      localStorage.setItem('atlas_workflows', JSON.stringify(workflows));
    } catch (e) {
      console.error('Failed to save to local storage:', e);
    }
  }, [agents, workflows]);

  const handleUpdateAgent = (updatedAgent: AgentConfig) => {
    setAgents(agents.map((a) => (a.id === updatedAgent.id ? updatedAgent : a)));
  };

  const handleUpdateWorkflows = (newWorkflows: Workflow[]) => {
    setWorkflows(newWorkflows);
  };

  const handleRunWorkflowShortcut = () => {
    setActiveTab('workflows');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white">
      {/* Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === 'dashboard' && (
          <DashboardHome
            agents={agents}
            workflows={workflows}
            snippets={snippets}
            setActiveTab={setActiveTab}
            onRunWorkflow={handleRunWorkflowShortcut}
          />
        )}
        {activeTab === 'agents' && (
          <AgentStudio agents={agents} onUpdateAgent={handleUpdateAgent} />
        )}
        {activeTab === 'workflows' && (
          <WorkflowOrchestrator
            workflows={workflows}
            agents={agents}
            onUpdateWorkflows={handleUpdateWorkflows}
          />
        )}
        {activeTab === 'compiler' && (
          <CodeSandbox snippets={snippets} />
        )}
        {activeTab === 'architecture' && (
          <ArchitectureStudio diagrams={diagrams} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500">
        Atlas CoreArchitect & Multi-Agent OS • Powered by Gemini 2.5 AI & Next.js 15
      </footer>
    </div>
  );
}

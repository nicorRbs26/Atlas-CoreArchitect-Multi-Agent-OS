'use client';

import { useState } from 'react';
import { Workflow, AgentConfig } from '@/lib/types';
import { GitBranch, Play, CheckCircle2, Clock, Plus, ArrowRight, Loader2, RefreshCw } from 'lucide-react';

interface WorkflowOrchestratorProps {
  workflows: Workflow[];
  agents: AgentConfig[];
  onUpdateWorkflows: (workflows: Workflow[]) => void;
}

export default function WorkflowOrchestrator({ workflows, agents, onUpdateWorkflows }: WorkflowOrchestratorProps) {
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow>(workflows[0]);
  const [isRunningPipeline, setIsRunningPipeline] = useState<boolean>(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);

  const handleRunPipeline = async (workflowId: string) => {
    const wf = workflows.find((w) => w.id === workflowId);
    if (!wf) return;

    setSelectedWorkflow(wf);
    setIsRunningPipeline(true);
    setActiveStepIndex(0);

    const updatedSteps = [...wf.steps];

    for (let i = 0; i < updatedSteps.length; i++) {
      setActiveStepIndex(i);
      updatedSteps[i].status = 'running';
      setSelectedWorkflow({ ...wf, steps: [...updatedSteps] });

      const agent = agents.find((a) => a.id === updatedSteps[i].agentId) || agents[0];

      try {
        const res = await fetch('/api/gemini/agent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemPrompt: agent.system_prompt,
            prompt: `Execute step task: ${updatedSteps[i].task}`,
            model: agent.model,
            temperature: agent.temperature,
          }),
        });

        const data = await res.json();
        if (res.ok) {
          updatedSteps[i].status = 'completed';
          updatedSteps[i].output = data.text;
          updatedSteps[i].timestamp = 'Just now';
        } else {
          updatedSteps[i].status = 'failed';
          updatedSteps[i].output = `Error: ${data.error}`;
        }
      } catch (err: any) {
        updatedSteps[i].status = 'failed';
        updatedSteps[i].output = `Network error: ${err.message}`;
      }

      setSelectedWorkflow({ ...wf, steps: [...updatedSteps] });
    }

    setIsRunningPipeline(false);
    setActiveStepIndex(null);

    // Update global workflows
    const newWorkflows = workflows.map((w) => (w.id === wf.id ? { ...wf, steps: updatedSteps, lastRun: new Date().toISOString() } : w));
    onUpdateWorkflows(newWorkflows);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 pb-12">
      {/* Workflow List */}
      <div className="lg:col-span-1 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <GitBranch className="w-4 h-4 text-cyan-400" />
            <span>Pipelines</span>
          </h3>
          <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            {workflows.length}
          </span>
        </div>

        <div className="space-y-2">
          {workflows.map((wf) => {
            const isSelected = selectedWorkflow.id === wf.id;
            return (
              <button
                key={wf.id}
                onClick={() => setSelectedWorkflow(wf)}
                className={`w-full text-left p-3 rounded-xl transition-all border ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-600/20 border-cyan-500/40 text-white shadow-md'
                    : 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <h4 className="text-sm font-semibold truncate mb-1">{wf.name}</h4>
                <p className="text-xs text-slate-400 line-clamp-2">{wf.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Workflow Execution Workspace */}
      <div className="lg:col-span-3 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">{selectedWorkflow.name}</h2>
            <p className="text-xs text-slate-400">{selectedWorkflow.description}</p>
          </div>

          <button
            onClick={() => handleRunPipeline(selectedWorkflow.id)}
            disabled={isRunningPipeline}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-50 transition-all"
          >
            {isRunningPipeline ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            <span>{isRunningPipeline ? 'Executing Pipeline...' : 'Run Full Pipeline'}</span>
          </button>
        </div>

        {/* Steps Timeline */}
        <div className="space-y-4 pt-6">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Pipeline Execution Steps</h3>

          <div className="space-y-4">
            {selectedWorkflow.steps.map((step, idx) => {
              const agent = agents.find((a) => a.id === step.agentId) || agents[0];
              const isCurrent = activeStepIndex === idx;

              return (
                <div
                  key={step.id}
                  className={`border rounded-xl p-4 transition-all ${
                    isCurrent
                      ? 'bg-cyan-950/30 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                      : step.status === 'completed'
                      ? 'bg-slate-800/50 border-emerald-500/30'
                      : step.status === 'failed'
                      ? 'bg-rose-950/30 border-rose-500/40'
                      : 'bg-slate-800/30 border-slate-700/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 font-bold text-xs">
                        {idx + 1}
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">{agent.name}</span>
                        <h4 className="text-sm font-medium text-white">{step.task}</h4>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {step.status === 'completed' && (
                        <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs border border-emerald-500/30">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Completed</span>
                        </span>
                      )}
                      {step.status === 'running' && (
                        <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs border border-cyan-500/30 animate-pulse">
                          <RefreshCw className="w-3 h-3 animate-spin" />
                          <span>Running</span>
                        </span>
                      )}
                      {step.status === 'pending' && (
                        <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-700/50 text-slate-400 text-xs border border-slate-600">
                          <Clock className="w-3 h-3" />
                          <span>Pending</span>
                        </span>
                      )}
                      {step.status === 'failed' && (
                        <span className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 text-xs border border-rose-500/30">
                          Failed
                        </span>
                      )}
                    </div>
                  </div>

                  {step.output && (
                    <div className="mt-3 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {step.output}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

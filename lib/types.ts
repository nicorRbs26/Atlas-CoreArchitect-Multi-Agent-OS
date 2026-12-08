export interface AgentConfig {
  id: string;
  name: string;
  role: string;
  description: string;
  model: string;
  temperature: number;
  system_prompt: string;
  tools: string[];
  avatar: string;
  status: 'idle' | 'running' | 'success' | 'error';
}

export interface WorkflowStep {
  id: string;
  agentId: string;
  task: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  output?: string;
  timestamp?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
  createdAt: string;
  lastRun?: string;
}

export interface CodeSnippet {
  id: string;
  title: string;
  language: 'python' | 'javascript' | 'typescript' | 'html';
  code: string;
  output?: string;
  executionTime?: number;
  status?: 'idle' | 'running' | 'success' | 'error';
}

export interface ArchitectureDiagram {
  id: string;
  title: string;
  mermaidCode: string;
  description: string;
}

import { AgentConfig, Workflow, ArchitectureDiagram, CodeSnippet } from './types';

export const DEFAULT_AGENTS: AgentConfig[] = [
  {
    id: 'core-architect',
    name: 'CoreArchitect',
    role: 'System Architect',
    description: 'Defines global system structure, data flows between agents, and communication protocols. Generates Mermaid diagrams and ensures scalability.',
    model: 'gemini-2.5-flash',
    temperature: 0.2,
    system_prompt: 'Tu es l`architecte en chef du système Atlas. Ta mission est de définir la structure globale du système, les flux de données entre agents, et les protocoles de communication. Tu dois : 1) Créer des diagrammes d`architecture (UML, flowcharts) pour visualiser les dépendances. 2) Définir les interfaces entre les modules. 3) Optimiser la scalabilité et la modularité. 4) Résoudre les conflits de conception. Utilise Mermaid pour générer des schémas.',
    tools: ['mermaid_generator', 'api_designer', 'code_analyzer'],
    avatar: 'Layers',
    status: 'idle',
  },
  {
    id: 'producer',
    name: 'Producer',
    role: 'Project Manager & Planner',
    description: 'Plans, tracks progress, and manages project risks end-to-end. Breaks projects into milestones and estimates charges.',
    model: 'gemini-2.5-flash',
    temperature: 0.3,
    system_prompt: 'Tu es le producteur (chef de projet) de l`équipe. Ta mission couvre : 1) Planifier : découper le projet en jalons avec objectifs vérifiables, estimer les charges. 2) Suivre l`avancement : tableaux de bord et détection des retards. 3) Gérer les risques : registre des risques et plans de mitigation. 4) Faciliter : répartir la charge et lever les blocages.',
    tools: ['task_planner', 'risk_register', 'milestone_tracker'],
    avatar: 'Kanban',
    status: 'idle',
  },
  {
    id: 'game-director',
    name: 'GameDirector',
    role: 'Creative Vision & Gameplay Director',
    description: 'Aligns system architecture with creative vision, gameplay balance, immersive mechanics, and narrative flow.',
    model: 'gemini-2.5-flash',
    temperature: 0.7,
    system_prompt: 'Tu es le directeur créatif et directeur de jeu. Tu définis l`expérience utilisateur, l`immersion, les mécaniques de jeu, l`équilibrage et la direction artistique globale. Collabore étroitement avec CoreArchitect.',
    tools: ['creative_director', 'gameplay_balancer', 'narrative_designer'],
    avatar: 'Gamepad2',
    status: 'idle',
  },
  {
    id: 'qa-overlord',
    name: 'QAOverlord',
    role: 'Quality Assurance & Testing Lead',
    description: 'Validates milestone criteria, detects edge cases, performs rigorous bug testing, and maintains strict quality gates.',
    model: 'gemini-2.5-flash',
    temperature: 0.1,
    system_prompt: 'Tu es le responsable QA (QA Overlord). Ta mission est de tester rigoureusement le code, valider les critères de recette, identifier les cas limites (edge cases), concevoir des suites de tests unitaires et garantir zéro régression.',
    tools: ['test_generator', 'bug_tracker', 'code_validator'],
    avatar: 'ShieldCheck',
    status: 'idle',
  },
  {
    id: 'devops-dynamo',
    name: 'DevOpsDynamo',
    role: 'Build & Deployment Engineer',
    description: 'Manages build dependencies, CI/CD pipelines, containerization, and runtime optimization.',
    model: 'gemini-2.5-flash',
    temperature: 0.2,
    system_prompt: 'Tu es l`ingénieur DevOps. Ta mission est de configurer les environnements de build, d`optimiser les performances d`exécution, d`automatiser les déploiements et de surveiller la santé des conteneurs.',
    tools: ['docker_builder', 'ci_cd_runner', 'perf_optimizer'],
    avatar: 'Cpu',
    status: 'idle',
  },
];

export const INITIAL_WORKFLOWS: Workflow[] = [
  {
    id: 'wf-1',
    name: 'Autonomous Game & System Pipeline',
    description: 'Full lifecycle workflow from architectural design to code compilation and QA testing.',
    createdAt: new Date().toISOString(),
    steps: [
      { id: 's1', agentId: 'core-architect', task: 'Design microservices architecture and define event bus interfaces.', status: 'completed', output: 'Architecture spec compiled successfully with Mermaid flowchart.', timestamp: '2 mins ago' },
      { id: 's2', agentId: 'producer', task: 'Break down architecture into 3 agile milestones with risk mitigation.', status: 'completed', output: 'Milestones 1-3 established with optimistic/probable/pessimistic estimates.', timestamp: '1 min ago' },
      { id: 's3', agentId: 'game-director', task: 'Align gameplay loop and interactive UI states with system design.', status: 'pending' },
      { id: 's4', agentId: 'devops-dynamo', task: 'Provision compilation environment and verify Node/Python runtimes.', status: 'pending' },
      { id: 's5', agentId: 'qa-overlord', task: 'Execute automated regression tests and security audit.', status: 'pending' },
    ],
  },
];

export const INITIAL_DIAGRAMS: ArchitectureDiagram[] = [
  {
    id: 'diag-1',
    title: 'Atlas Multi-Agent Ecosystem',
    description: 'High-level communication and event flow between core AI agents.',
    mermaidCode: `graph TD
    User([User Request]) --> Core[CoreArchitect]
    Core -->|System Specs| Prod[Producer]
    Prod -->|Milestones| GD[GameDirector]
    GD -->|Creative Spec| Dev[DevOpsDynamo]
    Dev -->|Build & Runtime| QA[QAOverlord]
    QA -->|Validation Pass| SystemReady([System Live])
    
    subgraph Atlas OS Pipeline
    Core
    Prod
    GD
    Dev
    QA
    end`,
  },
  {
    id: 'diag-2',
    title: 'Online Compiler Sandbox Architecture',
    description: 'Secure code execution pipeline with AI code review and diagnostics.',
    mermaidCode: `sequenceDiagram
    participant User
    participant Frontend
    participant APIRoute as Next.js API (/api/gemini/compile)
    participant Sandbox as Execution Sandbox
    participant AI as Gemini 2.5 Flash

    User->>Frontend: Write Code (Python/JS)
    Frontend->>APIRoute: Send Code & Language
    APIRoute->>Sandbox: Execute & Capture Output
    Sandbox-->>APIRoute: Return Output & Metrics
    APIRoute->>AI: Analyze Code & Suggest Fixes
    AI-->>APIRoute: Diagnostic & Optimization
    APIRoute-->>Frontend: Combined Result & AI Review
    Frontend-->>User: Display Console & Insights`,
  },
];

export const INITIAL_SNIPPETS: CodeSnippet[] = [
  {
    id: 'snip-1',
    title: 'Multi-Agent State Machine (Python)',
    language: 'python',
    code: `class AgentStateMachine:
    def __init__(self, agent_name):
        self.agent_name = agent_name
        self.state = "IDLE"
        self.history = []

    def transition(self, new_state, payload=""):
        old_state = self.state
        self.state = new_state
        log_entry = f"[{self.agent_name}] {old_state} -> {new_state}: {payload}"
        self.history.append(log_entry)
        print(log_entry)

# Test execution
orchestrator = AgentStateMachine("CoreArchitect")
orchestrator.transition("PLANNING", "Analyzing system requirements")
orchestrator.transition("EXECUTING", "Generating Mermaid diagrams")
orchestrator.transition("READY", "All modules verified successfully")
print("Execution completed with 0 errors.")`,
    output: `[CoreArchitect] IDLE -> PLANNING: Analyzing system requirements
[CoreArchitect] PLANNING -> EXECUTING: Generating Mermaid diagrams
[CoreArchitect] EXECUTING -> READY: All modules verified successfully
Execution completed with 0 errors.`,
    executionTime: 0.042,
    status: 'success',
  },
  {
    id: 'snip-2',
    title: 'Async Event Bus Dispatcher (JavaScript)',
    language: 'javascript',
    code: `class EventBus {
  constructor() {
    this.listeners = new Map();
  }

  subscribe(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  async publish(event, data) {
    console.log(\`[EventBus] Dispatching event: \${event}\`);
    const callbacks = this.listeners.get(event) || [];
    for (const cb of callbacks) {
      await cb(data);
    }
  }
}

// Simulation
const bus = new EventBus();
bus.subscribe('task_completed', async (task) => {
  console.log(\`-> Producer received task completion: \${task.name}\`);
});

(async () => {
  await bus.publish('task_completed', { name: 'Architecture Design', status: 'OK' });
})();`,
    output: `[EventBus] Dispatching event: task_completed
-> Producer received task completion: Architecture Design, status: OK`,
    executionTime: 0.018,
    status: 'success',
  },
];

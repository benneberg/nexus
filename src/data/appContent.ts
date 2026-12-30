export interface OnboardingStepItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  actionLabel: string;
  icon: 'compass' | 'layers' | 'message' | 'git-graph' | 'shield-check';
  targetView?: 'dashboard' | 'workspace' | 'deck' | 'ccc' | 'skills' | 'git' | 'info';
  previewTag: string;
}

export interface OverviewPillar {
  id: string;
  title: string;
  description: string;
  icon: 'cpu' | 'target' | 'users' | 'workflow' | 'sparkles';
}

export interface ManualSection {
  id: string;
  title: string;
  summary: string;
  icon: 'layers' | 'rocket' | 'message' | 'layout' | 'network' | 'cpu' | 'git' | 'shield';
  steps?: {
    title: string;
    detail: string;
  }[];
  example?: {
    label: string;
    content: string;
  };
  tips?: string[];
  diagramType?: 'bi-modal' | 'pcard' | 'ccc' | 'skill';
}

export interface FAQItem {
  id: string;
  category: 'Getting Started' | 'Architecture & AI' | 'Security & Persistence' | 'Troubleshooting';
  question: string;
  answer: string;
}

export const APP_META = {
  name: 'Nexus',
  tagline: 'Semantic engineering workspace for intent-driven development',
  version: '1.0.0',
  repoUrl: 'https://github.com/benneberg/nexus',
  contactEmail: 'security@nexus-engineering.dev',
};

export const ONBOARDING_STEPS: OnboardingStepItem[] = [
  {
    id: 'welcome',
    title: 'Welcome to Nexus',
    subtitle: 'Intent-driven engineering',
    description:
      'Nexus separates high-level architectural decisions in your browser (the Brain) from deterministic tooling, indexing, and Git execution on the backend (the Muscle).',
    highlights: [
      'Designed for desktop depth and thumb-friendly mobile triage',
      'Live telemetry and intent dispatch over the /nsp WebSocket gateway',
      'Works immediately with local persistence and optional Gemini orchestration',
    ],
    actionLabel: 'Next: Workspaces',
    icon: 'compass',
    previewTag: 'Bi-modal workspace',
  },
  {
    id: 'workspaces',
    title: 'Create or Import a Workspace',
    subtitle: 'Five ways to start',
    description:
      'Open the workspace modal from the sidebar or dashboard to start blank, clone a Git repository, upload a ZIP archive, pick a blueprint, or scaffold from a plain-English description.',
    highlights: [
      'Save any active workspace as a reusable custom blueprint in Settings',
      'All projects, artifacts, and messages persist automatically in your browser',
      'Push or pull full workspace snapshots anytime via /api/workspace/snapshot',
    ],
    actionLabel: 'Next: Steering & PCards',
    icon: 'layers',
    targetView: 'dashboard',
    previewTag: 'Scaffold & sync',
  },
  {
    id: 'steering',
    title: 'Steer with Chat & PCards',
    subtitle: 'One intent, structured outcomes',
    description:
      'Use Chat to run Flash 3.7, Deep Reasoning, Multi-Brain Consensus, or Security Auditor modes with voice input support. Switch to PCards to triage health, blockers, and one-tap fixes.',
    highlights: [
      'Review step-by-step plans and generated artifacts side-by-side',
      'Dispatch Deploy Fix, Scaffold, or Steer Card actions from any PCard',
      'Dictate steering prompts directly using the Web Speech API',
    ],
    actionLabel: 'Next: Semantic Code Context',
    icon: 'message',
    targetView: 'deck',
    previewTag: 'Chat + Card Deck',
  },
  {
    id: 'ccc',
    title: 'Explore Code Semantically (CCC)',
    subtitle: 'Precision over token dumps',
    description:
      'Common Code Context (CCC) indexes symbols, routes, schemas, and module relationships into a structured graph so agents query exact dependencies instead of flooding context windows.',
    highlights: [
      'Inspect Dependency, Architecture, and Intent graphs visually',
      'Virtualized inspector handles large symbol sets smoothly on mobile',
      'Backed by native ccc-contextcompiler CLI with in-memory fallback',
    ],
    actionLabel: 'Next: Skills & Git Sync',
    icon: 'git-graph',
    targetView: 'ccc',
    previewTag: 'CCC graph engine',
  },
  {
    id: 'skills-git',
    title: 'Extend with Skills & Sync Safely',
    subtitle: 'Modular workflows & version control',
    description:
      'Install permission-scoped Manifest v2 skills (or import portable .nsk bundles), review unified diffs and commit inside Git Sync, and revisit the Support tab anytime for the full manual.',
    highlights: [
      'Every skill declares sandbox scopes such as git:read or fs:write',
      'Stage, unstage, commit, and switch branches directly in Git Sync',
      'Replay this tour anytime from Preferences → Onboarding Guide',
    ],
    actionLabel: 'Get Started',
    icon: 'shield-check',
    targetView: 'workspace',
    previewTag: 'Ready to build',
  },
];

export const OVERVIEW_PILLARS: OverviewPillar[] = [
  {
    id: 'what',
    title: 'What Nexus is',
    description:
      'An AI-native engineering workspace that models software at the architectural level using a React 19 frontend ("Brain") and an Express execution server ("Muscle").',
    icon: 'cpu',
  },
  {
    id: 'problem',
    title: 'The problem it solves',
    description:
      'Traditional IDEs treat AI as a sidecar autocomplete box, struggle on mobile screens, and dump raw files into prompts. Nexus replaces that with intent steering, touch-friendly PCards, and semantic graph context.',
    icon: 'target',
  },
  {
    id: 'users',
    title: 'Who it is for',
    description:
      'Built for systems architects supervising multi-step changes, founders scaffolding prototypes from intent, and AI-first engineers who want structured context and mobile triage.',
    icon: 'users',
  },
  {
    id: 'how',
    title: 'How you interact with it',
    description:
      'Start a workspace, describe goals by text or voice in Chat, inspect code and previews in Builds, triage health in PCards, explore dependencies in Semantic, and ship changes via Git Sync.',
    icon: 'workflow',
  },
];

export const VALUE_HIGHLIGHTS = [
  {
    title: 'Faster concept-to-scaffold',
    detail: 'Move from a plain-English description or reusable blueprint to structured artifacts, PCards, and semantic nodes in one guided flow.',
  },
  {
    title: 'Higher-signal AI context',
    detail: 'CCC extracts exported symbols, routes, schemas, and imports so orchestration stays grounded in your actual codebase structure.',
  },
  {
    title: 'Real mobile ergonomics',
    detail: 'Compact navigation, viewport-safe modals, and PCards let you inspect status, review insights, and dispatch steering actions from a phone.',
  },
  {
    title: 'Clear security boundaries',
    detail: 'API credentials stay strictly on the server, rate limits guard AI/CCC endpoints, and Manifest v2 skills declare explicit permission scopes.',
  },
];

export const MANUAL_SECTIONS: ManualSection[] = [
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    summary:
      'Understand the six building blocks that connect your steering UI to backend execution.',
    icon: 'layers',
    diagramType: 'bi-modal',
    steps: [
      {
        title: 'Brain & Muscle Split',
        detail:
          'The Brain (React 19, Zustand, Monaco Editor) captures intent and renders graphs, diffs, and cards. The Muscle (Express in server.ts) handles Gemini proxying, WebSocket streaming, CCC indexing, snapshots, and Git CLI execution.',
      },
      {
        title: 'Workspaces & Blueprints',
        detail:
          'Each workspace groups its own PCards, artifacts, and semantic index. Active workspaces can be archived, duplicated, exported as JSON snapshots, or saved as reusable custom blueprints.',
      },
      {
        title: 'PCards (Portable Cards)',
        detail:
          'Compact visual cards representing a system or draft. Each card summarizes build status, latency, error count, active goals, blockers, and autonomous insights with direct action buttons.',
      },
      {
        title: 'Common Code Context (CCC)',
        detail:
          'A semantic intermediate representation mapping modules, symbols, dependencies, routes, and schemas so agents and developers can query relationships instead of scanning raw files.',
      },
      {
        title: 'Manifest v2 Skills (.nsk)',
        detail:
          'Reusable engineering capabilities defining triggers, tools, retrieval rules, workflows, prompts, insight triggers, telemetry mappings, and explicit permission scopes.',
      },
      {
        title: 'Nexus Synapse Protocol (NSP)',
        detail:
          'A WebSocket channel (/nsp) carrying live telemetry and intent dispatch events, with automatic fallback to HTTP polling (/api/telemetry) if WebSockets are blocked.',
      },
    ],
  },
  {
    id: 'workspaces',
    title: 'Initializing a Workspace',
    summary:
      'Create a new workspace from any screen using the sidebar plus button or the Dashboard.',
    icon: 'rocket',
    steps: [
      {
        title: '1. Open Initialize Workspace',
        detail:
          'Tap the + icon next to Workspaces in the sidebar (or choose a blueprint card on the Dashboard). The modal scrolls cleanly within mobile portrait viewports.',
      },
      {
        title: '2. Choose a starting mode',
        detail:
          'Pick Blank Workspace, Clone Git Repository, Upload ZIP / Files, AI-Generated Scaffold, or any saved Scaffold Blueprint.',
      },
      {
        title: '3. Configure details',
        detail:
          'Enter a workspace name and optional intent description (or repository URL / ZIP archive). Use "Change Selection" to return to the template list anytime.',
      },
      {
        title: '4. Finalize Build',
        detail:
          'Click Finalize Build. For AI scaffolds, Nexus calls /api/scaffold to generate code artifacts, initial CCC nodes, and PCards, then opens the workspace automatically.',
      },
    ],
    example: {
      label: 'Example AI scaffold prompt',
      content:
        'An off-grid solar monitoring dashboard with live current indicators, daily energy history chart, and low-battery alert rules.',
    },
    tips: [
      'Save a well-structured workspace via Preferences → Save Template to reuse its file layout later.',
      'Use Push Cloud Snapshot in Preferences to persist a server-side backup to workspace-snapshot.json.',
    ],
  },
  {
    id: 'chat-steering',
    title: 'Intent Steering & Multi-Brain Modes',
    summary:
      'Direct code generation, architecture reviews, and audits from the Workspace chat panel.',
    icon: 'message',
    steps: [
      {
        title: '1. Select a Brain Mode',
        detail:
          'Choose Flash 3.7 for fast iteration, Deep Reasoning for complex architectural planning, Multi-Brain Consensus for parallel verification traces, or Security Auditor for vulnerability checks.',
      },
      {
        title: '2. Send text or voice intent',
        detail:
          'Type a clear goal describing the outcome and constraints, or use the microphone button (Web Speech API) to dictate prompts on supported browsers.',
      },
      {
        title: '3. Inspect reasoning & steps',
        detail:
          'Expand orchestration steps and multi-brain traces to confirm planner/verifier decisions before applying generated changes.',
      },
      {
        title: '4. Review artifacts in Builds',
        detail:
          'Open the Builds tab (or right-hand panel on desktop) to edit code in Monaco, inspect diffs, check logs, or preview rendered output.',
      },
    ],
    tips: [
      'State acceptance criteria explicitly (e.g. responsive breakpoints, error handling, or tests to keep passing).',
      'If GEMINI_API_KEY is unset on the server, orchestration gracefully returns deterministic fallback schemas so the UI stays testable.',
    ],
  },
  {
    id: 'pcard-triage',
    title: 'Triaging Systems with PCards',
    summary:
      'Monitor build health and dispatch fixes without opening a desktop editor.',
    icon: 'layout',
    diagramType: 'pcard',
    steps: [
      {
        title: '1. Open the PCards view',
        detail:
          'Select PCards from the desktop sidebar or the mobile bottom navigation bar to browse active system and draft cards.',
      },
      {
        title: '2. Scan runtime & blockers',
        detail:
          'Each card displays build status (SUCCESS, PENDING, or FAILURE), latency, error count, active goals, and current blockers.',
      },
      {
        title: '3. Trigger quick actions',
        detail:
          'Use Deploy Fix on an Autonomous Insight, run quick actions on Project Draft cards, or tap Steer Card / Scaffold to dispatch an orchestration intent event.',
      },
    ],
  },
  {
    id: 'ccc-semantic',
    title: 'Semantic Indexing & CCC Graph',
    summary:
      'Map codebase symbols, routes, and dependencies into a navigable graph.',
    icon: 'network',
    diagramType: 'ccc',
    steps: [
      {
        title: '1. Open the Semantic view',
        detail:
          'Switch to Semantic in navigation to explore Dependency, Architecture, and Intent relationships visually.',
      },
      {
        title: '2. Query from API or CLI',
        detail:
          'Use POST /api/ccc/query for structured JSON results. When ccc-contextcompiler is installed, Nexus runs native ccc query and falls back automatically to in-memory scanning otherwise.',
      },
      {
        title: '3. Refresh compiled context',
        detail:
          'Run npm run ccc for a full compile into .llm-context/, npm run ccc:quick for incremental updates, or npm run ccc:doctor to verify environment health.',
      },
    ],
    example: {
      label: 'CLI quick reference',
      content: 'npm run ccc && ccc query --format json "Artifact" && ccc inspect src/types.ts',
    },
  },
  {
    id: 'skills-marketplace',
    title: 'Skills Marketplace & .nsk Bundles',
    summary:
      'Extend Nexus with Manifest v2 procedural intelligence modules.',
    icon: 'cpu',
    diagramType: 'skill',
    steps: [
      {
        title: '1. Browse & filter',
        detail:
          'Open Marketplace to filter skills by category or search term. Click any skill card to inspect triggers, dependencies, workflows, insight triggers, and sandbox permissions.',
      },
      {
        title: '2. Install, toggle, or update',
        detail:
          'Install marketplace skills into your active registry, toggle individual skills on/off, or update to the latest version when available.',
      },
      {
        title: '3. Import or export .nsk packages',
        detail:
          'Use Export .nsk inside a skill detail modal to download a portable JSON bundle, or Import .nsk in the toolbar to install bundles shared by your team.',
      },
      {
        title: '4. Contribute custom skills',
        detail:
          'Click Contribute Skill to submit a new skill directly to the server-backed registry (skills.json) and broadcast a SKILL_REGISTERED event.',
      },
    ],
    tips: [
      'Grant only the minimal permissions a skill requires (avoid fs:write or git:write for read-only analysis skills).',
    ],
  },
  {
    id: 'git-sync-persistence',
    title: 'Git Sync, Snapshots & Best Practices',
    summary:
      'Keep changes auditable and recover state cleanly across sessions.',
    icon: 'git',
    steps: [
      {
        title: '1. Inspect status & diffs',
        detail:
          'Open Git Sync to check branch status, untracked files, staged/unstaged modifications, and unified diffs backed by /api/git/*.',
      },
      {
        title: '2. Stage, commit, and branch',
        detail:
          'Stage individual files, write concise commit messages, or create and switch branches without leaving Nexus.',
      },
      {
        title: '3. Back up via snapshots',
        detail:
          'Use Preferences → Push Cloud Snapshot to store workspace state in workspace-snapshot.json, or Export Snapshot (.json) for local backups.',
      },
    ],
    tips: [
      'Run npm run lint, npm run test, and npm run build before pushing changes; GitHub Actions verifies all three on every PR.',
      'Re-run the Onboarding Guide anytime from Preferences if onboarding new teammates.',
    ],
  },
];

export const FAQ_CATEGORIES: Array<FAQItem['category']> = [
  'Getting Started',
  'Architecture & AI',
  'Security & Persistence',
  'Troubleshooting',
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-start-1',
    category: 'Getting Started',
    question: 'Do I need a Gemini API key to try Nexus?',
    answer:
      'No. If GEMINI_API_KEY is not configured in the server environment, Nexus falls back to deterministic mock responses for orchestration while keeping workspaces, PCards, Skills, local persistence, and UI navigation fully interactive.',
  },
  {
    id: 'faq-start-2',
    category: 'Getting Started',
    question: 'How do I replay the onboarding guide after skipping or finishing it?',
    answer:
      'Open Preferences (Settings) from the sidebar and click Restart Onboarding Guide in the Onboarding & Help section. You can also open it directly from the Overview tab on this page.',
  },
  {
    id: 'faq-start-3',
    category: 'Getting Started',
    question: 'Can I use Nexus comfortably on a phone in portrait mode?',
    answer:
      'Yes. Mobile portrait uses a compact bottom navigation bar, a slide-out workspace drawer, touch-friendly PCards, and viewport-bounded scrollable modals so controls stay reachable without overflowing the screen.',
  },
  {
    id: 'faq-arch-1',
    category: 'Architecture & AI',
    question: 'What is the Brain / Muscle split?',
    answer:
      'The Brain is the React 19 frontend responsible for intent capture, visualization, editing, and triage. The Muscle is the Express backend (server.ts) responsible for AI API proxying, WebSocket streaming (/nsp), CCC indexing, snapshot storage, and native Git operations.',
  },
  {
    id: 'faq-arch-2',
    category: 'Architecture & AI',
    question: 'How does CCC differ from sending entire files to an LLM?',
    answer:
      'Common Code Context (CCC) compiles your repository into structured symbol indices, routes, type graphs, and dependency manifests (.llm-context/). Querying those artifacts retrieves only the relevant symbols and relationships, keeping prompts concise and grounded.',
  },
  {
    id: 'faq-arch-3',
    category: 'Architecture & AI',
    question: 'What happens if the ccc-contextcompiler CLI is not installed?',
    answer:
      'POST /api/ccc/query automatically falls back to an in-memory workspace scanner that extracts exported TypeScript symbols, routes, and dependencies from disk and marks the response source as memory-ast.',
  },
  {
    id: 'faq-arch-4',
    category: 'Architecture & AI',
    question: 'What is the difference between the four Brain Modes in Chat?',
    answer:
      'Flash 3.7 optimizes for rapid iteration, Deep Reasoning expands planning deliberation, Multi-Brain Consensus runs parallel synthesis and verification steps, and Security Auditor focuses on permissions, input safety, and vulnerability checks.',
  },
  {
    id: 'faq-sec-1',
    category: 'Security & Persistence',
    question: 'Where is my GEMINI_API_KEY stored and is it ever sent to the browser?',
    answer:
      'GEMINI_API_KEY lives strictly in the server environment (process.env) inside server.ts. It is never bundled into Vite client assets, returned in API responses, or requested through any browser UI input.',
  },
  {
    id: 'faq-sec-2',
    category: 'Security & Persistence',
    question: 'Where is my workspace data persisted?',
    answer:
      'Client state is persisted automatically to both localStorage and IndexedDB (via src/lib/db.ts). On the server, contributed skills persist to skills.json and pushed cloud snapshots persist to workspace-snapshot.json.',
  },
  {
    id: 'faq-sec-3',
    category: 'Security & Persistence',
    question: 'How do Manifest v2 skill permissions work?',
    answer:
      'Each skill declares explicit permission scopes such as git:read, git:write, fs:read, or fs:write alongside visual priority and insight triggers. You can inspect these scopes in the Marketplace before installing or importing a .nsk package.',
  },
  {
    id: 'faq-trouble-1',
    category: 'Troubleshooting',
    question: 'Telemetry keeps working even if my browser blocks WebSockets—why?',
    answer:
      'When the /nsp WebSocket connection closes or fails behind a strict proxy, App.tsx automatically switches to HTTP polling against GET /api/telemetry every 5 seconds and stops polling once WebSockets reconnect.',
  },
  {
    id: 'faq-trouble-2',
    category: 'Troubleshooting',
    question: 'Why do Git Sync actions return an error in some sandbox environments?',
    answer:
      'Git endpoints execute native git commands against the repository directory. If the container lacks an initialized .git directory or git binary, the API returns an error until a repository is initialized.',
  },
  {
    id: 'faq-trouble-3',
    category: 'Troubleshooting',
    question: 'How can I verify that my local changes pass all checks?',
    answer:
      'Run npm run lint (TypeScript check), npm run test (Vitest suite), and npm run build (Vite client bundle plus esbuild server bundle). These mirror the automated checks in .github/workflows/ci.yml.',
  },
];

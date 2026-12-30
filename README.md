<div align="center">

# Nexus

**Intent-driven engineering workspace with semantic codebase context and mobile-first triage.**

[![CI](https://github.com/benneberg/nexus/actions/workflows/ci.yml/badge.svg)](https://github.com/benneberg/nexus/actions/workflows/ci.yml)
[![Security](https://github.com/benneberg/nexus/actions/workflows/security.yml/badge.svg)](https://github.com/benneberg/nexus/actions/workflows/security.yml)
[![Dependency Review](https://github.com/benneberg/nexus/actions/workflows/dependency-review.yml/badge.svg)](https://github.com/benneberg/nexus/actions/workflows/dependency-review.yml)
[![Release](https://img.shields.io/github/v/release/benneberg/nexus?include_prereleases&sort=semver)](https://github.com/benneberg/nexus/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=000)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Bun](https://img.shields.io/badge/Bun-Compatible-FBF0DF?logo=bun&logoColor=000)](https://bun.sh/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-F27D26.svg)](./CONTRIBUTING.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Quick Start](#quick-start) · [Capabilities](#current-capabilities) · [API Overview](#api-overview) · [Architecture](./ARCHITECTURE.md) · [Contributing](./CONTRIBUTING.md) · [Security](./SECURITY.md)

</div>

---

## Overview

Nexus is a full-stack, mobile-first engineering workspace that replaces file-by-file editing bottlenecks with **intent-driven steering**, **structured semantic context (CCC)**, and **bi-modal orchestration**:

- **The Brain (Frontend SPA):** A React 19 + TypeScript workspace providing chat steering, Monaco code editing, virtualized semantic graphs, mobile-friendly PCards, a guided onboarding stepper, and an integrated user manual.
- **The Muscle (Backend Runtime):** An Express server (`server.ts`) managing server-side Gemini API proxying, real-time WebSocket telemetry (`/nsp`), native Git commands, skill registry persistence, cloud snapshots, and optional native `ccc-contextcompiler` execution.

---

## Why Nexus Exists

1. **AI as a supervised operator:** Instead of treating AI as a sidecar autocomplete widget, Nexus structures workflows around intent prompts, visible reasoning traces, and reviewable artifacts.
2. **Mobile-first ergonomics:** Compact navigation, viewport-safe scrollable modals, and **PCards** let you inspect build status, blockers, and one-tap fixes from portrait phones as comfortably as on desktop.
3. **Structured context over token dumps:** **Common Code Context (CCC)** extracts symbols, routes, schemas, and dependencies into queryable artifacts (`.llm-context/`) rather than pasting entire repositories into prompts.

---

## Current Capabilities

- **Guided Onboarding & App Information System:**
  - Multi-step **Onboarding Stepper** with progress indicators, step skipping, keyboard navigation, persistent completion, and one-click replay from **Preferences**.
  - Three-tab **About / Support** page with **Overview**, **Detailed Manual** (quick-jump index, workflows, inline architecture diagrams, and tips), and a searchable, categorized **FAQ Accordion**.
- **Responsive Workspace Creation:** Viewport-safe **Initialize Workspace** modal with smooth mobile portrait scrolling to start blank, clone a Git repository, upload a ZIP archive, select a reusable blueprint, or scaffold from plain English via AI.
- **Mobile-First Card Deck (PCards):** Triage runtime status, latency, error counts, goals, blockers, and autonomous insights with direct intent dispatch over NSP.
- **Multi-Brain AI Steering Console:** Switch between *Flash 3.7*, *Deep Reasoning*, *Multi-Brain Consensus*, and *Security Auditor* modes with reasoning trace inspection and optional Web Speech API voice input.
- **Common Code Context (CCC):** Interactive Dependency/Architecture/Intent graphs, virtualized symbol inspection (`@tanstack/react-virtual`), and dual-tier `POST /api/ccc/query` (native `ccc` CLI with automatic in-memory fallback).
- **Nexus Synapse Protocol (NSP):** Bi-directional WebSocket gateway (`/nsp`) streaming telemetry and intent events with automatic HTTP polling fallback (`GET /api/telemetry`).
- **Native Git Engine:** Backend endpoints (`/api/git/*`) and UI console for status, unified diffs, staging, unstaging, commits, and branch switching.
- **Manifest v2 Skill Marketplace:** Browse, install, toggle, contribute, and import/export portable `.nsk` bundles with declared sandbox permissions, persisted in `skills.json`.
- **Multi-Tier Persistence:** Automatic client persistence (`localStorage` + `IndexedDB`) alongside server-backed snapshot sync (`workspace-snapshot.json`) and custom workspace blueprints.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend (Brain)** | React 19, Vite 6, TypeScript 5.8, Tailwind CSS 4, Zustand 5, Motion, Lucide Icons, Monaco Editor, ReactFlow, `@tanstack/react-virtual` |
| **Backend (Muscle)** | Node.js 20+ / Bun, Express 4.21, WebSocket (`ws`), `express-rate-limit`, esbuild |
| **AI Proxy** | `@google/genai` (server-side only; deterministic fallback when `GEMINI_API_KEY` is unset) |
| **Semantic Indexing** | Native `ccc-contextcompiler` CLI (optional) + in-memory workspace scanner |
| **Testing & QA** | Vitest 4, React Testing Library, JSDOM, GitHub Actions (CI, CodeQL, Dependency Review, Release) |

---

## Quick Start

### Prerequisites

- **Node.js 20+** (or **Bun**)
- **Python 3.10+** *(optional, only needed for native `ccc-contextcompiler` CLI)*

### 1. Install Dependencies

```bash
git clone https://github.com/benneberg/nexus.git
cd nexus
npm install
# or with Bun:
bun install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Set your Gemini key in `.env`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

> `GEMINI_API_KEY` is read exclusively by `server.ts` and is never exposed to the browser. If unset, AI orchestration falls back cleanly to deterministic mock schemas so the UI remains fully usable.

### 3. Run in Development

```bash
npm run dev
```

Open `http://localhost:3000`.

### 4. Production Build & Start

```bash
npm run build   # Builds client assets to dist/ and bundles server to dist/server.cjs
npm run start   # Runs node dist/server.cjs on 0.0.0.0:3000
```

---

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Starts Express + Vite middleware on `http://localhost:3000` |
| `npm run build` | Builds frontend (`dist/`) and bundles server (`dist/server.cjs`) |
| `npm run start` | Launches the compiled production server |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run test` | Executes the Vitest unit and integration test suite |
| `npm run ccc` | Runs full context compilation via `ccc-contextcompiler` |
| `npm run ccc:quick` | Runs incremental context update (`ccc -q`) |
| `npm run ccc:doctor` | Runs CCC environment diagnostics (`ccc --doctor`) |

---

## API Overview

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server health check |
| `GET` | `/api/telemetry` | HTTP fallback telemetry metrics |
| `POST` | `/api/orchestrate` | Server-side AI orchestration proxy (rate-limited) |
| `POST` | `/api/scaffold` | AI-assisted workspace scaffolding |
| `POST` | `/api/ccc/index` | Build in-memory semantic graph index |
| `POST` | `/api/ccc/query` | Query symbols, routes, schemas, and dependencies |
| `POST` | `/api/ccc/compile` | Run native CCC compilation into `.llm-context/` |
| `GET` | `/api/ccc/doctor` | Run CCC diagnostics |
| `GET` | `/api/ccc/artifacts` | Read `.llm-context/context-manifest.json` |
| `GET` / `POST` | `/api/orchestration/events` / `/api/nsp/dispatch` | Inspect orchestration events or dispatch intent |
| `GET` | `/api/models/providers` | List configured model provider catalog |
| `GET` / `POST` | `/api/skills/registry` | List or register Manifest v2 skills (`skills.json`) |
| `GET` / `POST` | `/api/workspace/snapshot` | Pull or push workspace snapshots (`workspace-snapshot.json`) |
| `GET` / `POST` | `/api/git/*` | Git `status`, `log`, `diff`, `stage`, `unstage`, `commit`, `branch`, `init`, `sync` |
| `WS` | `/nsp` | Nexus Synapse Protocol telemetry & intent stream |

---

## Project Structure

```text
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                 # Lint, test, and production build checks
│   │   ├── security.yml           # CodeQL analysis & npm security audit
│   │   ├── dependency-review.yml  # Pull request dependency vulnerability review
│   │   └── release.yml            # Tag-triggered build & GitHub Release publishing
│   ├── dependabot.yml             # Automated weekly dependency & action updates
│   └── PULL_REQUEST_TEMPLATE.md   # Contributor verification checklist
├── .llm-context/                  # Compiled CCC artifacts & AI agent context
├── src/
│   ├── data/appContent.ts         # Centralized onboarding, manual & FAQ content
│   ├── components/
│   │   ├── CreateProjectModal.tsx # Viewport-safe workspace initializer modal
│   │   ├── OnboardingStepper.tsx  # Persistent multi-step guided onboarding flow
│   │   ├── OnboardingView.tsx     # Empty-workspace launchpad
│   │   ├── InfoPage.tsx           # 3-tab Overview, Detailed Manual & FAQ Accordion
│   │   ├── CardDeck.tsx           # Mobile-first PCard triage deck
│   │   ├── CCCGraphEditor.tsx     # Visual semantic graph editor
│   │   ├── CCCInspector.tsx       # Virtualized semantic inspector
│   │   ├── GitPanel.tsx           # Native Git console & diff viewer
│   │   ├── SkillsView.tsx         # Manifest v2 skill marketplace (.nsk import/export)
│   │   ├── ProjectSettings.tsx    # Workspace config, snapshots & onboarding reset
│   │   └── workspace/             # Workspace shell, ChatPanel & ArtifactPanel
│   ├── lib/                       # IndexedDB helper, CCC helpers & API client
│   ├── store/useStore.ts          # Zustand store with dual-layer persistence
│   └── __tests__/                 # Vitest unit and integration tests
├── server.ts                      # Express API, WebSocket (/nsp), AI proxy & Git/CCC engines
├── ARCHITECTURE.md                # Authoritative system architecture & invariants
├── CONTRIBUTING.md                # Setup, conventions, skill authoring & PR workflow
├── SECURITY.md                    # Security policy, boundaries & reporting
└── package.json                   # Project manifest and scripts
```

---

## CI / CD & Automation

- **CI (`.github/workflows/ci.yml`):** Runs on pushes and pull requests to `main` — type checking (`lint`), automated tests (`test`), and production bundling (`build`).
- **Security (`.github/workflows/security.yml`):** Runs CodeQL static analysis (`javascript-typescript`) and dependency auditing on pushes, pull requests, and a weekly schedule.
- **Dependency Review (`.github/workflows/dependency-review.yml`):** Blocks pull requests introducing high-severity vulnerable dependencies.
- **Release (`.github/workflows/release.yml`):** Validates, builds, archives `dist/`, and publishes a GitHub Release on `v*` tags.
- **Dependabot (`.github/dependabot.yml`):** Opens weekly grouped update PRs for npm packages and GitHub Actions.

---

## Documentation & Contributing

- **Architecture & Invariants:** [`ARCHITECTURE.md`](./ARCHITECTURE.md)
- **Contributing Guide & Skill Authoring:** [`CONTRIBUTING.md`](./CONTRIBUTING.md)
- **Security Policy & Vulnerability Reporting:** [`SECURITY.md`](./SECURITY.md)
- **AI Agent Operational Context:** [`.llm-context/context.md`](./.llm-context/context.md)

Contributions are welcome — please run `npm run lint`, `npm run test`, and `npm run build` before opening a pull request.

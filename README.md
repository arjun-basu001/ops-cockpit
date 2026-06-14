# 🛰️ Ops-Cockpit | Distributed Systems Control Center

[![GitHub Pages Deployment](https://img.shields.io/github/actions/workflow/status/arjun-basu001/ops-cockpit/deploy.yml?branch=main&label=Deploy%2520Status&logo=github-actions&logoColor=white&style=flat-square)](https://arjun-basu001.github.io/ops-cockpit/)
[![React Version](https://img.shields.io/badge/react-v19.0.0-blue?logo=react&logoColor=white&style=flat-square)](https://react.dev)
[![Vite Framework](https://img.shields.io/badge/vite-v6.2.3-purple?logo=vite&logoColor=white&style=flat-square)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/tailwindcss-v4.1.14-38bdf8?logo=tailwind-css&logoColor=white&style=flat-square)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

**Ops-Cockpit** is an enterprise-grade cloud operations dashboard engineered for modern multi-region topologies. It provides engineering leads, SREs, and on-call operators with an immersive, high-fidelity browser console to orchestrate microservices, monitor container performance, track open security debt, and perform real-time triage on critical runtime incidents.

---

## 🚀 Key Architectural Modules

| Module Service | Monitored Metric | Critical Handshake Daemon | Active Incident Role |
| :--- | :--- | :--- | :--- |
| **Cloud Infrastructure** | Pod Cpu & Memory Pools | `NanoClaw Agent` pod-watcher | Infrastructure Lead |
| **User Authentication** | JWT Auth Token Validation | `Enclave Crypt-Lock` | Account Protocol Lead |
| **Payment Gateway** | Live Merchant Auths | `Hermes Pipeline` (Adyen/Stripe) | Financial Ledger Lead |
| **Data Warehouse** | ETL Payload Pipeline | `Ring-Buffer Schema Catalog` | Analytical Triage Lead |

---

## 🏗️ Technical Architecture & Handshake Flow

Ops-Cockpit functions as a single-view, low-latency control interface. The frontend relies on responsive grid orchestration, customized telemetry matrices, and lazy-loaded drawer panels that simulate asynchronous backend fetch events (750ms enclave handshake cycles).

```
                      ┌───────────────────────────────────────────────┐
                      │                Ops-Cockpit UI                 │
                      │  ┌──────────────┐ ┌──────────────┐ ┌────────┐ │
                      │  │ Service Map  │ │ Telemetry    │ │ Queue  │ │
                      │  │ Visualizer   │ │ KPI Monitors │ │ Status │ │
                      │  └──────┬───────┘ └──────┬───────┘ └────┬───┘ │
                      └─────────┼────────────────┼──────────────┼─────┘
                                │                │              │
                                ▼                ▼              ▼
                      ┌───────────────────────────────────────────────┐
                      │      Real-time Telemetry Ingestion Layer      │
                      └───────────────────────┬───────────────────────┘
                                              │
                               Telemetry Sync │
                                              ▼
                        ┌───────────────────────────────────────────┐
                        │         NanoClaw / Hermes Engine          │
                        │   ┌───────────────────────────────────┐   │
                        │   │   local-secure-handshake-daemon   │   │
                        │   └───────────────────────────────────┘   │
                        └───────────────────────────────────────────┘
```

### Ingestion Pipeline: NanoClaw & Hermes

Distributed container status is kept in sync via dual ingestion daemons optimized for speed and high telemetry integrity:

1. **NanoClaw Container Agent**: 
   - A lightweight, containerized sidecar that monitors pod execution contexts, process threads, and memory allocations.
   - Constantly polls `/sys/fs/cgroup/cpu` and maps active namespaces within the container envelope.
   - Automatically signs outgoing payload streams with cryptographic keys before egress dispatch.

2. **Hermes Ingestion Bus**:
   - A sub-millisecond, memory-mapped message highway engineered for raw logging throughput (supporting up to 12,000 ingest strings/sec).
   - Functions as an asynchronous ring-buffer, preventing event loss if the analytical warehouse encounters backpressure or node-routing delays.
   - Powers real-time transaction journaling for our payment gateways, feeding clean diagnostic log sources into SRE consoles.

---

## ⚡ Quick-Start Scripts

Get your local dev console up and running in seconds. Ops-Cockpit utilizes standard React 19 with Vite, configured to run on port `3000`.

### Prerequisite Setup
Ensure Node.js `v18+` and `npm` are installed on your machine.

```bash
# 1. Clone the repository and navigate to the directory
git clone https://github.com/arjun-basu001/ops-cockpit.git
cd ops-cockpit

# 2. Install all core application dependencies
npm install

# 3. Start the main development server in watch mode
npm run dev
```

### Script Directory

- `npm run dev`: Bootstraps the local dev server on host `0.0.0.0` at port `3000` with hot-reloading.
- `npm run build`: Compiles optimized, production-ready static assets directly into the `/docs` directory.
- `npm run lint`: Triggers the custom TypeScript compiler engine to run strict type-safety checks (`tsc --noEmit`).

---

## 🚢 Continuous CI/CD Deployment

The repository is configured with a robust GitHub Actions runner to push compiling builds directly to **GitHub Pages**.

- **Workflow Path**: `/.github/workflows/deploy.yml`
- **Output Target**: Compiled directly to `/docs` subdirectory for GitHub Pages consumption.
- **Trigger Policy**: Executed automatically on every direct merge or manual commit to the `main` branch.

---

## 🛠️ GitHub Pages Troubleshooting Guide (Solving Blank Screens)

If you configure GitHub Pages for the first time or shift branches, you might see a blank white screen. This section outlines how to resolve this immediately:

### 1. Fix the Target Folder Source in GitHub Settings
Since Ops-Cockpit builds static assets to the specialized `/docs` directory (to keep all deployment files visible and easily manageable on the `main` branch), you must instruct GitHub Pages to point to `/docs` instead of the branch root:

1. Go to your repository on GitHub.
2. Click on **Settings** (clover menu in the top navigation bar).
3. Select **Pages** in the left sidebar menu (under the "Code and automation" section).
4. Under **Build and deployment** -> **Source**, make sure **Deploy from a branch** is selected.
5. In the **Branch** dropdown select **`main`**.
6. **CRITICAL STEP**: Change the directory folder dropdown next to the branch from `/ (root)` to **`/docs`**.
7. Click **Save**.

### 2. Verify Root Base-Path Alignment
Ensure your `vite.config.ts` includes the correct root directory folder sub-address. In our case, this is configured exactly as:
```typescript
base: '/ops-cockpit/'
```
This base path ensures that index files reference the compiled JS/CSS assets under `/ops-cockpit/assets/...` instead of root relative `/assets/...`, which prevents server resolution errors.

### 3. Clear Browser Service Worker Caches
If your page is still blank after applying steps 1 and 2, the browser console may be serving a stale caching layer. Force-reload the page without cache:
* **Chrome/Edge/Firefox (macOS)**: `Cmd + Shift + R`
* **Chrome/Edge/Firefox (Windows/Linux)**: `Ctrl + F5`
* Or open **Chrome DevTools** -> **Application** -> **Storage** -> Click **Clear site data**.

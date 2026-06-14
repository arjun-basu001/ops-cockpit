# 🛰️ Ops-Cockpit | Distributed Systems Control Center

[![GitHub Pages Deployment](https://img.shields.io/github/actions/workflow/status/arjun-basu001/ops-cockpit/deploy.yml?branch=main&label=Deploy%20Status&logo=github-actions&logoColor=white&style=flat-square)](https://arjun-basu001.github.io/ops-cockpit/)
[![React Version](https://img.shields.io/badge/react-v19.0.0-blue?logo=react&logoColor=white&style=flat-square)](https://react.dev)
[![Vite Framework](https://img.shields.io/badge/vite-v6.2.3-purple?logo=vite&logoColor=white&style=flat-square)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/tailwindcss-v4.1.14-38bdf8?logo=tailwind-css&logoColor=white&style=flat-square)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

**Ops-Cockpit** is an enterprise-grade cloud operations dashboard and SRE control panel engineered for modern multi-region topologies. It provides engineering leads, staff architects, SREs, and on-call operators with an immersive, high-fidelity browser console to orchestrate microservices, monitor container performance, track open security debt, and perform real-time triage on critical runtime incidents.

---

## 🏗️ Technical Architecture & Handshake Flow

Ops-Cockpit functions as a single-view, low-latency control interface. The frontend relies on responsive grid layouts, telemetry matrices, and lazy-loaded drawer panels that pull data from the ingestion layer via asynchronous 750ms handshake cycles.

### Telemetry Synchronization Pipeline

Below is the message propagation flow from container host namespace metrics to the React control console:

```mermaid
sequenceDiagram
    autonumber
    participant Host as Linux Container Host (/sys/fs/cgroup)
    participant Agent as NanoClaw Sidecar Daemon (Rust)
    participant Ingress as Hermes Ingestion Bus (mmap Ring-Buffer)
    participant Console as Ops-Cockpit Web UI (React 19)

    Note over Host, Agent: Namespace Telemetry Polling
    Host->>Agent: Reads CPU & Memory namespace parameters
    Note over Agent: Enclave Cryptographic Signing
    Agent->>Agent: Signs payload hashes with enclave hardware keys
    Agent->>Ingress: Dispatches signed telemetry stream (TLS 1.3)
    Note over Ingress: Asynchronous De-queuing
    Ingress->>Ingress: Buffers telemetry logs to absorb warehouse backpressure
    Console->>Ingress: Asynchronous Handshake Pull (750ms Cycle)
    Ingress-->>Console: Returns cryptographically verified state update
```

### Ingestion Engine: NanoClaw & Hermes

Distributed container status is kept in sync via dual ingestion daemons optimized for speed and telemetry integrity:

1. **NanoClaw Container Agent**: 
   - A lightweight, containerized sidecar that monitors pod execution contexts, process threads, and namespace memory allocations.
   - Constantly polls `/sys/fs/cgroup/cpu` and maps active namespaces within the container envelope.
   - Automatically signs outgoing payload streams with cryptographic keys before egress dispatch.

2. **Hermes Ingestion Bus**:
   - A sub-millisecond, memory-mapped message highway engineered for raw logging throughput (supporting up to 12,000 ingest strings/sec).
   - Functions as an asynchronous ring-buffer, preventing event loss if the analytical warehouse encounters backpressure or node-routing delays.
   - Powers real-time transaction journaling for our payment gateways, feeding clean diagnostic log sources into SRE consoles.

---

## 🚀 Core Architectural Modules

The dashboard monitors four critical platform boundaries:

| Module Service | Monitored Metric | Critical Handshake Daemon | Active Incident Role |
| :--- | :--- | :--- | :--- |
| **Cloud Infrastructure** | Pod Cpu & Memory Pools | `NanoClaw Agent` pod-watcher | Infrastructure Lead |
| **User Authentication** | JWT Auth Token Validation | `Enclave Crypt-Lock` | Account Protocol Lead |
| **Payment Gateway** | Live Merchant Auths | `Hermes Pipeline` (Adyen/Stripe) | Financial Ledger Lead |
| **Data Warehouse** | ETL Payload Pipeline | `Ring-Buffer Schema Catalog` | Analytical Triage Lead |

---

## ⚡ Quick-Start Scripts

Get your local dev console up and running. Ops-Cockpit utilizes React 19 with Vite, configured to run on port `3000`.

### Prerequisite Setup
Ensure Node.js `v18+` and `npm` (or `bun` v1.0+) are installed.

```bash
# 1. Clone the repository and navigate to the directory
git clone https://github.com/arjun-basu001/ops-cockpit.git
cd ops-cockpit

# 2. Install all core application dependencies
bun install
# Or:
npm install

# 3. Start the main development server in watch mode
bun run dev
# Or:
npm run dev
```

### Script Directory

- `bun run dev`: Bootstraps the local dev server on host `0.0.0.0` at port `3000` with hot-reloading.
- `bun run build`: Compiles optimized, production-ready static assets directly into the `/docs` directory.
- `bun run lint`: Triggers the custom TypeScript compiler engine to run strict type-safety checks (`tsc --noEmit`).

---

## 🚢 Continuous CI/CD Deployment

The repository is configured with a GitHub Actions runner to push compiling builds directly to **GitHub Pages**.

- **Workflow Path**: `/.github/workflows/deploy.yml`
- **Output Target**: Compiled directly to `/docs` subdirectory for GitHub Pages consumption.
- **Trigger Policy**: Executed automatically on every direct merge or manual commit to the `main` branch.

---

## 🛠️ GitHub Pages Troubleshooting Runbook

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

# Ops-Cockpit | Distributed Systems Control Center

Ops-Cockpit is an enterprise-grade cloud operations dashboard designed for modern multi-region topologies. It provides engineering leads and on-call operators with an immersive, high-fidelity console for orchestrating microservices, tracking infrastructure health metrics, inspecting analytics clusters, and debugging transaction journals in real-time.

---

## ⚡ Quick-Start Scripts

Get your local dev console up and running in seconds. Ops-Cockpit utilizes standard React with Vite on port `3000`.

### Prerequisite Setup
Ensure Node.js `v18+` and `npm` are installed on your machine.

```bash
# 1. Clone the repository and navigate to the directory
git clone https://github.com/your-org/ops-cockpit.git
cd ops-cockpit

# 2. Install all core application dependencies
npm install

# 3. Start the main development server in watch mode
npm run dev
```

### Script Directory

- `npm run dev`: Bootstraps the local dev server on host `0.0.0.0` at port `3000` with hot-reloading simulated constraints.
- `npm run build`: Compiles optimized, production-ready React static assets under the `/dist/` directory.
- `npm run lint`: Triggers the custom TypeScript engine to run type-safety checks (`tsc --noEmit`).

---

## 🏗️ Architecture & Core Handshakes

Ops-Cockpit functions as a single-view, low-latency control interface. The frontend relies on responsive grid orchestration, customized telemetry matrices, and lazy-loaded drawer panels that simulate asynchronous backend fetch events (750ms enclave handshake cycles).

```
   ┌────────────────────────────────────────────────────────┐
   │                    Ops-Cockpit UI                      │
   │  ┌───────────────┐ ┌───────────────┐ ┌──────────────┐  │
   │  │  Service Map  │ │ Telemetry KPI │ │ Queue Status │  │
   │  └───────┬───────┘ └───────┬───────┘ └──────┬───────┘  │
   └──────────┼─────────────────┼────────────────┼──────────┘
              │                 │                │
              ▼                 ▼                ▼
   ┌────────────────────────────────────────────────────────┐
   │           Real-time Telemetry Ingestion Layer          │
   └────────────────────────────┬───────────────────────────┘
                                │
               Telemetry Sync   ▼
         ┌──────────────────────────────────────┐
         │       NanoClaw / Hermes Engine       │
         │  ┌────────────────────────────────┐  │
         │  │ local-secure-handshake-daemon  │  │
         │  └────────────────────────────────┘  │
         └──────────────────────────────────────┘
```

### Ingestion Pipeline: NanoClaw & Hermes

Local container ingestion, telemetry streaming, and metrics piping are facilitated through two proprietary on-site collection daemons:

1. **NanoClaw Container Agent**: 
   - A lightweight, containerized sidecar that monitors pod execution contexts, process threads, and memory allocations.
   - Constantly polls `/sys/fs/cgroup/cpu` and namespaces of your runtime processes inside the container.
   - Automatically wraps outgoing payload streams with cryptographic signatures before egress dispatch.

2. **Hermes Ingestion Bus**:
   - A sub-millisecond, memory-mapped message highway engineered for raw logging throughput (supporting up to 12,000 ingest strings/sec).
   - Functions as an asynchronous ring buffer, queuing events locally if the analytical warehouse encounters backpressure or node routing delays.
   - Handles real-time transaction journaling for our payment gateways, providing the primary diagnostic log source for operators.

Whenever an operator changes an **Incident Lead** or toggles a node, the change propagates locally and invokes simulated telemetry sync loops designed to match the behavior of our live NanoClaw monitoring agents.

---

## 🚢 Continuous CI/CD Deployment

The repository is pre-configured with a robust GitHub Actions runner to push compiling builds directly to **GitHub Pages** under the `/ops-cockpit/` base path.

- **Trigger Policy**: Executed automatically on every direct merge or manual commit to the `main` branch.
- **Workflow Path**: `.github/workflows/deploy.yml`
- **Asset Destination**: Pushes the fully bundle-optimized outputs directly to the dedicated `gh-pages` branch.

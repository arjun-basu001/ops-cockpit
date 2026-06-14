import React, { useState, useMemo, useEffect } from 'react';

type ServiceId = 'cloud-infra' | 'user-auth' | 'payment-gateway' | 'data-warehouse';

interface LogEntry {
  timestamp: string;
  type: 'INFO' | 'SUCCESS' | 'WARN' | 'CRITICAL' | 'ERROR';
  message: string;
}

interface BacklogTask {
  id: number;
  task: string;
  priority: 'P0' | 'P1' | 'P2' | 'P3';
  status: string;
}

interface ServiceData {
  id: ServiceId;
  name: string;
  icon: string;
  status: 'Healthy' | 'Failing' | 'Building';
  statusCode: 'healthy' | 'failing' | 'building';
  coverage: number;
  alertCount: number;
  alertType: 'warning' | 'bug_report' | 'update' | 'check_circle';
  alertLabel: string;
  logs: LogEntry[];
  backlog: BacklogTask[];
  incidentLead: string | null;
}

function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightText(text: string, search: string) {
  if (!search) return text;
  const parts = text.split(new RegExp(`(${escapeRegExp(search)})`, 'gi'));
  return (
    <>
      {parts.map((part, i) => 
        part.toLowerCase() === search.toLowerCase() ? (
          <mark key={i} className="bg-sky-500/35 text-white font-semibold rounded-[2px] px-0.5">{part}</mark>
        ) : (
          part
        )
      )}
    </>
  );
}

function CopyableCode({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-4 rounded-lg overflow-hidden border border-slate-800 bg-[#030712] font-mono text-xs">
      <div className="flex justify-between items-center px-4 py-2 bg-slate-900/50 border-b border-slate-800/80 text-[10px] text-slate-500 uppercase tracking-wider font-bold">
        <span>{language}</span>
        <button 
          onClick={handleCopy}
          className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[14px]">
            {copied ? 'check_circle' : 'content_copy'}
          </span>
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-slate-300 select-all"><code>{code}</code></pre>
    </div>
  );
}

// Interactive SVG Diagram Component
function InteractiveDiagram({ activeSection, setActiveSection }: { activeSection: string; setActiveSection: (s: string) => void }) {
  return (
    <div className="bg-[#030712] border border-slate-800/60 p-6 rounded-xl space-y-4 shadow-lg shadow-black/10">
      <div className="flex justify-between items-center text-xs text-slate-400">
        <span className="font-semibold text-slate-300">Interactive System Topology Flow (Click elements to navigate docs)</span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded">
          <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse"></span> Telemetry Syncing
        </span>
      </div>
      <div className="relative overflow-x-auto">
        <svg viewBox="0 0 800 240" className="w-full min-w-[640px] h-auto font-sans select-none">
          <defs>
            <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
            <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#6b21a8" />
            </linearGradient>
            <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
            </marker>
          </defs>

          {/* Flow Lines */}
          <path d="M 210 120 L 290 120" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)" />
          <path d="M 470 120 L 510 120 L 510 65 L 560 65" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrow)" />
          <path d="M 470 120 L 510 120 L 510 175 L 560 175" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrow)" />

          {/* Animated Flow Packets */}
          <line x1="210" y1="120" x2="290" y2="120" stroke="#0ea5e9" strokeWidth="2" className="animate-flow-line" />
          <path d="M 470 120 L 510 120 L 510 65 L 560 65" stroke="#a855f7" strokeWidth="2" fill="none" className="animate-flow-line" />
          <path d="M 470 120 L 510 120 L 510 175 L 560 175" stroke="#f59e0b" strokeWidth="2" fill="none" className="animate-flow-line" />

          {/* Nodes */}
          {/* Node 1: Ops-Cockpit UI */}
          <g onClick={() => setActiveSection('welcome')} className="cursor-pointer group">
            <rect x="30" y="80" width="180" height="80" rx="12" fill="#0b0f19" stroke={activeSection === 'welcome' ? '#38bdf8' : '#334155'} strokeWidth={activeSection === 'welcome' ? '2.5' : '1.5'} className="transition-all duration-200 group-hover:stroke-sky-500" />
            <rect x="42" y="92" width="28" height="28" rx="6" fill="url(#blueGrad)" />
            <text x="56" y="111" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" pointerEvents="none">🛰️</text>
            <text x="82" y="108" fill="#ffffff" fontSize="13" fontWeight="bold" className="group-hover:fill-sky-400 transition-colors">Ops-Cockpit UI</text>
            <text x="82" y="126" fill="#64748b" fontSize="11">React 19 Console</text>
            <text x="82" y="144" fill="#38bdf8" fontSize="10" fontWeight="600" className="opacity-0 group-hover:opacity-100 transition-opacity">View Docs →</text>
          </g>

          {/* Node 2: Ingestion Layer */}
          <g onClick={() => setActiveSection('architecture')} className="cursor-pointer group">
            <rect x="290" y="80" width="180" height="80" rx="12" fill="#0b0f19" stroke={activeSection === 'architecture' ? '#38bdf8' : '#334155'} strokeWidth={activeSection === 'architecture' ? '2.5' : '1.5'} className="transition-all duration-200 group-hover:stroke-sky-500" />
            <rect x="302" y="92" width="28" height="28" rx="6" fill="url(#purpleGrad)" />
            <text x="316" y="111" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" pointerEvents="none">⚙️</text>
            <text x="342" y="108" fill="#ffffff" fontSize="13" fontWeight="bold" className="group-hover:fill-purple-400 transition-colors">Ingestion Layer</text>
            <text x="342" y="126" fill="#64748b" fontSize="11">Data Sync Gateway</text>
            <text x="342" y="144" fill="#a855f7" fontSize="10" fontWeight="600" className="opacity-0 group-hover:opacity-100 transition-opacity">View Docs →</text>
          </g>

          {/* Node 3: NanoClaw Agent */}
          <g onClick={() => setActiveSection('nanoclaw')} className="cursor-pointer group">
            <rect x="560" y="25" width="210" height="70" rx="12" fill="#0b0f19" stroke={activeSection === 'nanoclaw' ? '#38bdf8' : '#334155'} strokeWidth={activeSection === 'nanoclaw' ? '2.5' : '1.5'} className="transition-all duration-200 group-hover:stroke-sky-500" />
            <rect x="572" y="36" width="28" height="28" rx="6" fill="url(#emeraldGrad)" />
            <text x="586" y="55" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" pointerEvents="none">🦎</text>
            <text x="612" y="51" fill="#ffffff" fontSize="13" fontWeight="bold" className="group-hover:fill-emerald-400 transition-colors">NanoClaw Agent</text>
            <text x="612" y="69" fill="#64748b" fontSize="11">cgroup Pod Watcher</text>
            <text x="612" y="82" fill="#34d399" fontSize="9" fontWeight="600" className="opacity-0 group-hover:opacity-100 transition-opacity font-mono">edge-crypto sign</text>
          </g>

          {/* Node 4: Hermes Bus */}
          <g onClick={() => setActiveSection('hermes')} className="cursor-pointer group">
            <rect x="560" y="135" width="210" height="70" rx="12" fill="#0b0f19" stroke={activeSection === 'hermes' ? '#38bdf8' : '#334155'} strokeWidth={activeSection === 'hermes' ? '2.5' : '1.5'} className="transition-all duration-200 group-hover:stroke-sky-500" />
            <rect x="572" y="146" width="28" height="28" rx="6" fill="url(#amberGrad)" />
            <text x="586" y="165" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle" pointerEvents="none">⚡</text>
            <text x="612" y="161" fill="#ffffff" fontSize="13" fontWeight="bold" className="group-hover:fill-amber-400 transition-colors">Hermes Pipeline</text>
            <text x="612" y="179" fill="#64748b" fontSize="11">mmap Message Bus</text>
            <text x="612" y="192" fill="#f59e0b" fontSize="9" fontWeight="600" className="opacity-0 group-hover:opacity-100 transition-opacity font-mono">ring-buffer queue</text>
          </g>
        </svg>
      </div>
    </div>
  );
}

interface DocsViewProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

const DOCS_SECTIONS = [
  {
    id: 'welcome',
    title: 'Welcome & Overview',
    icon: 'info',
    content: `Ops-Cockpit is an enterprise-grade cloud operations dashboard engineered for modern multi-region topologies. It provides engineering leads, SREs, and on-call operators with an immersive, high-fidelity browser console to orchestrate microservices, monitor container performance, track open security debt, and perform real-time triage on critical runtime incidents.

Key architectural modules:
- Cloud Infrastructure: CPU pools and pod configurations.
- User Authentication: Gatekeeper Bcrypt auth and JWT locks.
- Payment Gateway: Stripe and Adyen authorization transactions.
- Data Warehouse: Clickhouse analytics ETL ring-buffer schemas.`
  },
  {
    id: 'getting-started',
    title: 'Getting Started',
    icon: 'play_circle',
    content: `To build and run Ops-Cockpit locally:
1. Ensure Node.js v18+ and npm are installed.
2. Clone the repository and run dependency setup:
   git clone https://github.com/arjun-basu001/ops-cockpit.git
   cd ops-cockpit
   npm install
3. Launch development server:
   npm run dev
4. Compile production-ready assets:
   npm run build
5. Strict compiler checks:
   npm run lint`
  },
  {
    id: 'architecture',
    title: 'Architecture Topology',
    icon: 'hub',
    content: `Ops-Cockpit functions as a single-view, low-latency control interface. The frontend relies on responsive grid layouts, telemetry matrices, and lazy-loaded drawer panels that simulate enclave handshakes every 750ms.

System Telemetry Loop:
- Sidecar processes map CPU and namespaces.
- Ingestion highway registers events.
- Dashboard queries state updates asynchronously.`
  },
  {
    id: 'nanoclaw',
    title: 'Telemetry: NanoClaw',
    icon: 'cloud',
    content: `NanoClaw is a containerized sidecar agent:
- Constantly queries namespace allocations at '/sys/fs/cgroup/cpu'.
- Generates metrics signatures using hardware enclave keys for cryptography.`
  },
  {
    id: 'hermes',
    title: 'Telemetry: Hermes',
    icon: 'payments',
    content: `Hermes is a high-throughput memory-mapped ingestion bus:
- Processes up to 12,000 ingest logging strings per second.
- Integrates a circular ring-buffer to absorb warehouse backpressure.
- Provides real-time transactional diagnostic streams.`
  },
  {
    id: 'cicd',
    title: 'CI/CD Deployment',
    icon: 'rocket_launch',
    content: `Continuous deployment is driven by GitHub Actions:
- Path: '/.github/workflows/deploy.yml'
- Compiles Vite production files to the '/docs' directory.
- Pages settings must point to '/docs' folder.`
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting Guide',
    icon: 'error_outline',
    content: `Common issues when shifting domains:
1. Blank screen: Configure GitHub Pages to point to '/docs' subdirectory.
2. Resource 404s: Verify 'base: \"/ops-cockpit/\"' in 'vite.config.ts'.
3. Cache latency: Perform hard reload (Cmd+Shift+R / Ctrl+F5) or clear site storage.`
  }
];

function DocsView({ activeSection, setActiveSection }: DocsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const getMatchCount = (section: typeof DOCS_SECTIONS[0]) => {
    if (!searchQuery) return 0;
    const textToSearch = `${section.title} ${section.content}`.toLowerCase();
    const matches = textToSearch.match(new RegExp(escapeRegExp(searchQuery.toLowerCase()), 'g'));
    return matches ? matches.length : 0;
  };

  return (
    <div className="flex flex-col md:flex-row flex-1 overflow-hidden h-full">
      {/* Docs Left Navigation Sidebar */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-800/80 bg-[#030712]/50 flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-850">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search docs..."
              className="w-full bg-slate-900/60 pl-8 pr-3 py-1.5 rounded-md border border-slate-800 focus:border-sky-500/40 text-xs text-slate-200 placeholder-slate-500 outline-none"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
                <span className="material-symbols-outlined text-xs">close</span>
              </button>
            )}
          </div>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-2 space-y-1">
          {DOCS_SECTIONS.map((sec) => {
            const matches = getMatchCount(sec);
            return (
              <button
                key={sec.id}
                onClick={() => {
                  setActiveSection(sec.id);
                  const element = document.getElementById(`doc-sec-${sec.id}`);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs font-semibold transition-all ${activeSection === sec.id ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-400 hover:bg-slate-900/40 hover:text-white border border-transparent'}`}
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">{sec.icon}</span>
                  <span>{sec.title}</span>
                </div>
                {matches > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[9px] bg-sky-500/20 text-sky-350 border border-sky-500/20 font-bold">{matches}</span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Docs Right Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-10 bg-[#020617]">
        {/* Welcome Section */}
        <section id="doc-sec-welcome" className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <span className="material-symbols-outlined text-sky-400 text-2xl">info</span>
            <h1 className="text-xl font-bold text-white tracking-tight">{highlightText('Welcome & Overview', searchQuery)}</h1>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            {highlightText('Ops-Cockpit is an enterprise-grade cloud operations dashboard engineered for modern multi-region topologies. It provides engineering leads, SREs, and on-call operators with an immersive, high-fidelity browser console to orchestrate microservices, monitor container performance, track open security debt, and perform real-time triage on critical runtime incidents.', searchQuery)}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="bg-[#0b0f19]/60 border border-slate-800/80 p-4 rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-sky-400 uppercase tracking-wider">🛰️ Real-Time Telemetry</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Stream CPU allocation bounds, transaction flow velocities, and data schemas across container boundaries into a centralized interactive dashboard.
              </p>
            </div>
            <div className="bg-[#0b0f19]/60 border border-slate-800/80 p-4 rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">🛡️ Incidents Escalation</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Assign live incident managers to warning zones instantly, tracking security debt vulnerabilities and processing transaction journal errors.
              </p>
            </div>
          </div>
        </section>

        {/* Getting Started Section */}
        <section id="doc-sec-getting-started" className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <span className="material-symbols-outlined text-sky-400 text-2xl">play_circle</span>
            <h2 className="text-xl font-bold text-white tracking-tight">{highlightText('Getting Started', searchQuery)}</h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Follow these commands to deploy, verify, or run local instances of Ops-Cockpit:
          </p>
          <h4 className="text-xs font-bold text-slate-450 uppercase tracking-widest mt-4">1. Local Setup Commands</h4>
          <CopyableCode
            code={`git clone https://github.com/arjun-basu001/ops-cockpit.git\ncd ops-cockpit\nbun install # or npm install`}
            language="bash"
          />
          <h4 className="text-xs font-bold text-slate-455 uppercase tracking-widest mt-4">2. Launching Development Server</h4>
          <CopyableCode
            code={`bun run dev # or npm run dev`}
            language="bash"
          />
          <h4 className="text-xs font-bold text-slate-455 uppercase tracking-widest mt-4">3. Production Bundle Build</h4>
          <CopyableCode
            code={`bun run build # or npm run build`}
            language="bash"
          />
          <h4 className="text-xs font-bold text-slate-455 uppercase tracking-widest mt-4">4. Run Compiler Linter Checks</h4>
          <CopyableCode
            code={`bun run lint # or npm run lint`}
            language="bash"
          />
        </section>

        {/* Architecture Section */}
        <section id="doc-sec-architecture" className="space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <span className="material-symbols-outlined text-sky-400 text-2xl">hub</span>
            <h2 className="text-xl font-bold text-white tracking-tight">{highlightText('Architecture Topology', searchQuery)}</h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Ops-Cockpit works as a single-view, low-latency control interface. The frontend relies on responsive grid structures, telemetry matrices, and lazy-loaded drawer panels that simulate enclave handshakes every 750ms.
          </p>
          
          <InteractiveDiagram activeSection={activeSection} setActiveSection={setActiveSection} />

          <h3 className="text-sm font-bold text-slate-300 mt-6">Core Architectural Boundary Services</h3>
          <div className="border border-slate-800 rounded-lg overflow-hidden bg-[#030712] text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0e1321] border-b border-slate-800 text-slate-450 uppercase font-bold text-[10px]">
                  <th className="px-4 py-3">Module Service</th>
                  <th className="px-4 py-3">Monitored Metric</th>
                  <th className="px-4 py-3">Handshake Daemon</th>
                  <th className="px-4 py-3">Incident Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300 font-mono text-[11px]">
                <tr className="hover:bg-slate-900/50">
                  <td className="px-4 py-3 font-sans font-semibold text-slate-200">Cloud Infrastructure</td>
                  <td className="px-4 py-3 text-emerald-450">CPU & Memory pools</td>
                  <td className="px-4 py-3">NanoClaw Agent</td>
                  <td className="px-4 py-3 font-sans">Infrastructure Lead</td>
                </tr>
                <tr className="hover:bg-slate-900/50">
                  <td className="px-4 py-3 font-sans font-semibold text-slate-200">User Authentication</td>
                  <td className="px-4 py-3 text-sky-450">JWT Validation</td>
                  <td className="px-4 py-3">Enclave Crypt-Lock</td>
                  <td className="px-4 py-3 font-sans">Account Protocol Lead</td>
                </tr>
                <tr className="hover:bg-slate-900/50">
                  <td className="px-4 py-3 font-sans font-semibold text-slate-200">Payment Gateway</td>
                  <td className="px-4 py-3 text-amber-450">Live Merchant Auths</td>
                  <td className="px-4 py-3">Hermes Pipeline</td>
                  <td className="px-4 py-3 font-sans">Financial Ledger Lead</td>
                </tr>
                <tr className="hover:bg-slate-900/50">
                  <td className="px-4 py-3 font-sans font-semibold text-slate-200">Data Warehouse</td>
                  <td className="px-4 py-3 text-indigo-400">ETL Pipeline</td>
                  <td className="px-4 py-3">Ring-Buffer Catalog</td>
                  <td className="px-4 py-3 font-sans">Analytical Triage Lead</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* NanoClaw Section */}
        <section id="doc-sec-nanoclaw" className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <span className="material-symbols-outlined text-emerald-400 text-2xl">cloud</span>
            <h2 className="text-xl font-bold text-white tracking-tight">{highlightText('Telemetry: NanoClaw', searchQuery)}</h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            The NanoClaw daemon runs as a lightweight, containerized sidecar inside the pod boundaries. It gathers low-level metrics and signs them cryptographically to prevent telemetry interception or spoofing.
          </p>
          <div className="bg-[#0b1329]/50 border border-emerald-500/20 p-4.5 rounded-xl space-y-2">
            <h4 className="text-xs font-bold text-emerald-450 uppercase font-mono">Linux Control Group Namespace Queries</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              NanoClaw performs telemetry checks by scanning the `/sys/fs/cgroup/cpu` path directly. This ensures SREs monitor raw CPU pool allocations instead of aggregate virtual container reports.
            </p>
          </div>
        </section>

        {/* Hermes Section */}
        <section id="doc-sec-hermes" className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <span className="material-symbols-outlined text-amber-400 text-2xl">payments</span>
            <h2 className="text-xl font-bold text-white tracking-tight">{highlightText('Telemetry: Hermes', searchQuery)}</h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            The Hermes Ingestion Bus is designed for high-velocity logging events. Engineered with a memory-mapped circular queue, it absorbs query spikes during incident triage sessions without creating database locking contentions.
          </p>
          <div className="bg-[#1c1409]/40 border border-amber-500/20 p-4.5 rounded-xl space-y-2">
            <h4 className="text-xs font-bold text-amber-400 uppercase font-mono">Memory-Mapped Ring-Buffer Mechanics</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Hermes handles up to 12,000 ingest logging lines per second. It leverages circular 'mmap' ring-buffers to maintain real-time transaction journaling for our payment gateways, decoupling Stripe/Adyen auth loops from slow storage layers.
            </p>
          </div>
        </section>

        {/* CI/CD Section */}
        <section id="doc-sec-cicd" className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <span className="material-symbols-outlined text-sky-400 text-2xl">rocket_launch</span>
            <h2 className="text-xl font-bold text-white tracking-tight">{highlightText('CI/CD Deployment', searchQuery)}</h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            The repository includes a GitHub Actions configuration that automatically compiles code changes and pushes builds to GitHub Pages.
          </p>
          <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl space-y-2">
            <span className="block text-[10px] text-slate-500 font-mono">Workflow Config Path</span>
            <p className="text-xs text-slate-300 font-semibold font-mono">/.github/workflows/deploy.yml</p>
            <p className="text-xs text-slate-450 leading-relaxed">
              Triggered automatically on all pushes to the `main` branch. Outputs compiled production assets into the `/docs` folder which are served by the GitHub Pages CDN.
            </p>
          </div>
        </section>

        {/* Troubleshooting Section */}
        <section id="doc-sec-troubleshooting" className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
            <span className="material-symbols-outlined text-rose-400 text-2xl">error_outline</span>
            <h2 className="text-xl font-bold text-white tracking-tight">{highlightText('Troubleshooting Guide', searchQuery)}</h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Follow this runbook if your deployed GitHub Pages domain displays a blank screen or fails to resolve bundle files:
          </p>
          <div className="space-y-4 font-body-sm text-xs">
            <div className="bg-[#1c0f0f]/40 border border-rose-500/20 p-4.5 rounded-xl">
              <h4 className="text-xs font-bold text-rose-455 mb-1.5">1. Check GitHub Pages Directory Target</h4>
              <p className="text-slate-400 leading-relaxed">
                By default, GitHub Pages serves files from the branch root. In your repository dashboard, go to Settings &rarr; Pages &rarr; Build and Deployment &rarr; Source, and toggle the directory dropdown next to the branch name from `/ (root)` to `/docs`.
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-4.5 rounded-xl">
              <h4 className="text-xs font-bold text-slate-300 mb-1.5">2. Check Root Base-Path Alignment</h4>
              <p className="text-slate-400 leading-relaxed">
                Ensure `vite.config.ts` exports `base: '/ops-cockpit/'`. Without this config, bundle script addresses default to absolute paths and throw 404 errors when hosted on subdomain pages.
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-4.5 rounded-xl">
              <h4 className="text-xs font-bold text-slate-300 mb-1.5">3. Refresh Caching Layers</h4>
              <p className="text-slate-400 leading-relaxed">
                Force refresh your browser (Cmd + Shift + R or Ctrl + F5) or clear storage state in DevTools to flush old service worker caching structures.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

interface TeamViewProps {
  services: Record<ServiceId, ServiceData>;
  setServices: React.Dispatch<React.SetStateAction<Record<ServiceId, ServiceData>>>;
  setIsAssigningLead: (val: boolean) => void;
  activeDrawer: ServiceId | null;
  setActiveDrawer: (val: ServiceId | null) => void;
}

function TeamView({ services, setServices, setIsAssigningLead, activeDrawer, setActiveDrawer }: TeamViewProps) {
  const onCallRoster = [
    { name: 'Claire Cooper', role: 'Primary On-Call Lead', status: 'Online', tz: 'Europe/Berlin', email: 'c.cooper@ops.internal', alerts: 0, avatar: 'CC' },
    { name: 'Arjun Malhotra', role: 'Secondary On-Call', status: 'Online', tz: 'Asia/Kolkata', email: 'a.malhotra@ops.internal', alerts: 2, avatar: 'AM' },
    { name: 'Sanjay Dutt', role: 'Analytical Triage Lead', status: 'Away', tz: 'Asia/Kolkata', email: 's.dutt@ops.internal', alerts: 0, avatar: 'SD' },
    { name: 'Elena Rostova', role: 'Account Protocol Lead', status: 'Online', tz: 'Europe/Moscow', email: 'e.rostova@ops.internal', alerts: 14, avatar: 'ER' }
  ];

  const serviceKeys: ServiceId[] = ['cloud-infra', 'user-auth', 'payment-gateway', 'data-warehouse'];

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 bg-[#020617]">
      {/* Tab Header */}
      <div>
        <h2 className="font-headline-md text-3xl font-bold text-white tracking-tight">System Operations Team</h2>
        <p className="font-body-md text-sm text-slate-400 mt-1">On-Call Rotations, Incident Assignments, and Service Ownership</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* On-Call Roster Grid */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-sky-400">group</span> On-Call Escalation Roster
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {onCallRoster.map((eng) => (
                <div key={eng.name} className="p-4 rounded-xl bg-[#0b0f19] border border-slate-800/80 flex items-center gap-3.5 hover:border-slate-700/80 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-slate-850 border border-slate-700 text-white flex items-center justify-center font-bold text-xs shrink-0 relative">
                    {eng.avatar}
                    <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#0b0f19] ${eng.status === 'Online' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{eng.name}</h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5 truncate">{eng.role}</p>
                    <div className="flex items-center gap-2 mt-1.5 text-[9px] text-slate-400 font-mono">
                      <span>{eng.tz}</span>
                      <span>•</span>
                      <span className={eng.alerts > 0 ? 'text-rose-400 font-bold' : 'text-slate-500'}>{eng.alerts} Active Alerts</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SLA Policies Card */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-sky-400">gavel</span> Escalation SLA Thresholds
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-lg space-y-1">
                <span className="text-[10px] text-rose-400 font-bold block">P0 Incidents</span>
                <p className="text-base font-extrabold text-white">10 Mins</p>
                <span className="text-[9px] text-slate-550 block">Target resolution: 2h</span>
              </div>
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-lg space-y-1">
                <span className="text-[10px] text-sky-400 font-bold block">P1 Incidents</span>
                <p className="text-base font-extrabold text-white">20 Mins</p>
                <span className="text-[9px] text-slate-550 block">Target resolution: 6h</span>
              </div>
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-lg space-y-1">
                <span className="text-[10px] text-amber-400 font-bold block">P2 Incidents</span>
                <p className="text-base font-extrabold text-white">45 Mins</p>
                <span className="text-[9px] text-slate-550 block">Target resolution: 24h</span>
              </div>
            </div>
          </div>
        </div>

        {/* Incident Command Center */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-sky-400">notifications_active</span> Incident Command Center
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Active microservice components ownership status:
            </p>

            <div className="space-y-3">
              {serviceKeys.map((key) => {
                const s = services[key];
                return (
                  <div key={key} className="p-3.5 bg-[#0b0f19] border border-slate-850 rounded-xl flex items-center justify-between text-xs hover:border-slate-800 transition-all">
                    <div className="flex items-center gap-3">
                      <span className={`material-symbols-outlined text-lg ${s.statusCode === 'healthy' ? 'text-emerald-400' : s.statusCode === 'failing' ? 'text-rose-400' : 'text-amber-450'}`}>{s.icon}</span>
                      <div className="min-w-0">
                        <h4 className="font-semibold text-slate-200 truncate">{s.name}</h4>
                        <span className="text-[9px] text-slate-500 font-mono block truncate">Lead: {s.incidentLead || 'Unassigned'}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setActiveDrawer(key);
                        setIsAssigningLead(true);
                      }}
                      className="px-2.5 py-1 text-[10px] font-bold text-sky-400 hover:text-sky-300 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/20 rounded transition-all cursor-pointer shrink-0"
                    >
                      Assign
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-850 pt-4 mt-4 text-[10px] text-slate-555 font-mono flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-450 animate-pulse"></span> Telemetry Sync Daemon active
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  // Navigation State
  const [activeDrawer, setActiveDrawer] = useState<ServiceId | null>(null);
  const [isDrawerLoading, setIsDrawerLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'docs' | 'team'>('dashboard');
  const [activeDocsSection, setActiveDocsSection] = useState<string>('welcome');

  // Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Sorting State for Backlog table inside drawer
  const [backlogSortField, setBacklogSortField] = useState<'task' | 'priority' | 'status'>('priority');
  const [backlogSortAsc, setBacklogSortAsc] = useState(true);

  // App Theme or Interactive states
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchTermDrawer, setSearchTermDrawer] = useState('');
  
  // Interactive Project states
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectCategory, setNewProjectCategory] = useState('cloud');
  const [projectsList, setProjectsList] = useState<string[]>([]);
  
  // Modal for Incident Lead Assignment
  const [isAssigningLead, setIsAssigningLead] = useState(false);
  const [selectedLead, setSelectedLead] = useState('');

  // Main status metrics which can sync/be refreshed
  const [metrics, setMetrics] = useState({
    riskIndex: 12.4,
    riskLevel: 'LOW',
    deploymentVelocity: 8.2,
    openSecurityDebt: 42,
    isRefreshed: false
  });

  // Services Data state to allow interactivity
  const [services, setServices] = useState<Record<ServiceId, ServiceData>>({
    'cloud-infra': {
      id: 'cloud-infra',
      name: 'Cloud Infrastructure',
      icon: 'cloud',
      status: 'Healthy',
      statusCode: 'healthy',
      coverage: 85,
      alertCount: 2,
      alertType: 'warning',
      alertLabel: 'High Sev',
      incidentLead: null,
      logs: [
        { timestamp: '10:05:12', type: 'INFO', message: "Kubernetes cluster autoscaler scaled up node-pool-1" },
        { timestamp: '10:12:45', type: 'SUCCESS', message: "SSL certificates renewed for core-api.internal" },
        { timestamp: '10:15:00', type: 'INFO', message: "Terraform apply complete - 0 errors" }
      ],
      backlog: [
        { id: 1, task: 'Multi-region Failover Test', priority: 'P1', status: 'Scheduled' },
        { id: 2, task: 'Instance Type Right-sizing', priority: 'P2', status: 'In Progress' },
        { id: 3, task: 'VPC Peering Cleanup', priority: 'P3', status: 'Backlog' }
      ]
    },
    'user-auth': {
      id: 'user-auth',
      name: 'User Auth Service',
      icon: 'admin_panel_settings',
      status: 'Failing',
      statusCode: 'failing',
      coverage: 92,
      alertCount: 14,
      alertType: 'bug_report',
      alertLabel: 'vulnerabilities',
      incidentLead: 'Arjun M.',
      logs: [
        { timestamp: '14:22:01', type: 'CRITICAL', message: "Database connection timeout (pool exhausted)" },
        { timestamp: '14:21:58', type: 'ERROR', message: "GET /api/v1/auth/validate - 500 Internal Server Error" },
        { timestamp: '14:21:45', type: 'INFO', message: "Retrying connection to 'auth-db-primary'..." },
        { timestamp: '14:21:30', type: 'WARN', message: "Latency spike detected in us-east-1 region" },
        { timestamp: '14:20:12', type: 'INFO', message: "System health check initiated" }
      ],
      backlog: [
        { id: 1, task: 'DB Pool Optimization', priority: 'P0', status: 'In Progress' },
        { id: 2, task: 'JWT Secret Rotation', priority: 'P1', status: 'Backlog' },
        { id: 3, task: 'Rate Limiter Refactor', priority: 'P1', status: 'Review' },
        { id: 4, task: 'Audit Log Migration', priority: 'P2', status: 'Backlog' },
        { id: 5, task: 'OAuth2 Provider Update', priority: 'P2', status: 'Blocked' }
      ]
    },
    'payment-gateway': {
      id: 'payment-gateway',
      name: 'Payment Gateway',
      icon: 'payments',
      status: 'Building',
      statusCode: 'building',
      coverage: 78,
      alertCount: 5,
      alertType: 'update',
      alertLabel: 'Med Sev',
      incidentLead: null,
      logs: [
        { timestamp: '09:45:22', type: 'WARN', message: "Latency spike in Stripe API bridge" },
        { timestamp: '10:02:11', type: 'INFO', message: "Initializing blue-green deployment for v3.1.2" },
        { timestamp: '10:10:05', type: 'INFO', message: "Traffic shifted 10% to new canary" }
      ],
      backlog: [
        { id: 1, task: 'PCI-DSS Compliance Audit', priority: 'P0', status: 'In Progress' },
        { id: 2, task: 'Apple Pay Integration', priority: 'P1', status: 'Building' },
        { id: 3, task: 'Transaction Retry Logic', priority: 'P2', status: 'Review' }
      ]
    },
    'data-warehouse': {
      id: 'data-warehouse',
      name: 'Data Warehouse',
      icon: 'database',
      status: 'Healthy',
      statusCode: 'healthy',
      coverage: 65,
      alertCount: 0,
      alertType: 'check_circle',
      alertLabel: 'vulnerabilities',
      incidentLead: null,
      logs: [
        { timestamp: '08:00:01', type: 'INFO', message: "Daily ETL pipeline started" },
        { timestamp: '08:45:30', type: 'SUCCESS', message: "1.2TB processed without data loss" },
        { timestamp: '09:15:10', type: 'INFO', message: "Query optimizer cache refreshed" }
      ],
      backlog: [
        { id: 1, task: 'Schema Migration v4.2', priority: 'P1', status: 'Scheduled' },
        { id: 2, task: 'User Attribution Refresh', priority: 'P2', status: 'Backlog' },
        { id: 3, task: 'Cost Allocation Tags', priority: 'P3', status: 'In Progress' }
      ]
    }
  });

  // Toggle Dark Mode
  useEffect(() => {
    const root = document.getElementById('root-wrapper');
    if (root) {
      if (isDarkMode) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [isDarkMode]);

  // Handle simulated slow-fetch loading indicator for drawers
  useEffect(() => {
    if (activeDrawer) {
      setIsDrawerLoading(true);
      const timer = setTimeout(() => {
        setIsDrawerLoading(false);
      }, 750); // Snappy but clearly visible 750ms load time
      return () => clearTimeout(timer);
    }
  }, [activeDrawer]);

  // Search filter core logic (for Services listing)
  const filteredServices = useMemo(() => {
    return (Object.values(services) as ServiceData[]).filter(service =>
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.alertLabel.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [services, searchQuery]);

  // Simulate metrics sync
  const handleSyncData = () => {
    setMetrics(prev => ({
      ...prev,
      isRefreshed: true,
      riskIndex: parseFloat((10 + Math.random() * 5).toFixed(1)),
      deploymentVelocity: parseFloat((7 + Math.random() * 3).toFixed(1)),
      openSecurityDebt: prev.openSecurityDebt + (Math.random() > 0.5 ? 1 : -1)
    }));
    setTimeout(() => {
      setMetrics(prev => ({ ...prev, isRefreshed: false }));
    }, 1200);
  };

  // Add random log to the active service to show live prototype dynamism
  const appendSimulatedLog = (serviceId: ServiceId) => {
    const logMessages = [
      { type: 'INFO' as const, message: "Incremental heartbeat validation successful." },
      { type: 'SUCCESS' as const, message: "Resource telemetry packet pushed to main database." },
      { type: 'WARN' as const, message: "Garbage collection pass took longer than 240ms." },
      { type: 'INFO' as const, message: "Ingress healthcheck completed successfully." }
    ];
    const index = Math.floor(Math.random() * logMessages.length);
    const chosen = logMessages[index];
    const now = new Date();
    const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    setServices(prev => {
      const target = prev[serviceId];
      return {
        ...prev,
        [serviceId]: {
          ...target,
          logs: [...target.logs, { timestamp, type: chosen.type, message: chosen.message }]
        }
      };
    });
  };

  // Handler to assign / change high level incident lead dynamically
  const saveIncidentLead = () => {
    if (!selectedLead || !activeDrawer) return;
    setServices(prev => {
      const s = prev[activeDrawer];
      return {
        ...prev,
        [activeDrawer]: {
          ...s,
          incidentLead: selectedLead
        }
      };
    });
    setIsAssigningLead(false);
  };

  // Drawer core backlog list with sorting filter applied
  const drawerBacklog = useMemo(() => {
    if (!activeDrawer) return [];
    let items = [...services[activeDrawer].backlog];

    // Optional text filter within the drawer
    if (searchTermDrawer) {
      items = items.filter(t => t.task.toLowerCase().includes(searchTermDrawer.toLowerCase()));
    }

    // Sorting algorithm
    items.sort((a, b) => {
      let aVal = a[backlogSortField].toString();
      let bVal = b[backlogSortField].toString();
      if (backlogSortField === 'priority') {
        const priorityScore: Record<string, number> = { P0: 4, P1: 3, P2: 2, P3: 1 };
        const scoreA = priorityScore[a.priority] || 0;
        const scoreB = priorityScore[b.priority] || 0;
        return backlogSortAsc ? scoreB - scoreA : scoreA - scoreB;
      }
      return backlogSortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });

    return items;
  }, [activeDrawer, services, backlogSortField, backlogSortAsc, searchTermDrawer]);

  const toggleSort = (field: 'task' | 'priority' | 'status') => {
    if (backlogSortField === field) {
      setBacklogSortAsc(prev => !prev);
    } else {
      setBacklogSortField(field);
      setBacklogSortAsc(true);
    }
  };

  // Project Adding Handlers
  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    setProjectsList(prev => [...prev, newProjectName]);
    setNewProjectName('');
    setIsNewProjectModalOpen(false);
  };

  return (
    <div id="root-wrapper" className="flex h-screen w-screen overflow-hidden bg-[#020617] text-slate-200 font-sans transition-colors duration-200">
      
      {/* SideNavBar Layout */}
      <aside className="fixed left-0 top-0 h-full w-64 z-40 bg-[#030712] flex flex-col py-6 transition-all duration-200 ease-in-out border-r border-slate-800/85 hidden md:flex">
        {/* Brand Header */}
        <div className="px-6 mb-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-sky-500 text-white flex items-center justify-center shadow-lg shadow-sky-500/10">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
          </div>
          <div>
            <h1 className="font-title-lg text-base font-bold text-white tracking-tight">System Core</h1>
            <p className="font-label-sm text-[10px] uppercase text-slate-500 tracking-wider">V2.4.0-STABLE</p>
          </div>
        </div>

        {/* Action Button */}
        <div className="px-6 mb-6">
          <button 
            onClick={() => setIsNewProjectModalOpen(true)}
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-title-sm py-2.5 rounded-lg border border-sky-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-sky-600/15"
          >
            <span className="material-symbols-outlined text-[18px]">add</span> New Project
          </button>
        </div>

        {/* Primary Links */}
        <nav className="flex-1 flex flex-col gap-1 px-3">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${activeTab === 'dashboard' ? 'text-sky-450 font-bold bg-slate-900/50 border border-slate-800/60' : 'text-slate-400 hover:text-white hover:bg-slate-900/30'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'dashboard' ? 'text-sky-400' : 'text-slate-500'}`}>dashboard</span>
            <span className={`font-label-md text-sm ${activeTab === 'dashboard' ? 'text-sky-400' : 'font-medium'}`}>Dashboard</span>
          </button>
          <button 
            onClick={() => {
              setActiveTab('docs');
              setActiveDocsSection('getting-started');
            }}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${activeTab === 'docs' && activeDocsSection === 'getting-started' ? 'text-sky-450 font-bold bg-slate-900/50 border border-slate-800/60' : 'text-slate-400 hover:text-white hover:bg-slate-900/30'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'docs' && activeDocsSection === 'getting-started' ? 'text-sky-400' : 'text-slate-500'}`}>play_circle</span>
            <span className={`font-label-md text-sm ${activeTab === 'docs' && activeDocsSection === 'getting-started' ? 'text-sky-400' : 'font-medium'}`}>Get Started</span>
          </button>
          <button 
            onClick={() => {
              setActiveTab('docs');
              setActiveDocsSection('architecture');
            }}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${activeTab === 'docs' && activeDocsSection === 'architecture' ? 'text-sky-455 font-bold bg-slate-900/50 border border-slate-800/60' : 'text-slate-400 hover:text-white hover:bg-slate-900/30'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'docs' && activeDocsSection === 'architecture' ? 'text-sky-400' : 'text-slate-500'}`}>hub</span>
            <span className={`font-label-md text-sm ${activeTab === 'docs' && activeDocsSection === 'architecture' ? 'text-sky-400' : 'font-medium'}`}>Architecture</span>
          </button>
          <button 
            onClick={() => {
              setActiveTab('docs');
              setActiveDocsSection('cicd');
            }}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${activeTab === 'docs' && activeDocsSection === 'cicd' ? 'text-sky-455 font-bold bg-slate-900/50 border border-slate-800/60' : 'text-slate-400 hover:text-white hover:bg-slate-900/30'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'docs' && activeDocsSection === 'cicd' ? 'text-sky-400' : 'text-slate-500'}`}>rocket_launch</span>
            <span className={`font-label-md text-sm ${activeTab === 'docs' && activeDocsSection === 'cicd' ? 'text-sky-400' : 'font-medium'}`}>Deployment</span>
          </button>
          <button 
            onClick={() => setActiveTab('team')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${activeTab === 'team' ? 'text-sky-450 font-bold bg-slate-900/50 border border-slate-800/60' : 'text-slate-400 hover:text-white hover:bg-slate-900/30'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'team' ? 'text-sky-400' : 'text-slate-500'}`}>group</span>
            <span className={`font-label-md text-sm ${activeTab === 'team' ? 'text-sky-400' : 'font-medium'}`}>Team</span>
          </button>
        </nav>

        {/* Workspace Extra projects view */}
        {projectsList.length > 0 && (
          <div className="px-6 py-4 mt-2 border-t border-slate-800/80">
            <h5 className="font-label-sm text-[10px] text-slate-500 uppercase tracking-widest mb-2 font-bold">Custom Projects</h5>
            <div className="max-h-24 overflow-y-auto space-y-1.5 pr-1">
              {projectsList.map((p, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs py-1 text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span className="truncate font-mono">{p}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom utility links */}
        <div className="mt-auto px-3 flex flex-col gap-1 pt-4 border-t border-slate-800/80">
          <button 
            onClick={() => {
              setActiveTab('docs');
              setActiveDocsSection('welcome');
            }}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left transition-colors cursor-pointer ${activeTab === 'docs' && activeDocsSection === 'welcome' ? 'text-sky-450 bg-slate-900/50' : 'text-slate-400 hover:text-white hover:bg-slate-900/30'}`}
          >
            <span className="material-symbols-outlined text-[20px] text-slate-500">help_outline</span>
            <span className="font-label-md text-sm">Help & Docs</span>
          </button>
          <button 
            onClick={() => {
              setActiveTab('dashboard');
              setActiveDrawer('user-auth');
            }}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left text-slate-400 hover:text-white hover:bg-slate-900/30 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px] text-slate-500">terminal</span>
            <span className="font-label-md text-sm">Logs Console</span>
          </button>
        </div>
      </aside>

      {/* Main Panel Content Area */}
      <main className="flex-1 ml-0 md:ml-64 flex flex-col h-full bg-[#020617] overflow-hidden">
        
        {/* Top Header Navbar */}
        <header className="flex justify-between items-center w-full px-6 h-16 bg-[#030712] border-b border-slate-800/90 shadow-lg z-30 sticky top-0 transition-colors">
          <div className="flex items-center gap-4 w-1/3">
            {/* Search Input Bar (Will dynamically filter card list) */}
            <div className="relative w-full max-w-md hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search resources..."
                className="w-full bg-slate-900 pl-10 pr-4 py-1.5 rounded-lg border border-slate-800 focus:border-sky-500/60 focus:bg-slate-950 text-xs transition duration-150 text-slate-200 placeholder-slate-500 outline-none focus:ring-1 focus:ring-sky-500/20"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
            </div>
          </div>

          {/* Fallback responsive name (only displayed on narrow viewports) */}
          <div className="font-headline-md text-base md:text-xl font-bold text-white md:hidden">
            System Core
          </div>

          {/* Right Header Controls icons */}
          <div className="flex items-center gap-3">
            {/* Sync Indicators trigger */}
            <button 
              onClick={handleSyncData}
              title="Sync Portfolio metrics"
              className={`p-2 text-slate-400 hover:bg-slate-800 rounded-lg transition ${metrics.isRefreshed ? 'animate-spin text-sky-400' : ''}`}
            >
              <span className="material-symbols-outlined">sync</span>
            </button>

            {/* Dark Mode Theme toggle */}
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              title="Toggle Dark/Light Mode"
              className="p-2 text-slate-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined">
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* Notifications icon */}
            <button className="p-2 text-slate-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 border-2 border-[#030712] rounded-full"></span>
            </button>

            {/* Settings trigger */}
            <button className="p-2 text-slate-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
              <span className="material-symbols-outlined">settings</span>
            </button>

            {/* Divider */}
            <div className="h-6 w-px bg-slate-800 mx-1"></div>

            {/* Profile headshot trigger */}
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-slate-800 cursor-pointer">
              <img 
                alt="Representative Avatar" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNggNHdU0KzAl3-evnE8BG0Tfjjvbb1eSl1v07Cw5T-23GIah__WuEEL9BSR1r-UKljnQPrQiBUGrxGwP2M3mgNAJ9pGrpvBIgGbuwiORj7WDcoJrITLikUmRJ6nbNocCHMnvFUnieFbgOn3pubIf2b8KxN8hPneaMgmdE0PGVvx1X6W6ne9yrZEzqB9fdM9cYD-IyjwRBnYwmsUEwBskLbAOL2X3Z8-zY6hIGgGqIDVrP70x8oayyCPEQOC-pT39jFykKr6SUHvY"
              />
            </div>
          </div>
        </header>

        {/* Scrollable Dashboard view body container */}
        {activeTab === 'dashboard' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8">
          
          {/* Dashboard Header section */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline-md text-3xl font-bold text-white tracking-tight">Engineering Portfolio Dashboard</h2>
              <p className="font-body-md text-sm text-slate-400 mt-1">Technical Architecture & Project Health Status</p>
            </div>
            
            <div className="flex items-center gap-4 text-xs font-mono font-bold">
              <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded">
                <span className="text-slate-500 uppercase">System Load:</span> <span className="text-green-400">14%</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded">
                <span className="text-slate-500 uppercase">Global Latency:</span> <span className="text-sky-400">42ms</span>
              </div>
            </div>
          </div>

          {/* KPI status metric Cards layout row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* KPI Card 1: Risk Index */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 bg-gradient-to-br from-slate-900/50 to-slate-900 hover:border-slate-700/80 transition duration-150 shadow-lg shadow-black/10">
              <div className="flex justify-between items-start mb-2">
                <span className="font-title-sm text-xs text-slate-400 uppercase tracking-wider font-bold">Total Risk Index</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/10 text-green-400 border border-green-500/20 uppercase">
                  {metrics.riskLevel}
                </span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="font-display-lg text-4xl font-extrabold text-white font-mono">{metrics.riskIndex}</span>
              </div>
              
              <div className="mt-4 h-8 flex items-end gap-1.5 opacity-80" title="Daily risk trend">
                <div className="w-full bg-green-500/30 rounded-t-[1.5px]" style={{ height: '30%' }}></div>
                <div className="w-full bg-green-500/50 rounded-t-[1.5px]" style={{ height: '45%' }}></div>
                <div className="w-full bg-green-500/30 rounded-t-[1.5px]" style={{ height: '25%' }}></div>
                <div className="w-full bg-green-500/20 rounded-t-[1.5px]" style={{ height: '15%' }}></div>
                <div className="w-full bg-green-500/30 rounded-t-[1.5px]" style={{ height: '20%' }}></div>
                <div className="w-full bg-green-450/80 rounded-t-[1.5px]" style={{ height: '10%' }}></div>
                <div className="w-full bg-green-450 rounded-t-[1.5px]" style={{ height: '12%' }}></div>
              </div>
            </div>

            {/* KPI Card 2: Deployment Velocity */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 bg-gradient-to-br from-slate-900/50 to-slate-900 hover:border-slate-700/80 transition duration-150 shadow-lg shadow-black/10">
              <div className="flex justify-between items-start mb-2">
                <span className="font-title-sm text-xs text-slate-400 uppercase tracking-wider font-bold">Deployment Velocity</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-500/10 text-sky-450 border border-sky-500/20 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[10px] font-bold leading-none">trending_up</span> UP
                </span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="font-display-lg text-4xl font-extrabold text-white font-mono">{metrics.deploymentVelocity}</span>
                <span className="font-label-md text-xs text-slate-550 font-bold">/day</span>
              </div>
              
              <div className="mt-4 h-8 flex items-end gap-1.5 opacity-80" title="Rolling deployment metrics">
                <div className="w-full bg-sky-500/30 rounded-t-[1.5px]" style={{ height: '40%' }}></div>
                <div className="w-full bg-sky-500/40 rounded-t-[1.5px]" style={{ height: '50%' }}></div>
                <div className="w-full bg-sky-500/20 rounded-t-[1.5px]" style={{ height: '30%' }}></div>
                <div className="w-full bg-sky-500/50 rounded-t-[1.5px]" style={{ height: '60%' }}></div>
                <div className="w-full bg-sky-500/65 rounded-t-[1.5px]" style={{ height: '70%' }}></div>
                <div className="w-full bg-sky-400/85 rounded-t-[1.5px]" style={{ height: '85%' }}></div>
                <div className="w-full bg-sky-400 rounded-t-[1.5px]" style={{ height: '90%' }}></div>
              </div>
            </div>

            {/* KPI Card 3: Open Security Debt */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 bg-gradient-to-br from-slate-900/50 to-slate-900 hover:border-slate-700/80 transition duration-150 shadow-lg shadow-black/10">
              <div className="flex justify-between items-start mb-2">
                <span className="font-title-sm text-xs text-slate-400 uppercase tracking-wider font-bold">Open Security Debt</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-455 border border-rose-500/25">
                  CRITICAL
                </span>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="font-display-lg text-4xl font-extrabold text-rose-400 font-mono">{metrics.openSecurityDebt}</span>
                <span className="font-label-md text-xs text-rose-400/80 font-bold">issues</span>
              </div>
              
              <div className="mt-4 h-8 flex items-end gap-1.5 opacity-80" title="Security backlog accumulation">
                <div className="w-full bg-rose-500/30 rounded-t-[1.5px]" style={{ height: '80%' }}></div>
                <div className="w-full bg-rose-500/40 rounded-t-[1.5px]" style={{ height: '85%' }}></div>
                <div className="w-full bg-rose-500/50 rounded-t-[1.5px]" style={{ height: '90%' }}></div>
                <div className="w-full bg-rose-500/40 rounded-t-[1.5px]" style={{ height: '88%' }}></div>
                <div className="w-full bg-rose-500/60 rounded-t-[1.5px]" style={{ height: '92%' }}></div>
                <div className="w-full bg-rose-400/80 rounded-t-[1.5px]" style={{ height: '95%' }}></div>
                <div className="w-full bg-rose-400 rounded-t-[1.5px]" style={{ height: '100%' }}></div>
              </div>
            </div>

          </div>

          {/* Core Services Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-title-lg text-lg font-bold text-white tracking-tight">Core Services</h3>
              {searchQuery && (
                <div className="text-xs text-slate-400 font-mono">
                  Showing <strong className="text-sky-400 font-bold">{filteredServices.length}</strong> of {Object.keys(services).length} items
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Service Card 1: Cloud Infrastructure Tile */}
              {services['cloud-infra'] && filteredServices.some(s => s.id === 'cloud-infra') && (
                <div 
                  onClick={() => setActiveDrawer('cloud-infra')}
                  className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-6 bg-gradient-to-br from-slate-900/40 to-slate-950/80 hover:border-sky-500/40 transition-all cursor-pointer group shadow-md"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-slate-400 text-2xl group-hover:text-sky-455 transition-colors">cloud</span>
                      <h4 className="font-title-sm text-slate-200 font-bold group-hover:text-sky-400 transition-colors">Cloud Infrastructure</h4>
                    </div>
                    
                    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                      <span className="font-label-sm text-[10px] text-green-400 font-bold uppercase tracking-wider">Healthy</span>
                    </div>
                  </div>

                  <div className="mb-4 space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>Code Coverage</span>
                      <span className="font-bold text-slate-200">85%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-green-400" style={{ width: '85%' }}></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-800/80">
                    <div className="flex items-center gap-1.5 text-rose-400">
                      <span className="material-symbols-outlined text-[16px] leading-none text-rose-500">warning</span>
                      <span className="font-label-md text-xs font-bold font-mono">2 High Sev</span>
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      {services['cloud-infra'].incidentLead && (
                        <span className="px-1.5 py-0.5 bg-slate-950 text-[10px] text-slate-400 rounded font-mono border border-slate-800/60">
                          Lead: {services['cloud-infra'].incidentLead}
                        </span>
                      )}
                      <span className="font-label-sm text-slate-500 group-hover:text-sky-400 transition-all font-bold">Details →</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Service Card 2: User Auth Service Tile */}
              {services['user-auth'] && filteredServices.some(s => s.id === 'user-auth') && (
                <div 
                  onClick={() => setActiveDrawer('user-auth')}
                  className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-6 bg-gradient-to-br from-slate-900/40 to-slate-950/80 hover:border-rose-500/40 transition-all cursor-pointer group shadow-md"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-rose-455 text-2xl">admin_panel_settings</span>
                      <h4 className="font-title-sm text-slate-200 font-bold group-hover:text-rose-400 transition-colors">User Auth Service</h4>
                    </div>
                    
                    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-rose-500/10 border border-rose-500/20 rounded">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
                      <span className="font-label-sm text-[10px] text-rose-400 font-bold uppercase tracking-wider">Failing</span>
                    </div>
                  </div>

                  <div className="mb-4 space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>Code Coverage</span>
                      <span className="font-bold text-slate-200">92%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-green-400" style={{ width: '92%' }}></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-800/80">
                    <div className="flex items-center gap-1.5 text-rose-400">
                      <span className="material-symbols-outlined text-[16px] leading-none">bug_report</span>
                      <span className="font-label-md text-xs font-bold font-mono">14 CVEs</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      {services['user-auth'].incidentLead && (
                        <span className="px-1.5 py-0.5 bg-rose-950/40 text-[10px] text-rose-400 rounded border border-rose-900/40 font-semibold font-mono">
                          Lead: {services['user-auth'].incidentLead}
                        </span>
                      )}
                      <span className="font-label-sm text-slate-500 group-hover:text-rose-400 transition-all font-bold font-sans">Details →</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Service Card 3: Payment Gateway Tile */}
              {services['payment-gateway'] && filteredServices.some(s => s.id === 'payment-gateway') && (
                <div 
                  onClick={() => setActiveDrawer('payment-gateway')}
                  className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-6 bg-gradient-to-br from-slate-900/40 to-slate-950/80 hover:border-amber-500/40 transition-all cursor-pointer group shadow-md"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-amber-500 text-2xl">payments</span>
                      <h4 className="font-title-sm text-slate-200 font-bold group-hover:text-amber-400 transition-colors">Payment Gateway</h4>
                    </div>
                    
                    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-450 animate-pulse"></div>
                      <span className="font-label-sm text-[10px] text-amber-400 font-bold uppercase tracking-wider">Building</span>
                    </div>
                  </div>

                  <div className="mb-4 space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>Code Coverage</span>
                      <span className="font-bold text-slate-200">78%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400" style={{ width: '78%' }}></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-800/80">
                    <div className="flex items-center gap-1.5 text-amber-400 font-mono">
                      <span className="material-symbols-outlined text-[16px] leading-none">update</span>
                      <span className="font-label-md text-xs font-bold">5 Med Sev</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      {services['payment-gateway'].incidentLead && (
                        <span className="px-1.5 py-0.5 bg-slate-950 text-[10px] text-slate-400 rounded font-mono border border-slate-800/60">
                          Lead: {services['payment-gateway'].incidentLead}
                        </span>
                      )}
                      <span className="font-label-sm text-slate-500 group-hover:text-amber-400 transition-all font-bold">Details →</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Service Card 4: Data Warehouse Tile */}
              {services['data-warehouse'] && filteredServices.some(s => s.id === 'data-warehouse') && (
                <div 
                  onClick={() => setActiveDrawer('data-warehouse')}
                  className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-6 bg-gradient-to-br from-slate-900/40 to-slate-950/80 hover:border-emerald-500/40 transition-all cursor-pointer group shadow-md"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-emerald-450 text-2xl">database</span>
                      <h4 className="font-title-sm text-slate-200 font-bold group-hover:text-emerald-400 transition-colors">Data Warehouse</h4>
                    </div>
                    
                    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
                      <span className="font-label-sm text-[10px] text-green-400 font-bold uppercase tracking-wider">Healthy</span>
                    </div>
                  </div>

                  <div className="mb-4 space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>Code Coverage</span>
                      <span className="font-bold text-slate-200">65%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400" style={{ width: '65%' }}></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-800/80">
                    <div className="flex items-center gap-1.5 text-slate-400 font-mono">
                      <span className="material-symbols-outlined text-[16px] leading-none text-emerald-400">check_circle</span>
                      <span className="font-label-md text-xs font-bold text-emerald-400">0 vulnerabilities</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                      {services['data-warehouse'].incidentLead && (
                        <span className="px-1.5 py-0.5 bg-slate-950 text-[10px] text-slate-400 rounded border border-slate-800/60">
                          Lead: {services['data-warehouse'].incidentLead}
                        </span>
                      )}
                      <span className="font-label-sm text-slate-500 group-hover:text-emerald-400 transition-all font-bold font-sans">Details →</span>
                    </div>
                  </div>
                </div>
              )}

            </div>
            
            {filteredServices.length === 0 && (
              <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-xl mt-4">
                <span className="material-symbols-outlined text-4xl text-slate-500 mb-2">search_off</span>
                <p className="text-sm text-slate-400">No core services match the search query "{searchQuery}".</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-3 text-xs bg-sky-600 hover:bg-sky-500 text-white font-title-sm px-4 py-2.5 rounded-lg transition"
                >
                  Clear search filters
                </button>
              </div>
            )}
          </div>

        </div>
      )}
      {activeTab === 'docs' && (
        <DocsView activeSection={activeDocsSection} setActiveSection={setActiveDocsSection} />
      )}
      {activeTab === 'team' && (
        <TeamView services={services} setServices={setServices} setIsAssigningLead={setIsAssigningLead} activeDrawer={activeDrawer} setActiveDrawer={setActiveDrawer} />
      )}
      </main>

      {/* ========================================================= */}
      {/* DRAWERS SECTION (WITH CORRESPONDING triggers AND backdrops) */}
      {/* ========================================================= */}

      {/* 1. PRODUCT DETAIL DRAWER: User Auth Service */}
      {activeDrawer === 'user-auth' && (
        <>
          {/* Backdrop (User Auth Service backdrop SPECIFIC class trigger: contains backdrop-blur or contains bg-black/40) */}
          <div 
            onClick={() => setActiveDrawer(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 transition-opacity duration-300"
          ></div>

          {/* Drawer container (Width 30-35% of page width exactly on desktops, fully responsive) */}
          <aside className="fixed right-0 top-0 h-full w-full md:w-[35%] bg-[#0b0f19] shadow-2xl border-l border-slate-800/90 z-60 flex flex-col overflow-hidden transition-transform duration-300 transform translate-x-0">
            
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-[#0e1321]">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-rose-400 text-2xl">admin_panel_settings</span>
                <h2 className="font-headline-md text-base font-bold text-white">User Auth Service</h2>
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-rose-500/10 text-rose-455 border border-rose-500/20 rounded">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
                  <span className="font-label-sm text-[9px] uppercase font-bold tracking-wider text-rose-400">Failing</span>
                </div>
              </div>
              
              {/* Close Button containing raw text close trigger: span must contain literal text close. Button must be parent. */}
              <button 
                onClick={() => setActiveDrawer(null)}
                className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="close"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Scrollable Drawer Body content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {isDrawerLoading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4 text-center">
                  <div className="w-9 h-9 rounded-full border-2 border-slate-700 border-t-rose-500 animate-spin"></div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Syncing Identity Safe</h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-1">Establishing secure enclave handshake...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* PRODUCT DETAILS REGION */}
                  <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4.5 space-y-4">
                    <div>
                      <h4 className="text-[9px] font-bold text-rose-450 uppercase tracking-widest font-label-sm">Project Reference Name</h4>
                      <h3 className="text-base font-bold text-white mt-1">User Auth Service (Gatekeeper-v2)</h3>
                    </div>

                    <div>
                      <h4 className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Description</h4>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        An enterprise-grade authorization microservice that orchestrates cryptographically signed JWT tokens, enforces strict salt-based Bcrypt hash policies, handles multi-factor challenges, and propagates user scopes dynamically across distributed system nodes.
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm mb-2">Technologies Used</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {['NodeJS', 'Express.js', 'Redis Cache', 'PostgreSQL', 'Jose JWT', 'Bcrypt'].map((tech) => (
                          <span key={tech} className="px-2 py-0.5 bg-slate-950 border border-slate-800 text-[10px] rounded font-mono text-slate-300">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-1">
                      <a 
                        href="https://demo.identity.internal-core.net" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 px-3.5 py-2 rounded-lg transition-all"
                      >
                        <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                        <span>Launch Sandbox Demo URL</span>
                      </a>
                    </div>
                  </div>

                  {/* Lead engineer assignment indicator info */}
                  <div className="p-4 bg-slate-900 border border-slate-800/80 rounded-lg flex items-center justify-between">
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Active Incident Lead</h4>
                      <p className="font-semibold text-sm mt-0.5 text-slate-200">
                        {services['user-auth'].incidentLead || 'Unassigned'}
                      </p>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedLead(services['user-auth'].incidentLead || '');
                        setIsAssigningLead(true);
                      }}
                      className="text-xs text-sky-400 hover:text-sky-350 hover:underline font-bold"
                    >
                      Change Lead
                    </button>
                  </div>

                  {/* SECTION: Executive Engineering Log */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-title-sm text-[10px] text-slate-400 uppercase tracking-widest font-bold">Executive Engineering Log</h3>
                      <button 
                        onClick={() => appendSimulatedLog('user-auth')}
                        className="flex items-center gap-1 text-[10px] text-sky-400 bg-slate-900 border border-slate-800 px-2 py-1 rounded-md hover:bg-slate-850 hover:text-white transition-all"
                      >
                        <span className="material-symbols-outlined text-[12px]">add</span> Inject Event
                      </button>
                    </div>
                    
                    {/* Monospaced Shell logs view */}
                    <div className="bg-[#030712] border border-slate-800 p-4 rounded-lg font-mono text-[11px] leading-relaxed space-y-1 max-h-48 overflow-y-auto shadow-inner text-slate-300">
                      {services['user-auth'].logs.map((log, index) => (
                        <p key={index} className={log.type === 'CRITICAL' || log.type === 'ERROR' ? 'text-rose-400' : log.type === 'WARN' ? 'text-amber-400' : 'text-slate-400'}>
                          <span className="text-slate-650 font-label-sm text-[10px] mr-1">[{log.timestamp}]</span>
                          <strong className="mr-1">{log.type}:</strong> {log.message}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* SECTION: Backlog Matrix */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-title-sm text-[10px] text-slate-400 uppercase tracking-widest font-bold">Backlog Matrix</h3>
                      {/* Inline backlog quick search filter */}
                      <input 
                        type="text" 
                        placeholder="Filter task..." 
                        value={searchTermDrawer}
                        onChange={(e) => setSearchTermDrawer(e.target.value)}
                        className="w-32 bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 px-2.5 py-1 rounded text-[10px] outline-none filter-input focus:border-sky-500/40"
                      />
                    </div>
                    
                    <div className="border border-slate-800 rounded-lg overflow-hidden bg-[#030712]">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-[#0e1321] border-b border-slate-800">
                          <tr>
                            <th 
                              onClick={() => toggleSort('task')} 
                              className="px-4 py-2 font-label-md text-[10px] text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-slate-800 hover:text-white font-bold"
                            >
                              Task {backlogSortField === 'task' ? (backlogSortAsc ? '▲' : '▼') : ''}
                            </th>
                            <th 
                              onClick={() => toggleSort('priority')} 
                              className="px-4 py-2 font-label-md text-[10px] text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-slate-800 hover:text-white font-bold w-20"
                            >
                              Priority {backlogSortField === 'priority' ? (backlogSortAsc ? '▲' : '▼') : ''}
                            </th>
                            <th 
                              onClick={() => toggleSort('status')} 
                              className="px-4 py-2 font-label-md text-[10px] text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-slate-800 hover:text-white font-bold w-24"
                            >
                              Status {backlogSortField === 'status' ? (backlogSortAsc ? '▲' : '▼') : ''}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 bg-[#030712]">
                          {drawerBacklog.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-900/60 transition-colors">
                              <td className="px-4 py-3 font-body-sm text-xs font-semibold text-slate-200">{item.task}</td>
                              <td className="px-4 py-3">
                                <span className={item.priority === 'P0' ? 'text-rose-400 font-bold' : item.priority === 'P1' ? 'text-sky-400 font-bold' : 'text-slate-400'}>
                                  {item.priority}
                                </span>
                              </td>
                              <td className="px-4 py-3 font-label-sm text-[10px] text-slate-400 font-mono">{item.status}</td>
                            </tr>
                          ))}
                          {drawerBacklog.length === 0 && (
                            <tr>
                              <td colSpan={3} className="text-center py-4 text-xs text-slate-500">No tasks match filter.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

            </div>

            {/* Footer containing primary event trigger buttons */}
            <div className="p-6 border-t border-slate-800 bg-[#090d16] font-semibold text-xs">
              <button 
                onClick={() => {
                  setSelectedLead(services['user-auth'].incidentLead || '');
                  setIsAssigningLead(true);
                }}
                className="w-full bg-sky-600 hover:bg-sky-500 text-white py-3 rounded-lg font-title-sm transition-all duration-150 shadow-lg shadow-sky-600/10 cursor-pointer"
              >
                Assign Incident Lead
              </button>
            </div>

          </aside>
        </>
      )}

      {/* 2. INFRASTRUCTURE DETAIL DRAWER: Cloud Infrastructure */}
      {activeDrawer === 'cloud-infra' && (
        <>
          {/* Backdrop (SPECIFIC trigger xpath: contains bg-on-background/40) */}
          <div 
            onClick={() => setActiveDrawer(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm bg-on-background/40 z-50 transition-opacity duration-300"
          ></div>

          {/* Drawer contain sheet layout */}
          <aside className="fixed right-0 top-0 h-full w-full md:w-[35%] bg-[#0b0f19] z-[60] shadow-2xl flex flex-col border-l border-slate-800/95 transition-transform duration-300 transform translate-x-0 text-slate-200">
            
            {/* Header */}
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-[#0e1321]">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-sky-400 text-xl">cloud</span>
                <h2 className="font-title-lg text-base font-bold text-white">Cloud Infrastructure</h2>
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-500/10 rounded border border-green-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-450 animate-pulse"></div>
                  <span className="font-label-sm text-[9px] text-green-400 font-bold uppercase tracking-wider">Healthy</span>
                </div>
              </div>
              
              {/* Close Button Containing Raw text close icon trigger: button parent with span inner 'close' */}
              <button 
                onClick={() => setActiveDrawer(null)}
                className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                title="close"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {isDrawerLoading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4 text-center">
                  <div className="w-9 h-9 rounded-full border-2 border-slate-700 border-t-sky-500 animate-spin"></div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Syncing Infrastructure Nodes</h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-1">Downloading regional configuration maps...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* SERVICE METRICS: SERVICES USED, COSTS & UPTIME */}
                  <div className="grid grid-cols-1 gap-4 bg-slate-900/40 border border-slate-800/80 rounded-xl p-4.5">
                    <div>
                      <h4 className="text-[9px] font-bold text-sky-450 uppercase tracking-widest font-label-sm">Infrastructure Health Metrics</h4>
                      <h3 className="text-base font-bold text-white mt-1">Multi-Region Cloud Topology</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-1">
                      <div>
                        <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Total Monthly Cost</span>
                        <p className="text-lg font-extrabold text-emerald-400 mt-1 font-mono">$1,420.50<span className="text-[10px] text-slate-450 font-normal ml-1">/mo</span></p>
                      </div>
                      <div>
                        <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Overall SLA Uptime</span>
                        <p className="text-lg font-extrabold text-sky-400 mt-1 font-mono">99.982%<span className="text-[10px] text-green-455 font-normal ml-1"> (30d)</span></p>
                      </div>
                    </div>

                    <div className="border-t border-slate-800/80 pt-3">
                      <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm mb-2">Core Services Utilized</span>
                      <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                        <div className="flex items-center gap-1.5 p-2 bg-slate-950 border border-slate-850 rounded">
                          <span className="shrink-0 w-2 h-2 rounded bg-sky-500"></span>
                          <span className="truncate font-mono text-[10px]">GKE (K8s: 3 Nodes)</span>
                        </div>
                        <div className="flex items-center gap-1.5 p-2 bg-slate-950 border border-slate-850 rounded">
                          <span className="shrink-0 w-2 h-2 rounded bg-indigo-500"></span>
                          <span className="truncate font-mono text-[10px]">Cloud SQL (Postgres)</span>
                        </div>
                        <div className="flex items-center gap-1.5 p-2 bg-slate-950 border border-slate-850 rounded">
                          <span className="shrink-0 w-2 h-2 rounded bg-amber-500"></span>
                          <span className="truncate font-mono text-[10px]">Cloud Armor WAF</span>
                        </div>
                        <div className="flex items-center gap-1.5 p-2 bg-slate-950 border border-slate-850 rounded">
                          <span className="shrink-0 w-2 h-2 rounded bg-emerald-500"></span>
                          <span className="truncate font-mono text-[10px]">Google Cloud Storage</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-800/80 pt-3 flex justify-between items-center text-[10px]">
                      <span className="text-slate-500 font-mono">Active Clusters: 3 zones</span>
                      <span className="text-emerald-400 font-semibold bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">us-east1, Europe-west3</span>
                    </div>
                  </div>

                  {/* Lead assignment indicator */}
                  <div className="p-4 bg-slate-900 border border-slate-800/80 rounded-lg flex items-center justify-between">
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Active Incident Lead</h4>
                      <p className="font-semibold text-sm mt-0.5 text-slate-200">
                        {services['cloud-infra'].incidentLead || 'Unassigned'}
                      </p>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedLead(services['cloud-infra'].incidentLead || '');
                        setIsAssigningLead(true);
                      }}
                      className="text-xs text-sky-400 hover:text-sky-350 hover:underline font-bold"
                    >
                      Change Lead
                    </button>
                  </div>

                  {/* Logs */}
                  <section>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-title-sm text-[10px] text-slate-400 uppercase tracking-widest font-bold">Executive Engineering Log</h3>
                      <button 
                        onClick={() => appendSimulatedLog('cloud-infra')}
                        className="flex items-center gap-1 text-[10px] text-sky-400 bg-slate-900 border border-slate-800 px-2 py-1 rounded-md hover:bg-slate-850 hover:text-white transition-all"
                      >
                        <span className="material-symbols-outlined text-[12px]">add</span> Inject Event
                      </button>
                    </div>
                    
                    <div className="bg-[#030712] border border-slate-800 p-4 rounded-lg font-mono text-[11px] leading-relaxed space-y-2 max-h-48 overflow-y-auto shadow-inner text-slate-300">
                      {services['cloud-infra'].logs.map((log, index) => (
                        <p key={index}>
                          <span className="text-slate-600 mr-2 font-light">[{log.timestamp}]</span>
                          <span className={log.type === 'SUCCESS' ? 'text-emerald-400 font-bold' : 'text-sky-400 font-bold'}>{log.type}:</span> {log.message}
                        </p>
                      ))}
                    </div>
                  </section>

                  {/* Backlog Table */}
                  <section>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-title-sm text-[10px] text-slate-400 uppercase tracking-widest font-bold">Backlog Matrix</h3>
                      <input 
                        type="text" 
                        placeholder="Filter task..." 
                        value={searchTermDrawer}
                        onChange={(e) => setSearchTermDrawer(e.target.value)}
                        className="w-32 bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 px-2.5 py-1 rounded text-[10px] outline-none filter-input focus:border-sky-500/40"
                      />
                    </div>
                    
                    <div className="border border-slate-800 rounded-lg overflow-hidden bg-[#030712] text-xs">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-[#0e1321] border-b border-slate-800">
                          <tr>
                            <th onClick={() => toggleSort('task')} className="px-4 py-2 font-label-md text-[10px] text-slate-400 uppercase cursor-pointer hover:bg-slate-800 hover:text-white font-bold">Task {backlogSortField === 'task' ? (backlogSortAsc ? '▲' : '▼') : ''}</th>
                            <th onClick={() => toggleSort('priority')} className="px-4 py-2 font-label-md text-[10px] text-slate-400 uppercase cursor-pointer hover:bg-slate-800 hover:text-white font-bold w-20">Priority {backlogSortField === 'priority' ? (backlogSortAsc ? '▲' : '▼') : ''}</th>
                            <th onClick={() => toggleSort('status')} className="px-4 py-2 font-label-md text-[10px] text-slate-400 uppercase cursor-pointer hover:bg-slate-800 hover:text-white font-bold w-24">Status {backlogSortField === 'status' ? (backlogSortAsc ? '▲' : '▼') : ''}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 bg-[#030712]">
                          {drawerBacklog.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-900/60 transition-colors">
                              <td className="px-4 py-3 text-xs font-semibold text-slate-200">{item.task}</td>
                              <td className="px-4 py-3"><span className="text-rose-400 font-bold">{item.priority}</span></td>
                              <td className="px-4 py-3 text-xs font-label-sm text-slate-400 font-mono">{item.status}</td>
                            </tr>
                          ))}
                          {drawerBacklog.length === 0 && (
                            <tr>
                              <td colSpan={3} className="text-center py-4 text-xs text-slate-500">No tasks match filter.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </section>

                  {/* Added Interactive Visualization for the Map inside the drawer */}
                  <section className="bg-slate-900 border border-slate-800/80 p-4 rounded-lg">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 font-label-sm">Active Cluster Nodes</h4>
                    <div className="flex gap-2.5 items-center">
                      <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 font-bold font-mono text-xs shadow-md">A1</div>
                      <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 font-bold font-mono text-xs shadow-md">A2</div>
                      <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 font-bold font-mono text-xs shadow-md">B1</div>
                      <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 text-slate-500 flex items-center justify-center font-bold font-mono text-xs shadow-inner">C1</div>
                      <div className="w-auto ml-auto px-2 py-1 bg-slate-950 border border-slate-800 rounded font-mono text-[9px] text-green-400 font-semibold uppercase tracking-wider">75% Load</div>
                    </div>
                  </section>

                </div>
              )}

            </div>

            {/* Footer */}
            <div className="p-6 border-t border-slate-800 bg-[#090d16] font-semibold text-xs mt-auto">
              <button 
                onClick={() => console.log("Simulating loading high-fidelity Infrastructure Nodes topology...")}
                className="w-full bg-sky-600 hover:bg-sky-500 text-white font-title-sm py-3 rounded-lg hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-sky-600/10"
              >
                <span className="material-symbols-outlined text-[18px]">map</span> View Infrastructure Map
              </button>
            </div>

          </aside>
        </>
      )}

      {/* 3. DATA WAREHOUSE DETAIL DRAWER: Data Warehouse */}
      {activeDrawer === 'data-warehouse' && (
        <>
          {/* Backdrop (SPECIFIC trigger xpath: contains bg-on-background/40) */}
          <div 
            onClick={() => setActiveDrawer(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm bg-on-background/40 z-50 transition-opacity duration-300"
          ></div>

          {/* Drawer contain sheet layout */}
          <aside className="fixed right-0 top-0 h-full w-full md:w-[35%] bg-[#0b0f19] z-50 shadow-2xl flex flex-col border-l border-slate-800/95 transition-transform duration-300 transform translate-x-0 text-slate-200">
            
            {/* Header */}
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-[#0e1321]">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-indigo-400">database</span>
                <h2 className="font-title-lg text-base font-bold text-white">Data Warehouse</h2>
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-450 animate-pulse"></div>
                  <span className="font-label-sm text-[9px] text-green-400 font-bold uppercase tracking-wider">Healthy</span>
                </div>
              </div>
              
              {/* Close Button trigger: nested 'close' span within parent button pointer */}
              <button 
                onClick={() => setActiveDrawer(null)}
                className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                title="close"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Scrollable Drawer Body Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {isDrawerLoading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4 text-center">
                  <div className="w-9 h-9 rounded-full border-2 border-slate-700 border-t-indigo-500 animate-spin"></div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Loading Analytics Nodes</h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-1">Fetching metadata catalog schemas...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* DATA WAREHOUSE SECTIONS: SCHEMA, QUERY PERFORMANCE, DATA VOLUME */}
                  <div className="grid grid-cols-1 gap-4 bg-slate-900/40 border border-slate-800/80 rounded-xl p-4.5">
                    <div>
                      <h4 className="text-[9px] font-bold text-indigo-450 uppercase tracking-widest font-label-sm">System Storage &amp; Latency</h4>
                      <h3 className="text-base font-bold text-white mt-1">Analytical Core Warehousing</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-1">
                      <div>
                        <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Total Data Volume</span>
                        <p className="text-lg font-extrabold text-indigo-400 mt-1 font-mono">4.28 <span className="text-xs font-bold text-slate-400">TB</span></p>
                        <span className="text-[9px] text-slate-500 block mt-0.5">~12,000 strings/sec</span>
                      </div>
                      <div>
                        <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Mean Query Speed</span>
                        <p className="text-lg font-extrabold text-sky-400 mt-1 font-mono">124<span className="text-xs font-bold text-slate-400">ms</span></p>
                        <span className="text-[9px] text-emerald-450 block mt-0.5">P99: 480ms (Clean)</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-800/80 pt-3">
                      <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm mb-2">Live Schema Catalogs</span>
                      <div className="space-y-2 text-xs">
                        <div className="p-2 bg-slate-950 border border-slate-850 rounded font-mono">
                          <div className="flex justify-between text-[10px] font-semibold text-slate-300">
                            <span className="text-indigo-400">analytics.ingress_payload</span>
                            <span className="text-slate-500">Partitioned by day</span>
                          </div>
                          <p className="text-[9px] text-slate-500 mt-1 truncate">id VARCHAR(36) | timestamp TIMESTAMP | payload JSONB | is_processed BOOLEAN</p>
                        </div>

                        <div className="p-2 bg-slate-950 border border-slate-850 rounded font-mono">
                          <div className="flex justify-between text-[10px] font-semibold text-slate-300">
                            <span className="text-indigo-400">ledger.payments_journal</span>
                            <span className="text-slate-500">Clustered by company_id</span>
                          </div>
                          <p className="text-[9px] text-slate-500 mt-1 truncate">txn_id VARCHAR(36) | amount NUMERIC(12,2) | fee NUMERIC(8,2) | status VARCHAR</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lead assignment indicator */}
                  <div className="p-4 bg-slate-900 border border-slate-800/80 rounded-lg flex items-center justify-between">
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Active Incident Lead</h4>
                      <p className="font-semibold text-sm mt-0.5 text-slate-200">
                        {services['data-warehouse'].incidentLead || 'Unassigned'}
                      </p>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedLead(services['data-warehouse'].incidentLead || '');
                        setIsAssigningLead(true);
                      }}
                      className="text-xs text-sky-400 hover:text-sky-350 hover:underline font-bold"
                    >
                      Change Lead
                    </button>
                  </div>

                  {/* Logs */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-title-sm text-[10px] text-slate-400 uppercase tracking-widest font-bold">Executive Engineering Log</h3>
                      <button 
                        onClick={() => appendSimulatedLog('data-warehouse')}
                        className="flex items-center gap-1 text-[10px] text-sky-400 bg-slate-900 border border-slate-800 px-2 py-1 rounded-md hover:bg-slate-850 hover:text-white transition-all"
                      >
                        <span className="material-symbols-outlined text-[12px]">add</span> Inject Event
                      </button>
                    </div>
                    
                    <div className="bg-[#030712] border border-slate-800 p-4 rounded-lg font-mono text-[11px] leading-relaxed space-y-1 max-h-48 overflow-y-auto shadow-inner text-slate-300">
                      {services['data-warehouse'].logs.map((log, index) => (
                        <p key={index}>
                          <span className="text-slate-650 mr-2 font-light">[{log.timestamp}]</span>
                          <strong className={log.type === 'SUCCESS' ? 'text-emerald-400 font-bold' : 'text-sky-400 font-bold'}>{log.type}:</strong> {log.message}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Backlog matrix table */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-title-sm text-[10px] text-slate-400 uppercase tracking-widest font-bold">Backlog Matrix</h3>
                      <input 
                        type="text" 
                        placeholder="Filter task..." 
                        value={searchTermDrawer}
                        onChange={(e) => setSearchTermDrawer(e.target.value)}
                        className="w-32 bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 px-2.5 py-1 rounded text-[10px] outline-none filter-input focus:border-sky-500/40"
                      />
                    </div>
                    
                    <div className="border border-slate-800 rounded-lg overflow-hidden bg-[#030712] text-xs">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-[#0e1321] border-b border-slate-800">
                          <tr>
                            <th onClick={() => toggleSort('task')} className="px-4 py-2 font-label-md text-[10px] text-slate-400 uppercase cursor-pointer hover:bg-slate-800 hover:text-white font-bold">Task {backlogSortField === 'task' ? (backlogSortAsc ? '▲' : '▼') : ''}</th>
                            <th onClick={() => toggleSort('priority')} className="px-4 py-2 font-label-md text-[10px] text-slate-400 uppercase cursor-pointer hover:bg-slate-800 hover:text-white font-bold w-20">Priority {backlogSortField === 'priority' ? (backlogSortAsc ? '▲' : '▼') : ''}</th>
                            <th onClick={() => toggleSort('status')} className="px-4 py-2 font-label-md text-[10px] text-slate-400 uppercase cursor-pointer hover:bg-slate-800 hover:text-white font-bold w-24">Status {backlogSortField === 'status' ? (backlogSortAsc ? '▲' : '▼') : ''}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 bg-[#030712]">
                          {drawerBacklog.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-900/60 transition-colors">
                              <td className="px-4 py-3 font-semibold text-slate-200">{item.task}</td>
                              <td className="px-4 py-3"><span className="text-sky-400 font-bold">{item.priority}</span></td>
                              <td className="px-4 py-3 font-label-sm text-[10px] text-slate-400 font-mono">{item.status}</td>
                            </tr>
                          ))}
                          {drawerBacklog.length === 0 && (
                            <tr>
                              <td colSpan={3} className="text-center py-4 text-xs text-slate-500">No tasks match filter.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

            </div>

            {/* Footer area action button */}
            <div className="p-6 border-t border-slate-800 bg-[#090d16] font-semibold text-xs mt-auto">
              <button 
                onClick={() => console.log("SQL Editor initialized. Run: SELECT COUNT(*) FROM analytics.ingress_payload WHERE is_processed = false;")}
                className="w-full bg-sky-600 hover:bg-sky-500 text-white font-title-sm py-3 rounded-lg hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-sky-600/10"
              >
                <span className="material-symbols-outlined text-[18px]">database</span> Open SQL Editor
              </button>
            </div>

          </aside>
        </>
      )}

      {/* 4. PAYMENT GATEWAY DETAIL DRAWER: Payment Gateway */}
      {activeDrawer === 'payment-gateway' && (
        <>
          {/* Backdrop (SPECIFIC trigger xpath: contains bg-on-background/40) */}
          <div 
            onClick={() => setActiveDrawer(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm bg-on-background/40 z-50 transition-opacity duration-300"
          ></div>

          {/* Drawer contain sheet layout */}
          <aside className="fixed right-0 top-0 h-full w-full md:w-[35%] bg-[#0b0f19] shadow-2xl z-50 flex flex-col border-l border-slate-800/95 transition-transform duration-300 transform translate-x-0 text-slate-200">
            
            {/* Header */}
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-[#0e1321]">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-amber-400">payments</span>
                <h2 className="font-headline-md text-base font-bold text-white">Payment Gateway</h2>
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
                  <span className="font-label-sm text-[9px] text-amber-400 font-bold uppercase tracking-wider">Building</span>
                </div>
              </div>
              
              {/* Close Button: Containing nested close span inside parent button pointer */}
              <button 
                onClick={() => setActiveDrawer(null)}
                className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                title="close"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Scrollable Drawer Body Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {isDrawerLoading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4 text-center">
                  <div className="w-9 h-9 rounded-full border-2 border-slate-700 border-t-amber-500 animate-spin"></div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Loading Ledger Records</h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-1">Decrypting transaction journal entries...</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* TRANSACTION METRICS, SUCCESS RATES, ERROR DICTIONARY */}
                  <div className="grid grid-cols-1 gap-4 bg-slate-900/40 border border-slate-800/80 rounded-xl p-4.5">
                    <div>
                      <h4 className="text-[9px] font-bold text-amber-500 uppercase tracking-widest font-label-sm">Merchant Settlement KPIs</h4>
                      <h3 className="text-base font-bold text-white mt-1">Stripe / Adyen Payment core</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-1">
                      <div>
                        <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Processed Vol (Today)</span>
                        <p className="text-lg font-extrabold text-amber-400 mt-1 font-mono">$128,450.00</p>
                        <span className="text-[9px] text-slate-500 block mt-0.5">8,412 authorizations</span>
                      </div>
                      <div>
                        <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Auth Success Rate</span>
                        <p className="text-lg font-extrabold text-emerald-450 mt-1 font-mono">99.91%</p>
                        <span className="text-[9px] text-sky-450 block mt-0.5">Target SLA threshold: 99.90%</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-800/80 pt-3">
                      <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest font-label-sm mb-2">Diagnostic Error Glossary</span>
                      <div className="space-y-2 font-mono text-[10px]">
                        <div className="flex justify-between items-center p-2 bg-slate-950 border border-slate-850 rounded">
                          <div>
                            <span className="text-rose-400 font-bold block">ERR_DECLINED_NSF</span>
                            <span className="text-slate-500 text-[9px]">Card declined: Insufficient funds</span>
                          </div>
                          <span className="px-2 py-0.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded text-[9px] font-bold">45 hits</span>
                        </div>

                        <div className="flex justify-between items-center p-2 bg-slate-950 border border-slate-850 rounded">
                          <div>
                            <span className="text-amber-400 font-bold block">ERR_3DS_TIMEOUT</span>
                            <span className="text-slate-500 text-[9px]">3D Secure authentication timeout</span>
                          </div>
                          <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded text-[9px] font-bold">12 hits</span>
                        </div>

                        <div className="flex justify-between items-center p-2 bg-slate-950 border border-slate-850 rounded">
                          <div>
                            <span className="text-slate-400 font-bold block">ERR_ISSUER_DOWN</span>
                            <span className="text-slate-500 text-[9px]">Issuer connection gateway timed out</span>
                          </div>
                          <span className="px-2 py-0.5 bg-slate-800 border border-slate-700 text-slate-300 rounded text-[9px] font-bold">3 hits</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lead assignment indicator */}
                  <div className="p-4 bg-slate-900 border border-slate-800/80 rounded-lg flex items-center justify-between">
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-label-sm">Active Incident Lead</h4>
                      <p className="font-semibold text-sm mt-0.5 text-slate-200">
                        {services['payment-gateway'].incidentLead || 'Unassigned'}
                      </p>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedLead(services['payment-gateway'].incidentLead || '');
                        setIsAssigningLead(true);
                      }}
                      className="text-xs text-sky-400 hover:text-sky-350 hover:underline font-bold"
                    >
                      Change Lead
                    </button>
                  </div>

                  {/* Logs */}
                  <section>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-title-sm text-[10px] text-slate-400 uppercase tracking-widest font-bold">Executive Engineering Log</h3>
                      <button 
                        onClick={() => appendSimulatedLog('payment-gateway')}
                        className="flex items-center gap-1 text-[10px] text-sky-400 bg-slate-900 border border-slate-800 px-2 py-1 rounded-md hover:bg-slate-850 hover:text-white transition-all"
                      >
                        <span className="material-symbols-outlined text-[12px]">add</span> Inject Event
                      </button>
                    </div>
                    
                    <div className="bg-[#030712] border border-slate-800 p-4 rounded-lg font-mono text-[11px] leading-relaxed space-y-1.5 max-h-48 overflow-y-auto shadow-inner text-slate-300">
                      {services['payment-gateway'].logs.map((log, index) => (
                        <div key={index} className="flex gap-2">
                          <span className="text-slate-650 font-light">[{log.timestamp}]</span>
                          <span className={log.type === 'WARN' ? 'text-amber-400 font-bold' : 'text-sky-400 font-bold'}>{log.type}:</span> {log.message}
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Backlog Table Grid */}
                  <section>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-title-sm text-[10px] text-slate-400 uppercase tracking-widest font-bold">Backlog Matrix</h3>
                      <input 
                        type="text" 
                        placeholder="Filter task..." 
                        value={searchTermDrawer}
                        onChange={(e) => setSearchTermDrawer(e.target.value)}
                        className="w-32 bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 px-2.5 py-1 rounded text-[10px] outline-none filter-input focus:border-sky-500/40"
                      />
                    </div>
                    
                    <div className="border border-slate-800 rounded-lg overflow-hidden bg-[#030712] text-xs">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-[#0e1321] border-b border-slate-800">
                          <tr>
                            <th onClick={() => toggleSort('task')} className="px-4 py-2 font-label-sm text-[10px] text-slate-400 uppercase cursor-pointer hover:bg-slate-800 hover:text-white font-bold">Task {backlogSortField === 'task' ? (backlogSortAsc ? '▲' : '▼') : ''}</th>
                            <th onClick={() => toggleSort('priority')} className="px-4 py-2 font-label-sm text-[10px] text-slate-400 uppercase cursor-pointer hover:bg-slate-800 hover:text-white font-bold w-20">Priority {backlogSortField === 'priority' ? (backlogSortAsc ? '▲' : '▼') : ''}</th>
                            <th onClick={() => toggleSort('status')} className="px-4 py-2 font-label-sm text-[10px] text-slate-400 uppercase cursor-pointer hover:bg-slate-800 hover:text-white font-bold w-24">Status {backlogSortField === 'status' ? (backlogSortAsc ? '▲' : '▼') : ''}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 bg-[#030712]">
                          {drawerBacklog.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-900/60 transition-colors">
                              <td className="px-4 py-3 font-semibold text-slate-200">{item.task}</td>
                              <td className="px-4 py-3"><span className="text-rose-400 font-bold">{item.priority}</span></td>
                              <td className="px-4 py-3 font-label-sm text-[10px] text-slate-400 font-mono">{item.status}</td>
                            </tr>
                          ))}
                          {drawerBacklog.length === 0 && (
                            <tr>
                              <td colSpan={3} className="text-center py-4 text-xs text-slate-500">No tasks match filter.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </section>

                </div>
              )}

            </div>

            {/* Footer action trigger */}
            <div className="p-6 border-t border-slate-800 bg-[#090d16] font-semibold text-xs mt-auto">
              <button 
                onClick={() => console.log("Opening Gateway Stripe Credentials administration context...")}
                className="w-full bg-sky-600 hover:bg-sky-500 text-white font-title-sm py-3 rounded-lg hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-sky-600/10"
              >
                <span className="material-symbols-outlined text-[18px]">key</span> Manage API Keys
              </button>
            </div>

          </aside>
        </>
      )}

      {/* ===================================== */}
      {/* OVERLAY INTERACTIVE MODALS */}
      {/* ===================================== */}

      {/* A. NEW PROJECT POPUP MODAL */}
      {isNewProjectModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-[100] p-4 text-xs animate-fade-in">
          <div className="bg-[#0b0f19] rounded-xl border border-slate-800 p-6 w-full max-w-md shadow-2xl relative text-slate-200">
            <h3 className="font-title-lg text-base font-bold text-white mb-4">Create New Project Sandbox</h3>
            
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-label-sm">Project Module Name</label>
                <input 
                  type="text" 
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="e.g. core-auth-microservice"
                  className="w-full bg-[#030712] border border-slate-800 focus:border-sky-500/40 text-slate-100 p-2.5 rounded-lg text-xs outline-none focus:ring-1 focus:ring-sky-500/40"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-label-sm">Tech Cluster Block</label>
                <select 
                  value={newProjectCategory}
                  onChange={(e) => setNewProjectCategory(e.target.value)}
                  className="w-full bg-[#030712] border border-slate-800 focus:border-sky-500/40 text-slate-100 p-2.5 rounded-lg text-xs outline-none focus:ring-1 focus:ring-sky-500/40"
                >
                  <option value="cloud">Cloud Native Infra (GCP/K8s)</option>
                  <option value="security">Information Security Protocol</option>
                  <option value="payments">Stripe / Merchant API</option>
                  <option value="data">Clickhouse Data Analytics</option>
                </select>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button 
                  type="button" 
                  onClick={() => setIsNewProjectModalOpen(false)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg text-slate-300 font-title-sm transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-550 text-white rounded-lg font-title-sm shadow-lg shadow-sky-600/10 transition"
                >
                  Bootstrap Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* B. INCIDENT LEAD ASSIGNMENT MODAL popup */}
      {isAssigningLead && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-[100] p-4 text-xs">
          <div className="bg-[#0b0f19] rounded-xl border border-slate-800 p-6 w-full max-w-sm shadow-2xl relative text-slate-200">
            <h3 className="font-title-lg text-base font-bold text-white mb-3">Assign System Incident Lead</h3>
            
            <p className="text-slate-400 mb-4 text-xs">
              Select or type the target engineer who will own this system service's resolution protocol:
            </p>

            <div className="space-y-4">
              <input 
                type="text" 
                value={selectedLead}
                onChange={(e) => setSelectedLead(e.target.value)}
                placeholder="Type engineer's full name..."
                className="w-full bg-[#030712] border border-slate-800 focus:border-sky-500/40 text-slate-100 p-2.5 rounded-lg text-xs outline-none focus:ring-1 focus:ring-sky-500/40"
              />

              <div className="pt-1">
                <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-label-sm">Suggested On-Call Roster</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {['Arjun Malhotra', 'Sanjay Dutt', 'Claire Cooper', 'Elena Rostova'].map((name) => (
                    <button 
                      key={name}
                      onClick={() => setSelectedLead(name)}
                      className={`p-2 rounded text-left truncate border transition-all text-[11px] ${selectedLead === name ? 'bg-sky-950 text-sky-400 border-sky-500/40 font-bold' : 'bg-slate-900 border-slate-800/85 text-slate-300 hover:bg-slate-850 hover:text-white'}`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-3">
                <button 
                  onClick={() => setIsAssigningLead(false)}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded text-slate-350 font-semibold"
                >
                  Cancel
                </button>
                <button 
                  onClick={saveIncidentLead}
                  className="px-4 py-1.5 bg-sky-600 hover:bg-sky-505 text-white rounded font-semibold shadow-lg shadow-sky-600/10"
                >
                  Confirm Lead
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

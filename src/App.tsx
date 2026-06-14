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

export default function App() {
  // Navigation State
  const [activeDrawer, setActiveDrawer] = useState<ServiceId | null>(null);
  const [isDrawerLoading, setIsDrawerLoading] = useState(false);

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
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sky-450 font-bold bg-slate-900/50 border border-slate-800/60" href="#">
            <span className="material-symbols-outlined text-sky-400">dashboard</span>
            <span className="font-label-md text-sm text-sky-400">Dashboard</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900/30 transition-colors" href="#">
            <span className="material-symbols-outlined text-slate-500">account_tree</span>
            <span className="font-label-md text-sm font-medium">Projects</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900/30 transition-colors" href="#">
            <span className="material-symbols-outlined text-slate-500">hub</span>
            <span className="font-label-md text-sm font-medium">Architecture</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900/30 transition-colors" href="#">
            <span className="material-symbols-outlined text-slate-500">rocket_launch</span>
            <span className="font-label-md text-sm font-medium">Deployment</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900/30 transition-colors" href="#">
            <span className="material-symbols-outlined text-slate-500">group</span>
            <span className="font-label-md text-sm font-medium">Team</span>
          </a>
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
          <a className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900/30 text-sm transition-colors" href="#">
            <span className="material-symbols-outlined text-[20px] text-slate-500">help_outline</span>
            <span className="font-label-md text-sm">Help</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900/30 text-sm transition-colors" href="#">
            <span className="material-symbols-outlined text-[20px] text-slate-500">terminal</span>
            <span className="font-label-md text-sm">Logs</span>
          </a>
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

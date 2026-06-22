import React, { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  UserCircle,
  Users,
  CheckSquare,
  Camera,
  Calendar,
  Settings,
  Sparkles,
  BarChart3,
  Waves,
  ShieldCheck,
  Coins
} from "lucide-react";

import { Client, Employee, Task, ShootPlan, ContentCalendarItem, CustomizationSettings, Expenditure } from "./types";
import {
  SEED_CLIENTS,
  SEED_EMPLOYEES,
  SEED_TASKS,
  SEED_SHOOTS,
  SEED_CONTENT_CALENDAR,
  DEFAULT_CUSTOMIZATION
} from "./data/seedData";

// Modular Sub-components Import
import DashView from "./components/DashView";
import ClientCRM from "./components/ClientCRM";
import RosterModule from "./components/RosterModule";
import TaskModule from "./components/TaskModule";
import CalendarAndProduction from "./components/CalendarAndProduction";
import CustomizerPanel from "./components/CustomizerPanel";
import AiBriefing from "./components/AiBriefing";
import ReportsModule from "./components/ReportsModule";
import LoginScreen from "./components/LoginScreen";
import EmployeeDashboard from "./components/EmployeeDashboard";
import SuperAdminSuite from "./components/SuperAdminSuite";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Persistent States
  const hasLoadedFromServer = useRef(false);
  const isInitialLoading = useRef(true);

  const [clients, setClients] = useState<Client[]>(() => {
    const local = localStorage.getItem("nimai_clients");
    return local ? JSON.parse(local) : SEED_CLIENTS;
  });

  const [employees, setEmployees] = useState<Employee[]>(() => {
    const local = localStorage.getItem("nimai_employees");
    return local ? JSON.parse(local) : SEED_EMPLOYEES;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const local = localStorage.getItem("nimai_tasks");
    return local ? JSON.parse(local) : SEED_TASKS;
  });

  const [shoots, setShoots] = useState<ShootPlan[]>(() => {
    const local = localStorage.getItem("nimai_shoots");
    return local ? JSON.parse(local) : SEED_SHOOTS;
  });

  const [contentCalendar, setContentCalendar] = useState<ContentCalendarItem[]>(() => {
    const local = localStorage.getItem("nimai_content_calendar");
    return local ? JSON.parse(local) : SEED_CONTENT_CALENDAR;
  });

  const [customSettings, setCustomSettings] = useState<CustomizationSettings>(() => {
    const local = localStorage.getItem("nimai_custom_settings");
    return local ? JSON.parse(local) : DEFAULT_CUSTOMIZATION;
  });

  const [expenditures, setExpenditures] = useState<Expenditure[]>(() => {
    const local = localStorage.getItem("nimai_expenditures");
    return local ? JSON.parse(local) : [
      { id: "exp-1", description: "Gemini Pro API production keys billing", category: "AI & Server Keys", amount: 16500, date: "2026-06-20" },
      { id: "exp-2", description: "Office Space Lease - World Trade Park Jaipur", category: "Rent & Space", amount: 45000, date: "2026-06-01" },
      { id: "exp-3", description: "Adobe Creative Cloud Corporate Suite Licenses", category: "Software Licenses", amount: 28400, date: "2026-06-10" },
      { id: "exp-4", description: "High-Speed Fiber Commercial Broadband Wifi", category: "Utility Bills", amount: 7200, date: "2026-06-05" },
      { id: "exp-5", description: "Premium Cinematic Sony FX3 Camera Rental", category: "Hardware/Equip Rental", amount: 14500, date: "2026-06-18" },
    ];
  });

  // Current session auth state
  const [currentUser, setCurrentUser] = useState<Employee | null>(() => {
    const local = localStorage.getItem("nimai_current_user");
    return local ? JSON.parse(local) : null;
  });

  // 1. Fetch live shared real-time database from server on mount
  useEffect(() => {
    async function loadDatabase() {
      try {
        const response = await fetch("/api/db");
        if (response.ok) {
          const dbData = await response.json();
          
          // Get values that are already defined locally on first hit
          const localClients = localStorage.getItem("nimai_clients");
          const localEmployees = localStorage.getItem("nimai_employees");
          const localTasks = localStorage.getItem("nimai_tasks");
          const localShoots = localStorage.getItem("nimai_shoots");
          const localContent = localStorage.getItem("nimai_content_calendar");
          const localSettings = localStorage.getItem("nimai_custom_settings");
          const localExpenditures = localStorage.getItem("nimai_expenditures");

          const parsedLocalClients = localClients ? JSON.parse(localClients) : [];
          const parsedLocalEmployees = localEmployees ? JSON.parse(localEmployees) : [];
          const parsedLocalTasks = localTasks ? JSON.parse(localTasks) : [];
          const parsedLocalShoots = localShoots ? JSON.parse(localShoots) : [];
          const parsedLocalContent = localContent ? JSON.parse(localContent) : [];
          const parsedLocalSettings = localSettings ? JSON.parse(localSettings) : null;
          const parsedLocalExpenditures = localExpenditures ? JSON.parse(localExpenditures) : [];

          // Safe non-overwriting merge logic:
          // PRIORITIZE the custom-fed local data if it exists, otherwise pull from server, otherwise fallback to default seed
          const mergedClients = (parsedLocalClients && parsedLocalClients.length > 0) 
            ? parsedLocalClients 
            : ((dbData.clients && dbData.clients.length > 0) ? dbData.clients : SEED_CLIENTS);
          setClients(mergedClients);

          const mergedEmployees = (parsedLocalEmployees && parsedLocalEmployees.length > 0) 
            ? parsedLocalEmployees 
            : ((dbData.employees && dbData.employees.length > 0) ? dbData.employees : SEED_EMPLOYEES);
          setEmployees(mergedEmployees);

          const mergedTasks = (parsedLocalTasks && parsedLocalTasks.length > 0) 
            ? parsedLocalTasks 
            : ((dbData.tasks && dbData.tasks.length > 0) ? dbData.tasks : SEED_TASKS);
          setTasks(mergedTasks);

          const mergedShoots = (parsedLocalShoots && parsedLocalShoots.length > 0) 
            ? parsedLocalShoots 
            : ((dbData.shoots && dbData.shoots.length > 0) ? dbData.shoots : SEED_SHOOTS);
          setShoots(mergedShoots);

          const mergedContent = (parsedLocalContent && parsedLocalContent.length > 0) 
            ? parsedLocalContent 
            : ((dbData.contentCalendar && dbData.contentCalendar.length > 0) ? dbData.contentCalendar : SEED_CONTENT_CALENDAR);
          setContentCalendar(mergedContent);

          const mergedSettings = parsedLocalSettings || dbData.customSettings || DEFAULT_CUSTOMIZATION;
          setCustomSettings(mergedSettings);

          const mergedExpenditures = (parsedLocalExpenditures && parsedLocalExpenditures.length > 0)
            ? parsedLocalExpenditures
            : ((dbData.expenditures && dbData.expenditures.length > 0) ? dbData.expenditures : [
                { id: "exp-1", description: "Gemini Pro API production keys billing", category: "AI & Server Keys", amount: 16500, date: "2026-06-20" },
                { id: "exp-2", description: "Office Space Lease - World Trade Park Jaipur", category: "Rent & Space", amount: 45000, date: "2026-06-01" },
                { id: "exp-3", description: "Adobe Creative Cloud Corporate Suite Licenses", category: "Software Licenses", amount: 28400, date: "2026-06-10" },
                { id: "exp-4", description: "High-Speed Fiber Commercial Broadband Wifi", category: "Utility Bills", amount: 7200, date: "2026-06-05" },
                { id: "exp-5", description: "Premium Cinematic Sony FX3 Camera Rental", category: "Hardware/Equip Rental", amount: 14500, date: "2026-06-18" },
              ]);
          setExpenditures(mergedExpenditures);
          
          hasLoadedFromServer.current = true;

          // Always sync back to keep the server and client files in perfect alignment!
          await fetch("/api/db", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              clients: mergedClients,
              employees: mergedEmployees,
              tasks: mergedTasks,
              shoots: mergedShoots,
              contentCalendar: mergedContent,
              customSettings: mergedSettings,
              expenditures: mergedExpenditures
            })
          });
        }
      } catch (err) {
        console.error("Failed to load real-time database from server:", err);
      } finally {
        setIsLoaded(true);
        // Clear initial loading after a short delay to allow React state updates to render and settle
        setTimeout(() => {
          isInitialLoading.current = false;
        }, 1200);
      }
    }
    loadDatabase();
  }, []);

  // Sync API writer
  const syncWithServer = async (fields: any) => {
    if (!isLoaded) return;
    try {
      await fetch("/api/db", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields)
      });
    } catch (err) {
      console.error("Failed to perform real-time back-end persistence audit:", err);
    }
  };

  // Sync back to local storage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("nimai_current_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("nimai_current_user");
    }
  }, [currentUser]);

  // Keep active login session information dynamically synced with live roster revisions
  useEffect(() => {
    if (currentUser && isLoaded) {
      const match = employees.find(emp => emp.id === currentUser.id);
      if (match && JSON.stringify(match) !== JSON.stringify(currentUser)) {
        setCurrentUser(match);
      }
    }
  }, [employees, currentUser, isLoaded]);

  // Single elegant transaction-style synchronized effect to write to localStorage and sync back to the server
  useEffect(() => {
    localStorage.setItem("nimai_clients", JSON.stringify(clients));
    localStorage.setItem("nimai_employees", JSON.stringify(employees));
    localStorage.setItem("nimai_tasks", JSON.stringify(tasks));
    localStorage.setItem("nimai_shoots", JSON.stringify(shoots));
    localStorage.setItem("nimai_content_calendar", JSON.stringify(contentCalendar));
    localStorage.setItem("nimai_custom_settings", JSON.stringify(customSettings));
    localStorage.setItem("nimai_expenditures", JSON.stringify(expenditures));

    // Only sync to server if we loaded first AND we are past the initial load settle window
    if (isLoaded && hasLoadedFromServer.current && !isInitialLoading.current) {
      const delayDebounceFn = setTimeout(() => {
        syncWithServer({
          clients,
          employees,
          tasks,
          shoots,
          contentCalendar,
          customSettings,
          expenditures
        });
      }, 1000);
      return () => clearTimeout(delayDebounceFn);
    }
  }, [clients, employees, tasks, shoots, contentCalendar, customSettings, expenditures, isLoaded]);

  // CRUD handlers
  const handleAddClient = (nc: Client) => setClients([...clients, nc]);
  const handleUpdateClient = (uc: Client) => setClients(clients.map(c => c.id === uc.id ? uc : c));
  const handleDeleteClient = (id: string) => setClients(clients.filter(c => c.id !== id));

  const handleAddEmployee = (ne: Employee) => setEmployees([...employees, ne]);
  const handleUpdateEmployee = (ue: Employee) => setEmployees(employees.map(e => e.id === ue.id ? ue : e));
  const handleDeleteEmployee = (id: string) => setEmployees(employees.filter(e => e.id !== id));

  const handleAddTask = (nt: Task) => setTasks([nt, ...tasks]);
  const handleUpdateTask = (ut: Task) => setTasks(tasks.map(t => t.id === ut.id ? ut : t));
  const handleDeleteTask = (id: string) => setTasks(tasks.filter(t => t.id !== id));

  const handleAddShoot = (ns: ShootPlan) => setShoots([ns, ...shoots]);
  const handleUpdateShoot = (us: ShootPlan) => setShoots(shoots.map(s => s.id === us.id ? us : s));
  const handleDeleteShoot = (id: string) => setShoots(shoots.filter(s => s.id !== id));

  const handleAddContent = (nci: ContentCalendarItem) => setContentCalendar([nci, ...contentCalendar]);
  const handleUpdateContent = (uci: ContentCalendarItem) => setContentCalendar(contentCalendar.map(cc => cc.id === uci.id ? uci : cc));
  const handleDeleteContent = (id: string) => setContentCalendar(contentCalendar.filter(cc => cc.id !== id));

  // Magic AI Systems Applicator
  const handleApplySystemFromAI = (templateName: string, steps: string[], rule: string, checklist: string[]) => {
    // 1. Add new customized task template programmatically
    const updatedCustom = {
      ...customSettings,
      taskTemplates: [
        ...customSettings.taskTemplates,
        { name: templateName, steps }
      ]
    };
    setCustomSettings(updatedCustom);

    // 2. Add as system notification of success
    alert(`AI system configuration linked! Placed template "${templateName}" directly in Settings.`);
  };

  const handleInjectTasksFromAI = (generated: Task[]) => {
    setTasks([...generated, ...tasks]);
    setActiveTab("tasks");
    alert(`Successfully injected ${generated.length} strategic subtasks to the main queue!`);
  };

  // Loading state gate for live database sync
  if (!isLoaded) {
    return (
      <div id="loading-overlay" className="min-h-screen bg-[#020d1a] flex flex-col justify-center items-center font-sans text-slate-200">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-400 mb-4"></div>
        <div className="text-sm font-black tracking-widest uppercase text-cyan-400">Loading Nimai OS</div>
        <div className="text-[10px] text-slate-350 mt-1 uppercase font-extrabold tracking-wider">Synchronizing secure agency cloud database...</div>
      </div>
    );
  }

  // Auth gate checks: resolve live employee record dynamically from live roster state
  const liveCurrentUser = currentUser ? (employees.find(emp => emp.id === currentUser.id) || currentUser) : null;

  if (!liveCurrentUser) {
    return <LoginScreen employees={employees} onLogin={(user: any) => setCurrentUser(user)} />;
  }

  // Redirect specialized non-admin employees to their dedicated workplace
  if (liveCurrentUser.role !== "Founder/Admin") {
    return (
      <EmployeeDashboard
        currentUser={liveCurrentUser}
        clients={clients}
        employees={employees}
        tasks={tasks}
        shoots={shoots}
        contentCalendar={contentCalendar}
        customSettings={customSettings}
        onUpdateTask={handleUpdateTask}
        onUpdateContent={handleUpdateContent}
        onLogout={() => setCurrentUser(null)}
        onUpdateClient={handleUpdateClient}
      />
    );
  }

  // Render correct panel
  const renderPanel = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashView clients={clients} employees={employees} tasks={tasks} shoots={shoots} onNavigateToTab={setActiveTab} />;
      case "clients":
        return <ClientCRM clients={clients} tasks={tasks} customSettings={customSettings} onAddClient={handleAddClient} onUpdateClient={handleUpdateClient} onDeleteClient={handleDeleteClient} />;
      case "employees":
        return <RosterModule employees={employees} customSettings={customSettings} onAddEmployee={handleAddEmployee} onUpdateEmployee={handleUpdateEmployee} onDeleteEmployee={handleDeleteEmployee} />;
      case "tasks":
        return <TaskModule tasks={tasks} clients={clients} employees={employees} customSettings={customSettings} onAddTask={handleAddTask} onUpdateTask={handleUpdateTask} onDeleteTask={handleDeleteTask} />;
      case "calendar":
        return (
          <CalendarAndProduction
            shoots={shoots}
            contentCalendar={contentCalendar}
            clients={clients}
            employees={employees}
            onAddShoot={handleAddShoot}
            onUpdateShoot={handleUpdateShoot}
            onDeleteShoot={handleDeleteShoot}
            onAddContent={handleAddContent}
            onUpdateContent={handleUpdateContent}
            onDeleteContent={handleDeleteContent}
          />
        );
      case "customizer":
        return <CustomizerPanel customSettings={customSettings} onUpdateSettings={setCustomSettings} />;
      case "financials":
        return (
          <SuperAdminSuite 
            clients={clients} 
            employees={employees} 
            expenditures={expenditures}
            onUpdateExpenditures={setExpenditures}
            onUpdateClient={handleUpdateClient} 
            onUpdateEmployee={handleUpdateEmployee} 
          />
        );
      case "ai":
        return <AiBriefing clients={clients} employees={employees} tasks={tasks} onApplySystem={handleApplySystemFromAI} onInjectTasks={handleInjectTasksFromAI as any} />;
      case "reports":
        return <ReportsModule tasks={tasks} clients={clients} employees={employees} contentCalendar={contentCalendar} />;
      default:
        return <DashView clients={clients} employees={employees} tasks={tasks} shoots={shoots} onNavigateToTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#020d1a] text-slate-100 flex overflow-hidden font-sans relative">
      {/* OCEAN GRADIENT GLOW ORBS IN BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none opacity-45 overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-cyan-600 rounded-full blur-[200px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-blue-900 rounded-full blur-[200px]"></div>
      </div>

      {/* SIDEBAR FOR GLASSMOPRHIC THEMING */}
      <aside className="w-64 h-screen bg-white/5 backdrop-blur-xl border-r border-white/10 flex flex-col justify-between z-10 relative">
        <div>
          <div className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-400 rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.4)] flex items-center justify-center text-[#020d1a] font-bold text-xl">
                🌊
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight leading-none">
                  NIMAI <span className="text-cyan-400">OS</span>
                </h1>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                  Digitalz Engine
                </span>
              </div>
            </div>
          </div>

          <nav className="px-4 space-y-1">
            <SidebarItem label="Dashboard" active={activeTab === "dashboard"} icon={<LayoutDashboard className="w-4 h-4" />} onClick={() => setActiveTab("dashboard")} />
            <SidebarItem label="Brand CRM" active={activeTab === "clients"} icon={<UserCircle className="w-4 h-4" />} onClick={() => setActiveTab("clients")} />
            <SidebarItem label="Financials" active={activeTab === "financials"} icon={<Coins className="w-4 h-4 text-cyan-400" />} onClick={() => setActiveTab("financials")} />
            <SidebarItem label="Roster Staff" active={activeTab === "employees"} icon={<Users className="w-4 h-4" />} onClick={() => setActiveTab("employees")} />
            <SidebarItem label="Operations Queue" active={activeTab === "tasks"} icon={<CheckSquare className="w-4 h-4" />} onClick={() => setActiveTab("tasks")} />
            <SidebarItem label="Production & Calendar" active={activeTab === "calendar"} icon={<Calendar className="w-4 h-4" />} onClick={() => setActiveTab("calendar")} />
            <SidebarItem label="Performance Reports" active={activeTab === "reports"} icon={<BarChart3 className="w-4 h-4" />} onClick={() => setActiveTab("reports")} />

            <div className="pt-6 pb-1 text-[10px] text-slate-500 uppercase tracking-widest font-black px-4">
              AI Engines
            </div>
            <SidebarItem label="Ask Nimai AI" active={activeTab === "ai"} icon={<Sparkles className="w-4 h-4" />} onClick={() => setActiveTab("ai")} isSpecial />
            <SidebarItem label="DNA Settings" active={activeTab === "customizer"} icon={<Settings className="w-4 h-4" />} onClick={() => setActiveTab("customizer")} />
          </nav>
        </div>

        {/* WORKLOAD SUMMARY SLURRY IN FOOTER SIDEBAR */}
        <div className="p-6">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-xs text-slate-400 font-bold mb-2 flex items-center gap-1">
              <Waves className="w-3.5 h-3.5 text-cyan-400" /> Operational efficiency
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
              <div className="bg-cyan-400 w-[82%] h-full rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
            </div>
            <div className="text-[10px] mt-2 text-slate-400 font-medium">Core Utilization: 82%</div>
          </div>
        </div>
      </aside>

      {/* CORE DISPLAY WINDOW */}
      <main className="flex-1 h-screen overflow-y-auto z-10 relative flex flex-col">
        {/* HEADER BRAND BAR */}
        <header className="h-20 flex items-center justify-between px-8 bg-white/5 backdrop-blur-md border-b border-white/10">
          <div>
            <h1 className="text-lg font-bold tracking-tight uppercase">
              {activeTab === "dashboard" && "Dashboard Highlights"}
              {activeTab === "financials" && "Financial & Auditing Suite"}
              {activeTab === "clients" && "Brand Relations Panel"}
              {activeTab === "employees" && "Creative Specialist Roster"}
              {activeTab === "tasks" && "Operations Production Flow"}
              {activeTab === "calendar" && "Multi platform Content Roadmap"}
              {activeTab === "reports" && "Systems Analytics Quotient"}
              {activeTab === "customizer" && "Custom variable configurations"}
              {activeTab === "ai" && "Generative systems architect"}
            </h1>
            <p className="text-[11px] text-slate-400 capitalize">Nimai Digitalz OS • Operational Command</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-1.5">
              <div className="w-7 h-7 rounded-full border-2 border-[#020d1a] bg-slate-400 flex items-center justify-center font-bold text-[9px] text-[#020d1a]">R</div>
              <div className="w-7 h-7 rounded-full border-2 border-[#020d1a] bg-cyan-400 flex items-center justify-center font-bold text-[9px] text-[#020d1a]">P</div>
              <div className="w-7 h-7 rounded-full border-2 border-[#020d1a] bg-emerald-400 flex items-center justify-center font-bold text-[9px] text-[#020d1a]">S</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-3.5 py-1.5 bg-cyan-500 text-slate-950 rounded-lg text-xs font-black shadow-lg">FOUNDER ACTIVE</div>
              <button
                onClick={() => setCurrentUser(null)}
                className="p-1.5 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-350 hover:text-red-400 rounded-lg transition-all text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                title="Sign out of current admin session"
              >
                Sign Out
              </button>
            </div>
          </div>
        </header>

        {/* CONTAINER SCROLLING VIEWS */}
        <div className="p-8 flex-1 max-w-7xl w-full mx-auto pb-16">
          {renderPanel()}
        </div>
      </main>
    </div>
  );
}

interface SidebarItemProps {
  label: string;
  active: boolean;
  icon: React.ReactNode;
  onClick: () => void;
  isSpecial?: boolean;
}

function SidebarItem({ label, active, icon, onClick, isSpecial }: SidebarItemProps) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all border text-sm font-semibold ${
        active
          ? isSpecial
            ? "bg-cyan-500/10 text-cyan-400 border-cyan-400/35 shadow-[0_0_15px_rgba(34,211,238,0.15)]"
            : "bg-white/10 text-cyan-300 border-white/10 shadow-sm"
          : isSpecial
          ? "text-cyan-400 hover:bg-cyan-500/5 border-transparent"
          : "text-slate-400 hover:bg-white/5 border-transparent hover:text-slate-200"
      }`}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
}

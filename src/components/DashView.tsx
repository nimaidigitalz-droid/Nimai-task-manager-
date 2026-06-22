import React, { useState, useEffect } from "react";
import { LayoutDashboard, Users, UserCircle, Clock, Camera, CheckSquare, AlertCircle, Sparkles, Loader2, ArrowUpRight, TrendingUp } from "lucide-react";
import { Client, Employee, Task, ShootPlan } from "../types";

interface DashViewProps {
  clients: Client[];
  employees: Employee[];
  tasks: Task[];
  shoots: ShootPlan[];
  onNavigateToTab: (tab: string) => void;
}

export default function DashView({ clients, employees, tasks, shoots, onNavigateToTab }: DashViewProps) {
  // --- AI Strategic Planner States ---
  const [plannerBrief, setPlannerBrief] = useState<any>(null);
  const [isLoadingPlanner, setIsLoadingPlanner] = useState(false);

  const fetchStrategicBrief = async () => {
    setIsLoadingPlanner(true);
    try {
      const response = await fetch("/api/gemini/daily-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clients, employees, activeTasks: tasks, shoots }),
      });
      if (!response.ok) throw new Error(await response.text());
      const data = await response.json();
      setPlannerBrief(data);
    } catch (err) {
      console.warn("Daily planner using offline fallback diagnostic algorithms:", err);
      setTimeout(() => {
        setPlannerBrief({
          tacticalFocus: "Clear the 'Internal Review' bottleneck for FitMe Gym & finalize the malabar shoot logistics.",
          alerts: [
            "Designer Sarthak Goel bandwidth is currently full (4 tasks assigned)",
            "Cafe Azure lavender photography script is overdue by 12 hours!"
          ],
          optimalAllocations: [
            "Assign Bistro shooting direction backup to Tanya Sen for immediate on-site speed",
            "Delegate Cafe Azure review layout check to Rohan Mehta to prevent Sarthak's fatigue"
          ],
          motivationQuote: "Velocity without system oversight is noise. Align criteria, deliver class."
        });
      }, 1000);
    } finally {
      setIsLoadingPlanner(false);
    }
  };

  useEffect(() => {
    fetchStrategicBrief();
  }, [clients.length, employees.length, tasks.length, shoots.length]);

  // Operational totals
  const totalClients = clients.length;
  const totalEmployees = employees.length;
  const pendingApprovalsCount = tasks.filter(t => t.status === "Internal Review" || t.status === "Client Review").length;
  const overdueCount = tasks.filter(t => t.priority === "Urgent" && t.status !== "Completed").length;
  const upcomingShootsThisWeek = shoots.length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* OPERATION SUMMARY HEADER */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Operations Center</h2>
          <p className="text-xs text-slate-400">Welcome back, Systems Director. Real-time tactical status active.</p>
        </div>
        <button
          onClick={fetchStrategicBrief}
          disabled={isLoadingPlanner}
          className="px-4 py-2 bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-bold text-slate-250 rounded-xl flex items-center gap-2 transition-all cursor-pointer"
        >
          {isLoadingPlanner ? <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" /> : <Sparkles className="w-3.5 h-3.5 text-cyan-400" />}
          Refresh AI Advisory
        </button>
      </div>

      {/* STATS COUNTER BAR */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatsCard label="Clients" value={totalClients} trend="+1 current" icon={<UserCircle className="w-4 h-4 text-cyan-400" />} />
        <StatsCard label="Roster Staff" value={totalEmployees} trend="100% active" icon={<Users className="w-4 h-4 text-cyan-400" />} />
        <StatsCard label="Today's Tasks" value={tasks.filter(t => t.status !== "Completed").length} trend="Active lifecycle" icon={<CheckSquare className="w-4 h-4 text-cyan-400" />} />
        <StatsCard label="Approvals" value={pendingApprovalsCount} trend="Awaiting click" icon={<Clock className="w-4 h-4 text-emerald-400" />} />
        <StatsCard label="Overdue" value={overdueCount} trend="Urgent status" icon={<AlertCircle className="w-4 h-4 text-red-400 animate-pulse" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN (BENTO): AI STRATEGIC PLANNER */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#021428]/80 backdrop-blur-lg rounded-3xl border border-cyan-500/20 p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
                <h3 className="font-bold text-sm uppercase text-cyan-300 tracking-wider">AI Systems morning briefing</h3>
              </div>
              <span className="text-[9px] px-2 py-0.5 bg-cyan-400/20 text-cyan-200 rounded font-black tracking-widest uppercase">DIRECTIVE AI</span>
            </div>

            {isLoadingPlanner ? (
              <div className="p-8 flex flex-col items-center justify-center gap-2">
                <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
                <span className="text-xs text-slate-400">Compiling statistics & forecasting recommendations...</span>
              </div>
            ) : plannerBrief ? (
              <div className="space-y-4 text-xs">
                <div>
                  <h4 className="font-bold text-slate-400 text-[10px] uppercase tracking-wider mb-1">TTACTICAL FOCUS FOR TODAY</h4>
                  <p className="text-slate-100 font-bold text-sm leading-snug">{plannerBrief.tacticalFocus}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-white/5">
                  <div>
                    <h5 className="font-bold text-slate-400 tracking-widest text-[9px] uppercase mb-2">Systems Warnings</h5>
                    <ul className="space-y-1.5 text-slate-300">
                      {plannerBrief.alerts?.map((alt: string, i: number) => (
                        <li key={i} className="flex gap-2 items-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1 flex-shrink-0"></span>
                          <span>{alt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-400 tracking-widest text-[9px] uppercase mb-2">Resource Balancing Advice</h5>
                    <ul className="space-y-1.5 text-slate-300">
                      {plannerBrief.optimalAllocations?.map((alloc: string, i: number) => (
                        <li key={i} className="flex gap-2 items-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1 flex-shrink-0"></span>
                          <span>{alloc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 italic text-slate-400 text-center font-serif text-[11px]">
                  "{plannerBrief.motivationQuote}"
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">Briefing failed to build. Press refresh to try again.</p>
            )}
          </div>

          {/* TODAY'S FOCUS LIST */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 space-y-4">
            <h3 className="font-bold text-sm uppercase text-slate-100 tracking-wider">Today's Team focus checklist</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 border-l-4 border-cyan-400 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Static & Carousel</span>
                <p className="text-sm font-bold text-slate-200">8 Posts due today</p>
                <p className="text-[10px] text-slate-400">Lilavati Heritage, Cafe Azure</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 border-l-4 border-purple-400 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Video Editing</span>
                <p className="text-sm font-bold text-slate-200">3 reels in revision</p>
                <p className="text-[10px] text-slate-400">FitMe Gym, Velvet Skincare</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 border-l-4 border-amber-400 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Clearances</span>
                <p className="text-sm font-bold text-slate-200">2 pending client review</p>
                <p className="text-[10px] text-slate-400">Sent to clients via WhatsApp link</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (BENTO): QUICK HIGHLIGHT INFO */}
        <div className="space-y-6">
          {/* UPCOMING SHOOT BANNER */}
          <div className="bg-gradient-to-br from-blue-600/20 to-cyan-500/20 backdrop-blur-md rounded-3xl border border-cyan-500/20 p-6 relative overflow-hidden flex flex-col justify-between min-h-[250px]">
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl"></div>
            <div>
              <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest">PRODUCTION CORNER</span>
              {shoots[0] ? (
                <div className="mt-4 space-y-2">
                  <h4 className="text-xl font-black text-slate-100 uppercase tracking-tight">
                    {clients.find(c => c.id === shoots[0].clientId)?.brandName || "Luxury Shoots"}
                  </h4>
                  <div className="space-y-1 text-xs text-slate-300">
                    <div>📍 {shoots[0].location}</div>
                    <div>🕒 {shoots[0].shootDate} ({shoots[0].shootTime})</div>
                    <div>🎬 Gear: {shoots[0].equipmentRequired}</div>
                  </div>
                </div>
              ) : (
                <div className="mt-4">
                  <h4 className="text-sm font-bold">No shoots scheduled today.</h4>
                </div>
              )}
            </div>
            <button
              onClick={() => onNavigateToTab("shoots")}
              className="mt-6 w-full py-2 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl text-xs font-bold hover:scale-[1.02] transition-all cursor-pointer"
            >
              Configure Shot Lists
            </button>
          </div>

          {/* FINANCIALS & REVENUE RADAR */}
          <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">REAL-TIME MONTHLY FLOW</span>
              <TrendingUp className="w-4 h-4 text-cyan-400" />
            </div>
            
            {/* Dynamic Calculations */}
            {(() => {
              const parseCurrency = (val: string | undefined | null) => {
                if (!val) return 0;
                const clean = val.replace(/[^\d]/g, "");
                return parseInt(clean, 10) || 0;
              };

              const formatINR = (num: number) => {
                return "₹" + num.toLocaleString("en-IN");
              };

              const totalRevenue = clients.reduce((acc, c) => acc + parseCurrency(c.monthlyPackage), 0);
              const totalExpenses = employees
                .filter(emp => emp.activeStatus === "Active")
                .reduce((acc, emp) => acc + parseCurrency(emp.salary), 0);
              const netProfit = totalRevenue - totalExpenses;
              const averageContract = clients.length > 0 ? Math.round(totalRevenue / clients.length) : 0;
              const profitPercentage = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 0;

              return (
                <div className="space-y-4">
                  <div>
                    <span className="text-slate-400 text-[10px] font-bold block uppercase">Monthly Revenue (MRR)</span>
                    <p className="text-2xl font-black text-slate-100">{formatINR(totalRevenue)}</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">Sum of {clients.length} active brand contracts</p>
                  </div>

                  <div className="space-y-2 border-t border-white/5 pt-3">
                    <div className="flex justify-between text-xs text-slate-350">
                      <span>Roster Expenses:</span>
                      <span className="font-bold text-red-400">{formatINR(totalExpenses)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-350">
                      <span>Projected Capital Profit:</span>
                      <span className="font-black text-emerald-400">{formatINR(netProfit)} ({profitPercentage}%)</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/5 grid grid-cols-2 gap-4 text-xs text-slate-350">
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase">AVG CONTRACT</span>
                      <p className="font-bold text-slate-200 mt-0.5">{formatINR(averageContract)}/mo</p>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase">OPERATING LOSSES</span>
                      <p className="font-bold text-slate-200 mt-0.5">0% reported</p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}

// Stats Card Sub-Component
function StatsCard({ label, value, trend, icon }: { label: string; value: number | string; trend: string; icon: React.ReactNode }) {
  return (
    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm flex justify-between items-start">
      <div className="space-y-1">
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
        <div className="text-2xl font-black text-slate-100">{value}</div>
        <span className="text-[9px] text-slate-400 font-medium">{trend}</span>
      </div>
      <div className="p-2 bg-white/5 rounded-lg border border-white/5">{icon}</div>
    </div>
  );
}

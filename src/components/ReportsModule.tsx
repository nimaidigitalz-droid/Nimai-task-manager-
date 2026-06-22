import React from "react";
import { BarChart3, TrendingUp, CheckCircle, Activity, Award, CheckSquare, Target } from "lucide-react";
import { Client, Employee, Task, ContentCalendarItem } from "../types";

interface ReportsModuleProps {
  tasks: Task[];
  clients: Client[];
  employees: Employee[];
  contentCalendar: ContentCalendarItem[];
}

export default function ReportsModule({ tasks, clients, employees, contentCalendar }: ReportsModuleProps) {
  // Compute global figures
  const completedTasks = tasks.filter(t => t.status === "Completed" || t.status === "Approved").length;
  const totalTasks = tasks.length || 1;
  const completedRatio = Math.round((completedTasks / totalTasks) * 100);

  const postsDelivered = contentCalendar.filter(c => c.postingStatus === "Posted").length;
  const postsScheduled = contentCalendar.filter(c => c.postingStatus === "Scheduled").length;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER BANNER */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-cyan-400" /> Operational Metrics & Production Analytics
        </h2>
        <p className="text-xs text-slate-400">
          Conduct workflow latency checks, evaluate roster efficiency quotas, and trace content output vectors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard label="Task Success Rate" value={`${completedRatio}%`} subtext={`${completedTasks} of ${totalTasks} finalized`} icon={<CheckSquare className="w-4 h-4 text-cyan-400" />} />
        <MetricCard label="Social Posts Delivered" value={postsDelivered} subtext="LTD Published posts" icon={<Activity className="w-4 h-4 text-emerald-400" />} />
        <MetricCard label="Social Posts Scheduled" value={postsScheduled} subtext="Pending publishing slots" icon={<TrendingUp className="w-4 h-4 text-purple-400" />} />
        <MetricCard label="Peak Operational Load" value="82%" subtext="Average staff capacity used" icon={<Target className="w-4 h-4 text-cyan-400" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CLIENT WORK QUOTA PROGRESS BAR CHART */}
        <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4">
          <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-cyan-400" /> Deliverables Fulfillment Quota by Brand client
          </h3>
          <p className="text-xs text-slate-400">Assesses current active tasks versus monthly quota limits.</p>

          <div className="space-y-3 pt-2">
            {clients.map(c => {
              const clientTasks = tasks.filter(t => t.clientId === c.id);
              const done = clientTasks.filter(t => t.status === "Completed" || t.status === "Approved").length;
              const quota = c.monthlyDeliverables || 10;
              const ratio = Math.round((done / quota) * 100);

              return (
                <div key={c.id} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-slate-300">
                    <span>{c.brandName}</span>
                    <span className="font-bold text-cyan-300">{done} / {quota} ({ratio}%)</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-400 h-full rounded-full transition-all duration-350" style={{ width: `${Math.min(100, ratio)}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* TEAM LEAD QUALITY ASSESSMENT SCORECARD */}
        <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4">
          <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-cyan-400" /> Specialist Performance SLA Evaluation
          </h3>
          <p className="text-xs text-slate-400">Assesses specialist SLA delivery latency score coordinates.</p>

          <div className="space-y-3 pt-2">
            {employees.map(emp => (
              <div key={emp.id} className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-slate-300">
                  <span>{emp.name} ({emp.role.split(" ")[0]})</span>
                  <span className="font-bold text-emerald-400">{emp.performanceScore}% efficiency</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full rounded-full transition-all duration-350" style={{ width: `${emp.performanceScore || 80}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Sub component for Metrics
function MetricCard({ label, value, subtext, icon }: { label: string; value: string | number; subtext: string; icon: React.ReactNode }) {
  return (
    <div className="p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-1 text-xs">
      <div className="flex justify-between items-start">
        <span className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">{label}</span>
        <div className="p-1 bg-white/5 rounded border border-white/5">{icon}</div>
      </div>
      <div className="text-2xl font-black text-slate-100">{value}</div>
      <p className="text-[10px] text-slate-400 font-medium">{subtext}</p>
    </div>
  );
}

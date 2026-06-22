import React, { useState } from "react";
import { Users, Plus, Trash2, Sliders, Check, HelpCircle, Activity } from "lucide-react";
import { Employee, EmployeeRole, CustomizationSettings } from "../types";

interface RosterModuleProps {
  employees: Employee[];
  customSettings: CustomizationSettings;
  onAddEmployee: (newEmployee: Employee) => void;
  onDeleteEmployee: (id: string) => void;
}

export default function RosterModule({ employees, customSettings, onAddEmployee, onDeleteEmployee }: RosterModuleProps) {
  const [showForm, setShowForm] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [role, setRole] = useState(customSettings.employeeRoles[0] || "Graphic Designer");
  const [department, setDepartment] = useState("Creative Team");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [skillsCsv, setSkillsCsv] = useState("Adobe CC, Figma Layouts");
  const [workCapacity, setWorkCapacity] = useState(8);
  const [salary, setSalary] = useState("₹1,20,000/mo");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const skills = skillsCsv.split(",").map(s => s.trim()).filter(Boolean);
    const newEmployee: Employee = {
      id: `e-${Date.now()}`,
      name,
      role,
      department,
      phone,
      email,
      skillSet: skills,
      workCapacityPerDay: workCapacity,
      joiningDate: new Date().toISOString().split("T")[0],
      salary,
      activeStatus: "Active",
      performanceScore: 90,
      leaveAvailability: "Available",
    };

    onAddEmployee(newEmployee);
    setShowForm(false);
    setName("");
    setPhone("");
    setEmail("");
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" /> Roster Management
          </h2>
          <p className="text-xs text-slate-400">
            Define daily bandwidth budgets, assess specialist skills vectors, and update salaries.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer transition-all"
        >
          <Plus className="w-4 h-4" /> Recruit Specialist
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4 text-xs">
          <h3 className="font-bold text-sm text-cyan-400 font-sans">Recruitment intake file</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Employee Full Name</label>
              <input required type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-100" placeholder="e.g. Sarthak Goel" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Core Assigned Role</label>
              <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-300" value={role} onChange={(e) => setRole(e.target.value)}>
                {customSettings.employeeRoles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Staff Department</label>
              <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-100" placeholder="Creative/Paid Acquisition" value={department} onChange={(e) => setDepartment(e.target.value)} />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Specialist Email</label>
              <input type="email" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-101" placeholder="sarthak@agency.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Contact Number</label>
              <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-101" placeholder="+91 99000 ..." value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Compensation Package</label>
              <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-101" value={salary} onChange={(e) => setSalary(e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Skills Vectors (comma-separated)</label>
              <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-101" placeholder="Adobe illustrator, motion tracks" value={skillsCsv} onChange={(e) => setSkillsCsv(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Daily SLA Budget (Hours)</label>
              <input type="number" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-101" value={workCapacity} onChange={(e) => setWorkCapacity(Number(e.target.value))} />
            </div>
          </div>

          <button type="submit" className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg uppercase transition-all">
            Lock Recruitment File
          </button>
        </form>
      )}

      {/* ROSTER LISTING */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map(emp => (
          <div key={emp.id} className="p-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4 hover:border-cyan-400/20 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-slate-100 text-base">{emp.name}</h4>
                  <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider mt-0.5">{emp.role}</p>
                </div>
                <button
                  onClick={() => onDeleteEmployee(emp.id)}
                  className="p-1 hover:bg-red-500/10 text-red-400 rounded cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-[11px] text-slate-300 space-y-1 border-t border-white/5 pt-2">
                <div><span className="font-bold text-slate-400">Department:</span> {emp.department}</div>
                <div><span className="font-bold text-slate-400">Hourly SLA:</span> {emp.workCapacityPerDay} Hours/Day</div>
                <div><span className="font-bold text-slate-400">Salary:</span> {emp.salary}</div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {emp.skillSet?.map((sk, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-white/5 rounded text-[8px] text-slate-300 uppercase tracking-widest font-semibold border border-white/5">{sk}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-400">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>{emp.activeStatus}</span>
              </div>
              <div className="font-bold text-cyan-300">Efficiency Index: {emp.performanceScore}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

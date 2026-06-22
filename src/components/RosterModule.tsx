import React, { useState } from "react";
import { Users, Plus, Trash2, Sliders, Check, HelpCircle, Activity, Edit2 } from "lucide-react";
import { Employee, EmployeeRole, CustomizationSettings } from "../types";

interface RosterModuleProps {
  employees: Employee[];
  customSettings: CustomizationSettings;
  onAddEmployee: (newEmployee: Employee) => void;
  onUpdateEmployee: (ue: Employee) => void;
  onDeleteEmployee: (id: string) => void;
}

export default function RosterModule({ employees, customSettings, onAddEmployee, onUpdateEmployee, onDeleteEmployee }: RosterModuleProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingEmployeeId, setEditingEmployeeId] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [role, setRole] = useState(customSettings.employeeRoles[0] || "Graphic Designer");
  const [department, setDepartment] = useState("Creative Team");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [skillsCsv, setSkillsCsv] = useState("Adobe CC, Figma Layouts");
  const [workCapacity, setWorkCapacity] = useState(8);
  const [salary, setSalary] = useState("₹1,20,000/mo");
  const [activeStatus, setActiveStatus] = useState<"Active" | "Inactive">("Active");
  const [performanceScore, setPerformanceScore] = useState(90);
  const [leaveAvailability, setLeaveAvailability] = useState("Available");
  const [password, setPassword] = useState("Nimai@123");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const skills = skillsCsv.split(",").map(s => s.trim()).filter(Boolean);

    if (editingEmployeeId) {
      const updatedEmployee: Employee = {
        id: editingEmployeeId,
        name,
        role,
        department,
        phone,
        email,
        skillSet: skills,
        workCapacityPerDay: workCapacity,
        joiningDate: employees.find(emp => emp.id === editingEmployeeId)?.joiningDate || new Date().toISOString().split("T")[0],
        salary,
        activeStatus,
        performanceScore,
        leaveAvailability,
        password: password.trim() || "Nimai@123"
      };
      onUpdateEmployee(updatedEmployee);
      setEditingEmployeeId(null);
      setShowForm(false);
    } else {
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
        password: password.trim() || "Nimai@123"
      };
      onAddEmployee(newEmployee);
      setShowForm(false);
    }

    // Reset Form
    setName("");
    setPhone("");
    setEmail("");
    setSkillsCsv("Adobe CC, Figma Layouts");
    setWorkCapacity(8);
    setSalary("₹1,20,000/mo");
    setDepartment("Creative Team");
    setPassword("Nimai@123");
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
          onClick={() => {
            setEditingEmployeeId(null);
            setName("");
            setPhone("");
            setEmail("");
            setSkillsCsv("Adobe CC, Figma Layouts");
            setWorkCapacity(8);
            setSalary("₹1,20,000/mo");
            setDepartment("Creative Team");
            setActiveStatus("Active");
            setPerformanceScore(90);
            setLeaveAvailability("Available");
            setShowForm(!showForm);
          }}
          className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer transition-all"
        >
          <Plus className="w-4 h-4" /> Recruit Specialist
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4 text-xs">
          <h3 className="font-bold text-sm text-cyan-400 font-sans">
            {editingEmployeeId ? `✏ Edit Specialist: ${name}` : "Recruitment intake file"}
          </h3>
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
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Portal Access Password</label>
              <input type="text" className="w-full bg-slate-900 border border-cyan-500/35 rounded-lg p-2 text-cyan-300 placeholder:text-slate-550" placeholder="e.g. Nimai@123" value={password} onChange={(e) => setPassword(e.target.value)} />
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

          {editingEmployeeId && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5 pt-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-300">Active Status</label>
                <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-300" value={activeStatus} onChange={(e) => setActiveStatus(e.target.value as any)}>
                  <option value="Active">Active Status (Factored in expenses)</option>
                  <option value="Inactive">Inactive Status (Excluded from expenses)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-300">Availability / Leave Status</label>
                <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-300" value={leaveAvailability} onChange={(e) => setLeaveAvailability(e.target.value)}>
                  <option value="Available">Available</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Available Part-time">Available Part-time</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-300">SLA Efficiency Score (0-100%)</label>
                <input type="number" min="0" max="100" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-101" value={performanceScore} onChange={(e) => setPerformanceScore(Number(e.target.value))} />
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button type="submit" className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg uppercase transition-all cursor-pointer">
              {editingEmployeeId ? "Save Specialist Changes" : "Lock Recruitment File"}
            </button>
            {editingEmployeeId && (
              <button
                type="button"
                onClick={() => {
                  setEditingEmployeeId(null);
                  setShowForm(false);
                }}
                className="px-6 py-2.5 bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg text-slate-300 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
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
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setEditingEmployeeId(emp.id);
                      setName(emp.name);
                      setRole(emp.role);
                      setDepartment(emp.department);
                      setPhone(emp.phone || "");
                      setEmail(emp.email || "");
                      setSkillsCsv(emp.skillSet?.join(", ") || "");
                      setWorkCapacity(emp.workCapacityPerDay || 8);
                      setSalary(emp.salary || "");
                      setActiveStatus(emp.activeStatus || "Active");
                      setPerformanceScore(emp.performanceScore || 90);
                      setLeaveAvailability(emp.leaveAvailability || "Available");
                      setPassword(emp.password || "Nimai@123");
                      setShowForm(true);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="p-1 hover:bg-cyan-500/15 text-cyan-400 hover:text-cyan-300 rounded cursor-pointer"
                    title="Edit specialist details & compensation"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteEmployee(emp.id)}
                    className="p-1 hover:bg-red-500/10 text-red-400 hover:text-red-300 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-[11px] text-slate-300 space-y-1 border-t border-white/5 pt-2">
                <div><span className="font-bold text-slate-400">Department:</span> {emp.department}</div>
                <div><span className="font-bold text-slate-400">Login Email:</span> <span className="font-mono text-cyan-300">{emp.email || "n/a"}</span></div>
                <div><span className="font-bold text-slate-400">Login Key:</span> <span className="font-mono text-amber-300 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">{emp.password || "Nimai@123"}</span></div>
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
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${emp.activeStatus === "Active" ? "bg-emerald-500 animate-pulse" : "bg-red-500/70"}`}></span>
                <span className={`font-medium ${emp.activeStatus === "Active" ? "text-emerald-400" : "text-slate-400"}`}>{emp.activeStatus}</span>
              </div>
              <div className="font-bold text-cyan-300">Efficiency Index: {emp.performanceScore}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

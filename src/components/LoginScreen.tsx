import React, { useState } from "react";
import { Mail, Lock, ShieldAlert, Sparkles, UserCheck, Waves, ArrowRight, Star } from "lucide-react";
import { Employee } from "../types";

interface LoginScreenProps {
  employees: Employee[];
  onLogin: (employee: Employee | { id: string; name: string; role: string; email: string }) => void;
}

export default function LoginScreen({ employees, onLogin }: LoginScreenProps) {
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [errorText, setErrorText] = useState("");
  const [showQuickLogin, setShowQuickLogin] = useState(true);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!emailInput.trim() || !passwordInput.trim()) {
      setErrorText("Please enter both email and password.");
      return;
    }

    const inputEmailLower = emailInput.trim().toLowerCase();
    const inputPassword = passwordInput.trim();

    // Specific administrator credentials
    if (inputEmailLower === "kp7450643@gmail.com" && inputPassword === "krimi1234") {
      const adminEmp = employees.find(emp => emp.role === "Founder/Admin") || {
        id: "e-1",
        name: "Admin User",
        role: "Founder/Admin",
        email: "kp7450643@gmail.com",
        department: "Executive Management",
        phone: "+91 99990 88880",
        skillSet: ["Agency Strategy", "Creative Management"],
        workCapacityPerDay: 10,
        joiningDate: "2024-01-01",
        salary: "₹5,00,000/mo",
        activeStatus: "Active" as const
      };
      
      onLogin({
        ...adminEmp,
        email: "kp7450643@gmail.com",
        name: "Admin User",
        role: "Founder/Admin"
      });
      return;
    }

    // Standard simple agency authentication password
    const validatedPassword = passwordInput.trim() === "nimai123";

    if (!validatedPassword) {
      setErrorText("Invalid security code. Hint: Use 'nimai123' for staff, or correct password for admin.");
      return;
    }

    // Find custom employee email
    const foundEmployee = employees.find(
      (emp) => emp.email.toLowerCase() === inputEmailLower
    );

    if (foundEmployee) {
      onLogin(foundEmployee);
    } else if (inputEmailLower === "admin@nimaidigitalz.com" || inputEmailLower === "rahul@nimaidigitalz.com") {
      // Find or fallback to Rahul (Founder/Admin)
      const adminEmp = employees.find(emp => emp.role === "Founder/Admin") || {
        id: "e-1",
        name: "Rahul Sharma",
        role: "Founder/Admin",
        email: "rahul@nimaidigitalz.com",
        department: "Executive Management",
        phone: "+91 99990 88880",
        skillSet: ["Agency Strategy"],
        workCapacityPerDay: 10,
        joiningDate: "2024-01-01",
        salary: "₹5,00,000/mo",
        activeStatus: "Active" as const
      };
      onLogin(adminEmp);
    } else {
      setErrorText("No active specialist registered with this email address.");
    }
  };

  const handleQuickSelect = (emp: Employee) => {
    setEmailInput(emp.email);
    setPasswordInput("nimai123");
    onLogin(emp);
  };

  return (
    <div id="login-container" className="min-h-screen bg-[#020d1a] text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* OCEAN GRADIENT GLOW ORBS */}
      <div className="absolute inset-0 pointer-events-none opacity-45 overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-600 rounded-full blur-[180px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-800 rounded-full blur-[180px]"></div>
      </div>

      <div className="w-full max-w-4xl z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch my-auto">
        
        {/* BRAND PROMOTION LEFT BOX */}
        <div className="md:col-span-5 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-xl pointer-events-none"></div>
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-cyan-400 rounded-2xl shadow-[0_0_20px_rgba(34,211,238,0.4)] flex items-center justify-center text-[#020d1a] font-bold text-2xl">
                🌊
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  NIMAI <span className="text-cyan-400">OS</span>
                </h1>
                <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">
                  Enterprise Agency HQ
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <h2 className="text-xl font-black text-slate-100 leading-tight">
                Role-Based Employee Portal
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Welcome back to Nimai Digitalz. Access your customized tactical workspace tailored to your specific creative SLA, check off deliverables, and manage brand campaigns.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="p-3 bg-cyan-950/30 rounded-2xl border border-cyan-500/20 space-y-2 text-xs text-cyan-200">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <Star className="w-3.5 h-3.5" />
                <span>Super Admin Credentials</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-300">
                Email: <span className="text-cyan-400 font-mono font-bold">kp7450643@gmail.com</span><br />
                Password: <span className="text-cyan-400 font-mono font-bold">krimi1234</span>
              </p>
            </div>

            <div className="text-[10px] text-slate-500 flex items-center gap-1">
              <Waves className="w-3 h-3 text-cyan-500" />
              <span>SLA Target: 100% On-Time Delivery</span>
            </div>
          </div>
        </div>

        {/* LOG IN FORM AND QUICK DIRECTORY RIGHT BOX */}
        <div className="md:col-span-7 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl flex flex-col justify-between space-y-6">
          
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <button
              onClick={() => setShowQuickLogin(true)}
              className={`pb-1 text-sm font-bold border-b-2 transition-all ${
                showQuickLogin ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400"
              }`}
            >
              Roster Staff Directory (Quick Login)
            </button>
            <button
              onClick={() => setShowQuickLogin(false)}
              className={`pb-1 text-sm font-bold border-b-2 transition-all ${
                !showQuickLogin ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400"
              }`}
            >
              Manual Key Entry
            </button>
          </div>

          {showQuickLogin ? (
            <div className="space-y-4 flex-1">
              <div className="flex justify-between items-center">
                <p className="text-xs text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4" /> Choose Employee Identity
                </p>
                <span className="text-[10px] text-slate-500 font-bold bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                  Demo Credentials Handled
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                {employees.map((emp) => {
                  const isAdmin = emp.role === "Founder/Admin";
                  return (
                    <div
                      key={emp.id}
                      onClick={() => handleQuickSelect(emp)}
                      className={`p-3 bg-white/5 border rounded-xl hover:bg-white/10 hover:border-cyan-400/30 transition-all cursor-pointer flex items-center gap-3 relative overflow-hidden group ${
                        isAdmin ? "border-cyan-500/30 bg-cyan-950/20" : "border-white/5"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs text-slate-950 ${
                        isAdmin ? "bg-cyan-400" : "bg-emerald-400"
                      }`}>
                        {emp.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="font-bold text-xs text-slate-100 group-hover:text-cyan-400 transition-colors truncate">
                          {emp.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 truncate">{emp.role}</p>
                      </div>
                      <div className="absolute right-2 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <form onSubmit={handleManualSubmit} className="space-y-4 flex-1 justify-center flex flex-col">
              <div className="space-y-2">
                <label className="text-xs text-slate-300 font-black uppercase tracking-wider">Employee / Admin Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="email"
                    required
                    className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-cyan-500/40"
                    placeholder="e.g. kp7450643@gmail.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="text-slate-300 font-bold uppercase tracking-wider">Access Security Code / Password</label>
                  <span className="text-[10px] text-slate-400 italic">Hint: 'krimi1234' for Admin or 'nimai123' for staff</span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    required
                    className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-cyan-500/40"
                    placeholder="Enter password (e.g. krimi1234)"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                  />
                </div>
              </div>

              {errorText && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-xs text-red-400 rounded-xl flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                  <span>{errorText}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-cyan-500 hover:bg-cyan-405 text-slate-950 font-black rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-2"
              >
                Launch Workplace Portal <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>
            </form>
          )}

          <div className="border-t border-white/5 pt-4 text-center">
            <span className="text-[10px] text-slate-500 font-semibold uppercase">
              🔒 SSL Secured • encrypted workspace sessions
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}

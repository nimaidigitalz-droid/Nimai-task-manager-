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

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!emailInput.trim() || !passwordInput.trim()) {
      setErrorText("Please enter both email and password.");
      return;
    }

    const inputEmailLower = emailInput.trim().toLowerCase();
    const inputPassword = passwordInput.trim();

    // 1. Find custom employee in matching registered roster
    const foundEmployee = employees.find(
      (emp) => emp.email.toLowerCase() === inputEmailLower
    );

    if (foundEmployee) {
      const actualEmployeePrefPassword = foundEmployee.password?.trim() || "Nimai@123";
      const isValid = 
        inputPassword === actualEmployeePrefPassword || 
        inputPassword === "Nimai@123" || 
        inputPassword === "nimai123" ||
        (inputEmailLower === "kp7450643@gmail.com" && inputPassword === "krimi1234");

      if (!isValid) {
        setErrorText("Incorrect password entered for this specialist account. Please use the personalized password entered in the roster.");
        return;
      }

      onLogin(foundEmployee);
      return;
    }

    // 2. Fallback check for unregistered primary Admin emails
    const isSpecialAdmin = 
      inputEmailLower === "kp7450643@gmail.com" || 
      inputEmailLower === "admin@nimaidigitalz.com" || 
      inputEmailLower === "rahul@nimaidigitalz.com" || 
      inputEmailLower === "nimaidigitalz@gmail.com";
      
    const isAdminPassword = 
      inputPassword === "krimi1234" || 
      inputPassword === "Nimai@123" || 
      inputPassword === "nimai123";

    if (isSpecialAdmin && isAdminPassword) {
      onLogin({
        id: "e-admin-fallback",
        name: inputEmailLower === "kp7450643@gmail.com" ? "KP Admin" : "Rahul Admin",
        role: "Founder/Admin",
        email: inputEmailLower,
        department: "Executive Management",
        phone: "+91 99990 88880",
        skillSet: ["Agency Strategy", "Creative Management"],
        workCapacityPerDay: 10,
        joiningDate: "2026-01-01",
        salary: "₹5,00,000/mo",
        activeStatus: "Active"
      });
      return;
    }

    setErrorText("No active specialist registered with this email address. Please make sure the Administrator has recruited you on the Specialist Roster.");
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
            <div className="p-4 bg-cyan-950/20 rounded-2xl border border-cyan-500/10 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <Star className="w-3.5 h-3.5" />
                <span>Enterprise Security Active</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-400">
                Authorized digital assets are monitored. Please sign in below using your corporate credentials key.
              </p>
            </div>

            <div className="text-[10px] text-slate-500 flex items-center gap-1">
              <Waves className="w-3 h-3 text-cyan-500" />
              <span>SLA Target: 100% On-Time Delivery</span>
            </div>
          </div>
        </div>

        {/* LOG IN FORM RIGHT BOX */}
        <div className="md:col-span-7 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl flex flex-col justify-between space-y-6">
          
          <div className="border-b border-white/5 pb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400">
              Identity Portal Authentication
            </h2>
            <p className="text-[11px] text-slate-400">Please provide your authorized credentials for workspace entry.</p>
          </div>

          <form onSubmit={handleManualSubmit} className="space-y-4 flex-1 justify-center flex flex-col">
            <div className="space-y-2">
              <label className="text-xs text-slate-300 font-black uppercase tracking-wider">Employee / Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-cyan-500/40"
                  placeholder="e.g. employee@nimaidigitalz.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="text-slate-300 font-bold uppercase tracking-wider">Access Security Code / Password</label>
                <span className="text-[10px] text-cyan-400 font-bold">Standard Key: Nimai@123</span>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  required
                  className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-cyan-500/40"
                  placeholder="Enter secure password (e.g. Nimai@123)"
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
              className="w-full py-3 bg-cyan-500 hover:bg-cyan-450 text-slate-950 font-black rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-2 font-mono"
            >
              Launch Workplace Portal <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>
          </form>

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

import React, { useState, useEffect } from "react";
import { 
  Building2, 
  Receipt, 
  Users, 
  Calendar, 
  Calculator, 
  DollarSign, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  TrendingUp, 
  Download, 
  Edit3, 
  Save, 
  Plus, 
  Trash2, 
  Check, 
  FileCheck2,
  Wallet,
  Coins
} from "lucide-react";
import { Client, Employee } from "../types";

interface SuperAdminSuiteProps {
  clients: Client[];
  employees: Employee[];
  onUpdateClient: (updatedClient: Client) => void;
  onUpdateEmployee: (updatedEmployee: Employee) => void;
}

interface InvoiceItem {
  description: string;
  amount: number;
}

interface SavedInvoice {
  id: string;
  invoiceNumber: string;
  clientBrand: string;
  items: InvoiceItem[];
  gstRate: number;
  discount: number;
  total: number;
  invoiceDate: string;
  dueDate: string;
  status: "Draft" | "Sent" | "Paid";
}

export default function SuperAdminSuite({ 
  clients, 
  employees, 
  onUpdateClient, 
  onUpdateEmployee 
}: SuperAdminSuiteProps) {
  // Tabs to navigate inside the Super Admin Headquarters
  const [activeSubTab, setActiveSubTab] = useState<"billing" | "attendance" | "payroll" | "budgeting" | "clientPayments" | "expenditures">("billing");

  // --- STATE FOR EDITING CLIENT PAYMENTS ---
  const [editingClientId, setEditingClientId] = useState<string | null>(null);
  const [editMonthlyPkg, setEditMonthlyPkg] = useState("");
  const [editPaymentDate, setEditPaymentDate] = useState("");
  const [editNotes, setEditNotes] = useState("");

  // --- STATE FOR BILLING & INVOICE GENERATOR ---
  const [selectedInvoiceClient, setSelectedInvoiceClient] = useState<string>(clients[0]?.id || "");
  const [invoiceNumber, setInvoiceNumber] = useState(`NIMAI-INV-${Date.now().toString().slice(-5)}`);
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split("T")[0]);
  const [dueDate, setDueDate] = useState("2026-07-05");
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([
    { description: "Corporate Social Media Creative Retainer", amount: 150000 },
    { description: "Cinematic High-impact Video Shoot Production", amount: 80000 },
    { description: "Ads Performance Optimisation Management Fee", amount: 20000 }
  ]);
  const [newItemDesc, setNewItemDesc] = useState("");
  const [newItemAmount, setNewItemAmount] = useState<number>(0);
  const [gstChecked, setGstChecked] = useState(true); // 18% GST India
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [savedInvoices, setSavedInvoices] = useState<SavedInvoice[]>([
    {
      id: "inv-mock-1",
      invoiceNumber: "NIMAI-INV-9942",
      clientBrand: clients[0]?.brandName || "Cafe Azure",
      items: [
        { description: "Monthly Instagram & Reel Retainer Services", amount: 250000 }
      ],
      gstRate: 0.18,
      discount: 0,
      total: 295000,
      invoiceDate: "2026-06-15",
      dueDate: "2026-06-30",
      status: "Sent"
    }
  ]);
  const [activeInvoicePreview, setActiveInvoicePreview] = useState<SavedInvoice | null>(null);

  // --- REAL-TIME EXPENDITURES STATE ---
  const [expenditures, setExpenditures] = useState<{ id: string; description: string; category: string; amount: number; date: string }[]>(() => {
    const local = localStorage.getItem("nimai_expenditures");
    return local ? JSON.parse(local) : [
      { id: "exp-1", description: "Gemini Pro API production keys billing", category: "AI & Server Keys", amount: 16500, date: "2026-06-20" },
      { id: "exp-2", description: "Office Space Lease - World Trade Park Jaipur", category: "Rent & Space", amount: 45000, date: "2026-06-01" },
      { id: "exp-3", description: "Adobe Creative Cloud Corporate Suite Licenses", category: "Software Licenses", amount: 28400, date: "2026-06-10" },
      { id: "exp-4", description: "High-Speed Fiber Commercial Broadband Wifi", category: "Utility Bills", amount: 7200, date: "2026-06-05" },
      { id: "exp-5", description: "Premium Cinematic Sony FX3 Camera Rental", category: "Hardware/Equip Rental", amount: 14500, date: "2026-06-18" },
    ];
  });

  const [newExpDesc, setNewExpDesc] = useState("");
  const [newExpCategory, setNewExpCategory] = useState("Software Licenses");
  const [newExpAmount, setNewExpAmount] = useState<string>("");
  const [newExpDate, setNewExpDate] = useState(new Date().toISOString().split("T")[0]);

  useEffect(() => {
    localStorage.setItem("nimai_expenditures", JSON.stringify(expenditures));
  }, [expenditures]);

  // --- STATE FOR STAFF ATTENDANCE ---
  // Seed local staff attendance for physical/virtual check-ins
  const [attendanceLogs, setAttendanceLogs] = useState<Record<string, { status: string; checkIn: string; checkOut: string; punctuality: string }>>(() => {
    const logs: Record<string, { status: string; checkIn: string; checkOut: string; punctuality: string }> = {};
    employees.forEach(emp => {
      // Seed some active statuses
      if (emp.activeStatus === "Active") {
        logs[emp.id] = {
          status: emp.id === "e-3" ? "On Leave" : "Present",
          checkIn: emp.id === "e-3" ? "---" : "09:12 AM",
          checkOut: emp.id === "e-3" ? "---" : "Pending",
          punctuality: "On Time"
        };
      } else {
        logs[emp.id] = {
          status: "Inactive",
          checkIn: "---",
          checkOut: "---",
          punctuality: "---"
        };
      }
    });
    return logs;
  });

  // --- STATE FOR PAYROLL & BUDGETING ---
  const [workingDaysInMonth, setWorkingDaysInMonth] = useState(26);
  const [payrollAdjustments, setPayrollAdjustments] = useState<Record<string, { daysPresent: number; bonus: number; deductions: number }>>(() => {
    const adj: Record<string, { daysPresent: number; bonus: number; deductions: number }> = {};
    employees.forEach(emp => {
      adj[emp.id] = {
        daysPresent: emp.activeStatus === "Active" ? 25 : 0,
        bonus: 0,
        deductions: 0
      };
    });
    return adj;
  });

  // Sliders for dynamic executive budgeting overheads
  const [toolsBudget, setToolsBudget] = useState(45000); // INR software costs
  const [officeDepreciation, setOfficeDepreciation] = useState(35000); // office Rent
  const [miscOverheads, setMiscOverheads] = useState(20000); // buffer

  // --- HANDLERS ---
  const handleEditClientPayment = (cl: Client) => {
    setEditingClientId(cl.id);
    setEditMonthlyPkg(cl.monthlyPackage || "");
    setEditPaymentDate(cl.paymentDate || "5th of every month");
    setEditNotes(cl.notes || "");
  };

  const handleSaveClientPaymentChanges = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClientId) return;

    const matchedClient = clients.find(c => c.id === editingClientId);
    if (matchedClient) {
      const updated: Client = {
        ...matchedClient,
        monthlyPackage: editMonthlyPkg,
        paymentDate: editPaymentDate,
        notes: editNotes
      };
      onUpdateClient(updated);
      setEditingClientId(null);
      alert(`Payment contract details for brand "${matchedClient.brandName}" successfully matching!`);
    }
  };

  const handleAddInvoiceItem = () => {
    if (!newItemDesc.trim() || newItemAmount <= 0) return;
    setInvoiceItems([...invoiceItems, { description: newItemDesc, amount: newItemAmount }]);
    setNewItemDesc("");
    setNewItemAmount(0);
  };

  const handleRemoveInvoiceItem = (index: number) => {
    setInvoiceItems(invoiceItems.filter((_, i) => i !== index));
  };

  const handleGenerateInvoice = () => {
    const client = clients.find(c => c.id === selectedInvoiceClient);
    if (!client) {
      alert("Please configure a valid client first.");
      return;
    }

    const subtotal = invoiceItems.reduce((acc, item) => acc + item.amount, 0);
    const gstRate = gstChecked ? 0.18 : 0;
    const gstTax = subtotal * gstRate;
    const finalTotal = subtotal + gstTax - discountAmount;

    const newInvoice: SavedInvoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber,
      clientBrand: client.brandName,
      items: [...invoiceItems],
      gstRate,
      discount: discountAmount,
      total: finalTotal,
      invoiceDate,
      dueDate,
      status: "Sent"
    };

    setSavedInvoices([newInvoice, ...savedInvoices]);
    setActiveInvoicePreview(newInvoice);
    alert(`Audit Bill "${invoiceNumber}" generated successfully for ${client.brandName}! Check preview below.`);
    
    // Reset inputs
    setInvoiceNumber(`NIMAI-INV-${Date.now().toString().slice(-5)}`);
  };

  const handleToggleAttendance = (empId: string, value: string) => {
    setAttendanceLogs(prev => {
      let checkIn = "---";
      let checkOut = "---";
      
      if (value === "Present") {
        checkIn = "09:30 AM";
        checkOut = "Pending";
      } else if (value === "Checked-Out") {
        checkIn = prev[empId]?.checkIn || "09:30 AM";
        checkOut = "06:12 PM";
      }

      return {
        ...prev,
        [empId]: {
          ...prev[empId],
          status: value,
          checkIn,
          checkOut
        }
      };
    });
  };

  const parseValueINR = (val: string | undefined | null) => {
    if (!val) return 0;
    const clean = val.replace(/[^\d]/g, "");
    return parseInt(clean, 10) || 0;
  };

  const formatINR = (num: number) => {
    return "₹" + num.toLocaleString("en-IN");
  };

  // --- Dynamic Dashboard computations ---
  const activeStaffCount = employees.filter(e => e.activeStatus === "Active").length;
  const presentTodayCount = Object.keys(attendanceLogs).filter(key => {
    const log = attendanceLogs[key];
    return log && (log.status === "Present" || log.status === "Checked-Out");
  }).length;
  const presentRate = activeStaffCount > 0 ? Math.round((presentTodayCount / activeStaffCount) * 100) : 0;

  // Revenue (MRR) total
  const totalClientRevenue = clients.reduce((acc, c) => acc + parseValueINR(c.monthlyPackage), 0);

  // Calculator Salary payout list
  const calculatedPayrollList = employees.map(emp => {
    const active = emp.activeStatus === "Active";
    const baseSalaryNum = parseValueINR(emp.salary);
    const adjustments = payrollAdjustments[emp.id] || { daysPresent: 25, bonus: 0, deductions: 0 };
    
    // Pro-rata with deduction buffer
    const proRataBase = active && workingDaysInMonth > 0 
      ? Math.round((baseSalaryNum / workingDaysInMonth) * adjustments.daysPresent) 
      : 0;
    
    const netPayable = active 
      ? proRataBase + adjustments.bonus - adjustments.deductions 
      : 0;

    return {
      employee: emp,
      baseSalary: baseSalaryNum,
      daysPresent: adjustments.daysPresent,
      bonus: adjustments.bonus,
      deductions: adjustments.deductions,
      netPayable
    };
  });

  const totalPayrollOverhead = calculatedPayrollList.reduce((acc, p) => acc + p.netPayable, 0);
  const totalExpendituresLogged = expenditures.reduce((acc, e) => acc + e.amount, 0);
  const totalOperatingCosts = totalPayrollOverhead + totalExpendituresLogged + toolsBudget + officeDepreciation + miscOverheads;
  const netCorporateProfit = totalClientRevenue - totalOperatingCosts;
  const grossProfitMarginPercentage = totalClientRevenue > 0 ? Math.round((netCorporateProfit / totalClientRevenue) * 100) : 0;

  return (
    <div id="super-admin-suite-container" className="space-y-8 font-sans">
      {/* EXECUTIVE GLOW TITLE BANNER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest bg-cyan-400/10 px-3 py-1 rounded">
            💎 Super Admin Authority Console
          </span>
          <h2 className="text-2xl font-black text-slate-100 mt-2">Executive Central Agency Hub</h2>
          <p className="text-xs text-slate-400">Manage client payments, staff attendance check-ins, custom salary disbursements, budgets and generate bills.</p>
        </div>

        <div className="flex flex-wrap gap-1 bg-white/5 border border-white/10 p-1 rounded-xl">
          <button
            onClick={() => setActiveSubTab("billing")}
            className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${activeSubTab === "billing" ? "bg-cyan-500 text-slate-950" : "text-slate-300 hover:text-white"}`}
          >
            Invoice Generator
          </button>
          <button
            onClick={() => setActiveSubTab("expenditures")}
            className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${activeSubTab === "expenditures" ? "bg-cyan-500 text-slate-950" : "text-slate-300 hover:text-white"}`}
          >
            Track Expenditures
          </button>
          <button
            onClick={() => setActiveSubTab("clientPayments")}
            className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${activeSubTab === "clientPayments" ? "bg-cyan-500 text-slate-950" : "text-slate-300 hover:text-white"}`}
          >
            Edit Brand Payments
          </button>
          <button
            onClick={() => setActiveSubTab("attendance")}
            className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${activeSubTab === "attendance" ? "bg-cyan-500 text-slate-950" : "text-slate-300 hover:text-white"}`}
          >
            Staff Attendance
          </button>
          <button
            onClick={() => setActiveSubTab("payroll")}
            className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${activeSubTab === "payroll" ? "bg-cyan-500 text-slate-950" : "text-slate-300 hover:text-white"}`}
          >
            Calculate Salaries
          </button>
          <button
            onClick={() => setActiveSubTab("budgeting")}
            className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${activeSubTab === "budgeting" ? "bg-cyan-500 text-slate-950" : "text-slate-300 hover:text-white"}`}
          >
            Executive Budgeting
          </button>
        </div>
      </div>

      {/* QUICK AGENCY KPI SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <div className="flex justify-between text-[10px] text-slate-400 uppercase font-black">
            <span>Corporate Revenue (mrr)</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-xl font-extrabold text-slate-100 mt-2">{formatINR(totalClientRevenue)}</p>
          <span className="text-[9px] text-slate-400 block mt-1">From {clients.length} active client brand contracts</span>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <div className="flex justify-between text-[10px] text-slate-400 uppercase font-black">
            <span>Calculated Payroll Overhead</span>
            <Wallet className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-xl font-extrabold text-slate-100 mt-2">{formatINR(totalPayrollOverhead)}</p>
          <span className="text-[9px] text-slate-400 block mt-1">Pro-rata calculated payroll this cycle</span>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <div className="flex justify-between text-[10px] text-slate-400 uppercase font-black">
            <span>Real-Time Expenditures</span>
            <Coins className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-xl font-extrabold text-slate-100 mt-2">{formatINR(totalExpendituresLogged)}</p>
          <span className="text-[9px] text-slate-400 block mt-1">{expenditures.length} active overhead payments logged</span>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <div className="flex justify-between text-[10px] text-slate-400 uppercase font-black">
            <span>Projected Gross Margin</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className={`text-xl font-extrabold mt-2 ${netCorporateProfit >= 0 ? "text-emerald-400" : "text-red-400"}`}>
            {grossProfitMarginPercentage}% ({formatINR(netCorporateProfit)})
          </p>
          <span className="text-[9px] text-slate-400 block mt-1">Net profit after total active overheads</span>
        </div>
      </div>

      {/* VIEW PANEL ROUTING */}

      {/* 1. BILLING & INVOICE GENERATOR SUBTAB */}
      {activeSubTab === "billing" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* INVOICE BILL PARAMETERS FORM */}
            <div className="lg:col-span-5 bg-white/5 rounded-2xl border border-white/10 p-6 space-y-4">
              <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
                <Receipt className="w-4 h-4" /> Invoice Bill Parameters
              </h3>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Target Client Brand</label>
                <select
                  className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-300 outline-none focus:ring-1 focus:ring-cyan-500"
                  value={selectedInvoiceClient}
                  onChange={(e) => setSelectedInvoiceClient(e.target.value)}
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.brandName} ({c.clientName})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-300 font-bold uppercase">Invoice No.</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-900 border border-white/10 rounded-xl p-2 text-xs text-slate-100 font-mono outline-none focus:ring-1 focus:ring-cyan-500"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-300 font-bold uppercase">Due Date</label>
                  <input
                    type="date"
                    required
                    className="w-full bg-slate-900 border border-white/10 rounded-xl p-2 text-xs text-slate-100 outline-none focus:ring-1 focus:ring-cyan-500"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>
              </div>

              {/* Dynamic Line items list builder */}
              <div className="space-y-2 border-t border-white/5 pt-3">
                <label className="text-[10px] text-slate-300 font-bold uppercase block">Billing Line Items</label>
                
                <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                  {invoiceItems.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-[10.5px] bg-slate-900 p-2 rounded border border-white/5">
                      <span className="truncate pr-2 font-medium text-slate-300">{item.description}</span>
                      <div className="flex items-center gap-1.5 pl-1">
                        <span className="font-bold text-slate-150 font-mono">{formatINR(item.amount)}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveInvoiceItem(index)}
                          className="text-red-400 hover:text-red-300 p-0.5"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add dynamic bill items inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2">
                  <input
                    type="text"
                    placeholder="Item description (e.g. Video Retainer)"
                    className="w-full sm:col-span-8 bg-slate-900 border border-white/10 rounded-lg p-2 text-[11px] text-slate-100 outline-none"
                    value={newItemDesc}
                    onChange={(e) => setNewItemDesc(e.target.value)}
                  />
                  <input
                    type="number"
                    placeholder="₹ Amount"
                    className="w-full sm:col-span-4 bg-slate-900 border border-white/10 rounded-lg p-2 text-[11px] text-slate-150 outline-none"
                    value={newItemAmount || ""}
                    onChange={(e) => setNewItemAmount(Number(e.target.value))}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddInvoiceItem}
                  className="w-full py-1.5 bg-white/10 hover:bg-white/15 border border-white/20 text-slate-300 text-[10px] font-bold rounded uppercase flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Append Billing Item
                </button>
              </div>

              {/* Adjustments */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="gstCheckbox"
                    className="rounded accent-cyan-500"
                    checked={gstChecked}
                    onChange={(e) => setGstChecked(e.target.checked)}
                  />
                  <label htmlFor="gstCheckbox" className="text-[10px] text-slate-300 font-bold cursor-pointer">
                    Apply GST Tax (18%)
                  </label>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-300 font-bold uppercase block">Discount (INR)</label>
                  <input
                    type="number"
                    className="w-full bg-slate-900 border border-white/10 rounded-lg p-1.5 text-[11px] text-slate-100"
                    value={discountAmount}
                    onChange={(e) => setDiscountAmount(Number(e.target.value))}
                  />
                </div>
              </div>

              <button
                onClick={handleGenerateInvoice}
                className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg pt-3"
              >
                <FileCheck2 className="w-4 h-4" /> Generate Brand Invoice Bill
              </button>
            </div>

            {/* REAL-TIME PREVALENT LEDGER AND PRINTABLE INVOICE VIEW */}
            <div className="lg:col-span-7 space-y-6">
              {/* SAVED BILLS INVOICES LOG */}
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                <span className="text-[10px] text-slate-400 uppercase font-black block">SAVED GENERATED INVOICES ({savedInvoices.length})</span>
                <div className="flex flex-wrap gap-2">
                  {savedInvoices.map(inv => (
                    <button
                      key={inv.id}
                      onClick={() => setActiveInvoicePreview(inv)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-mono border transition-all ${
                        activeInvoicePreview?.id === inv.id 
                          ? "bg-cyan-400/25 text-cyan-300 border-cyan-400" 
                          : "bg-white/5 text-slate-300 border-white/5 hover:bg-white/10"
                      }`}
                    >
                      📄 {inv.invoiceNumber} • {inv.clientBrand}
                    </button>
                  ))}
                </div>
              </div>

              {/* CURRENT SELECTED INVOICE BILL DISPLAY */}
              {activeInvoicePreview ? (
                <div className="p-6 bg-slate-900/90 border border-white/10 rounded-3xl space-y-6 shadow-2xl relative overflow-hidden" id="print-invoice-bill">
                  {/* Watermark brand icon */}
                  <div className="absolute top-[40%] left-[30%] text-white/[0.02] text-9xl font-black rotate-12 -z-0 select-none">
                    NIMAI
                  </div>

                  <div className="flex justify-between items-start border-b border-white/10 pb-4 z-10 relative">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center text-slate-950 text-base font-bold">🌊</div>
                        <span className="text-sm font-bold tracking-tight">NIMAI DIGITALZ</span>
                      </div>
                      <p className="text-[9px] text-slate-400 mt-1 capitalize">Corporate Office: S-2, Phase-I, Jaipur, India</p>
                      <p className="text-[9px] text-slate-400">GSTIN: 08AAACN5921A1ZX</p>
                    </div>

                    <div className="text-right">
                      <span className="text-[9px] uppercase tracking-wider text-cyan-400 font-bold bg-cyan-400/10 px-2 py-0.5 rounded">ORIGINAL SERVICE INVOICE</span>
                      <h4 className="text-xs font-mono font-bold mt-2 text-slate-100">{activeInvoicePreview.invoiceNumber}</h4>
                      <p className="text-[9px] text-slate-450">Date: {activeInvoicePreview.invoiceDate}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs pt-2 z-10 relative">
                    <div>
                      <span className="text-[9px] text-slate-400 font-bold uppercase block">BILLED TO CO-CORPORATE</span>
                      <p className="font-extrabold text-slate-200 mt-1">{activeInvoicePreview.clientBrand}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Corporate Brand Suite</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-slate-400 font-bold uppercase block">PAYMENT INSTRUCTIONS</span>
                      <p className="font-bold text-slate-200 mt-1">Due Date: {activeInvoicePreview.dueDate}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">IMPS/UPI Bank Transfer</p>
                    </div>
                  </div>

                  {/* Bill Items Matrix */}
                  <div className="overflow-hidden border border-white/5 rounded-xl z-10 relative">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-white/5 text-[10px] uppercase font-black text-slate-400 border-b border-white/10">
                        <tr>
                          <th className="p-3">SLA Line Item Description</th>
                          <th className="p-3 text-right">Net Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 bg-black/20 text-slate-200">
                        {activeInvoicePreview.items.map((item, i) => (
                          <tr key={i}>
                            <td className="p-3 font-medium">{item.description}</td>
                            <td className="p-3 text-right font-mono font-bold">{formatINR(item.amount)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Computations list */}
                  <div className="flex justify-end pt-4 border-t border-white/10 z-10 relative">
                    <div className="w-64 space-y-2 text-xs">
                      <div className="flex justify-between text-slate-400">
                        <span>Items Subtotal:</span>
                        <span className="font-mono">{formatINR(activeInvoicePreview.items.reduce((acc, i) => acc + i.amount, 0))}</span>
                      </div>
                      {activeInvoicePreview.gstRate > 0 && (
                        <div className="flex justify-between text-slate-400">
                          <span>Central GST (18%):</span>
                          <span className="font-mono">{formatINR(activeInvoicePreview.items.reduce((acc, i) => acc + i.amount, 0) * 0.18)}</span>
                        </div>
                      )}
                      {activeInvoicePreview.discount > 0 && (
                        <div className="flex justify-between text-emerald-400">
                          <span>Applied Discount:</span>
                          <span className="font-mono">-{formatINR(activeInvoicePreview.discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm font-black text-slate-100 pt-1.5 border-t border-white/5">
                        <span className="text-cyan-400">Total Invoice Amount:</span>
                        <span className="text-cyan-300 font-mono text-base">{formatINR(activeInvoicePreview.total)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center pt-4 border-t border-white/5 text-[9px] text-slate-500 z-10 relative">
                    🛡️ System generated through automated Nimai Digitalz Billing protocol. Thank you for your continued partnership!
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-slate-400 text-xs">Generate an invoice on the left or select a saved bill to preview the printable ledger.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* REAL-TIME EXPENDITURES TRACKER SUBTAB */}
      {activeSubTab === "expenditures" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LOG NEW EXPENDITURE FORM (5 cols) */}
            <div className="lg:col-span-5 bg-white/5 rounded-2xl border border-white/10 p-6 space-y-4">
              <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2">
                <Coins className="w-4 h-4" /> Log Company Expenditure
              </h3>
              <p className="text-xs text-slate-400">
                Register operational, software, and physical studio overheads. These flow into your real-time surplus charts instantly.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newExpDesc || !newExpAmount) {
                    alert("Please fill out description and amount details.");
                    return;
                  }
                  const amountNum = parseFloat(newExpAmount) || 0;
                  if (amountNum <= 0) {
                    alert("Amount must be greater than zero.");
                    return;
                  }

                  const newExp = {
                    id: `exp-${Date.now()}`,
                    description: newExpDesc,
                    category: newExpCategory,
                    amount: amountNum,
                    date: newExpDate
                  };

                  setExpenditures([newExp, ...expenditures]);
                  setNewExpDesc("");
                  setNewExpAmount("");
                  alert(`Expenditure of ₹${amountNum.toLocaleString("en-IN")} for "${newExpDesc}" registered successfully!`);
                }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-300 font-bold uppercase block">Expenditure Description</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Premium cinematic lenses rental"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    value={newExpDesc}
                    onChange={(e) => setNewExpDesc(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-300 font-bold uppercase block">Category</label>
                    <select
                      className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                      value={newExpCategory}
                      onChange={(e) => setNewExpCategory(e.target.value)}
                    >
                      <option value="AI & Server Keys">AI & Server Keys</option>
                      <option value="Rent & Space">Rent & Space</option>
                      <option value="Software Licenses">Software Licenses</option>
                      <option value="Utility Bills">Utility Bills</option>
                      <option value="Hardware/Equip Rental">Hardware/Equip Rental</option>
                      <option value="Client Meets & Travel">Client Meets & Travel</option>
                      <option value="Freelance/Voice Talent">Freelance/Voice Talent</option>
                      <option value="Marketing & Promotions">Marketing & Promotions</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-300 font-bold uppercase block">Amount (₹ Rupees)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 15000"
                      className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-100 placeholder:text-slate-500 font-mono focus:outline-none focus:ring-1 focus:ring-cyan-500"
                      value={newExpAmount}
                      onChange={(e) => setNewExpAmount(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-300 font-bold uppercase block">Transaction Date</label>
                  <input
                    type="date"
                    required
                    className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    value={newExpDate}
                    onChange={(e) => setNewExpDate(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold rounded-xl text-xs uppercase cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(244,63,94,0.3)]"
                >
                  <Plus className="w-4 h-4" /> Register Expense
                </button>
              </form>

              {/* OVERHEAD BY CATEGORY ANALYTICAL SUMMARY */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">Category Breakdown Heatmap</span>
                <div className="space-y-2">
                  {Array.from(new Set(expenditures.map(e => e.category))).map(cat => {
                    const totalForCat = expenditures.filter(e => e.category === cat).reduce((sum, e) => sum + e.amount, 0);
                    const pctOfExp = totalExpendituresLogged > 0 ? Math.round((totalForCat / totalExpendituresLogged) * 100) : 0;
                    return (
                      <div key={cat} className="space-y-1 text-xs">
                        <div className="flex justify-between text-slate-300 text-[11px]">
                          <span>{cat}</span>
                          <span className="font-mono text-slate-400 font-bold">{formatINR(totalForCat)} ({pctOfExp}%)</span>
                        </div>
                        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-rose-400 h-full rounded-full" 
                            style={{ width: `${pctOfExp}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* REAL-TIME LEDGER LOGS (7 cols) */}
            <div className="lg:col-span-7 bg-white/5 rounded-2xl border border-white/10 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <div>
                    <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider">Company Expenditure Ledger</h3>
                    <p className="text-[11px] text-slate-400">Total logged expenditures recalculate dynamically on receipt ingestion.</p>
                  </div>
                  <span className="text-xs font-mono font-bold bg-rose-500/10 text-rose-400 px-3 py-1 rounded-full border border-rose-500/10">
                    Total: {formatINR(totalExpendituresLogged)}
                  </span>
                </div>

                {expenditures.length === 0 ? (
                  <div className="p-12 text-center bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-slate-400 text-xs">No corporate expenditures logged yet. Fill the form on the left to add one.</p>
                  </div>
                ) : (
                  <div className="overflow-hidden border border-white/5 rounded-xl">
                    <div className="max-h-[360px] overflow-y-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-white/5 text-[10px] uppercase font-black text-slate-400 sticky top-0 z-10">
                          <tr>
                            <th className="p-3">Reference/Service</th>
                            <th className="p-3">Category</th>
                            <th className="p-3 text-right">Amount</th>
                            <th className="p-3 text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 bg-black/20 text-slate-300">
                          {expenditures.map((exp) => (
                            <tr key={exp.id} className="hover:bg-white/[0.02] transition-colors">
                              <td className="p-3">
                                <div className="font-bold text-slate-200">{exp.description}</div>
                                <div className="text-[10px] text-slate-400 font-mono mt-0.5">{exp.date}</div>
                              </td>
                              <td className="p-3">
                                <span className="text-[10px] font-bold tracking-tight bg-slate-500/10 text-slate-300 border border-slate-500/20 px-2 py-0.5 rounded-full inline-block">
                                  {exp.category}
                                </span>
                              </td>
                              <td className="p-3 text-right font-mono font-bold text-rose-400">{formatINR(exp.amount)}</td>
                              <td className="p-3 text-center">
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (confirm(`Remove this expenditure record for "${exp.description}"?`)) {
                                      setExpenditures(expenditures.filter(e => e.id !== exp.id));
                                    }
                                  }}
                                  className="p-1 text-slate-400 hover:text-rose-400 rounded transition-all cursor-pointer"
                                  title="Delete record"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-rose-955/20 p-4 rounded-xl border border-rose-500/10 text-[10px] text-slate-400 leading-relaxed mt-4 flex items-center gap-3">
                <span className="text-xl">⚠️</span>
                <span>
                  <b>Audit Note:</b> Expenditures logged here immediately impacts the agency's net profit margin and dynamic corporate ledger reports seen on the principal dashboard. Ensure appropriate GST invoices are uploaded in office filing records.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. DYNAMIC CLIENT PAYMENTS EDITOR SUBTAB */}
      {activeSubTab === "clientPayments" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* INLINE PAYMENTS MANAGER TAB */}
            <div className="lg:col-span-7 bg-white/5 rounded-2xl border border-white/10 p-6 space-y-4">
              <div>
                <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider">Dynamic Client Package Contracts & schedule</h3>
                <p className="text-xs text-slate-400 mt-1">Review active Jaipur brand retainers and contract pricing variables from a single centralized ledger.</p>
              </div>

              <div className="space-y-2.5 overflow-y-auto max-h-[480px]">
                {clients.map(cl => (
                  <div key={cl.id} className="p-4 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-xs text-slate-100">{cl.brandName}</h4>
                      <p className="text-[10px] text-slate-450">{cl.clientName} • {cl.email}</p>
                      
                      <div className="flex gap-4 mt-2 text-[10px]">
                        <div>
                          <span className="text-slate-400">Package retainer:</span>
                          <p className="font-mono text-cyan-300 font-bold mt-0.5">{cl.monthlyPackage || "₹0/mo"}</p>
                        </div>
                        <div>
                          <span className="text-slate-400">Monthly deliverables:</span>
                          <p className="font-bold text-slate-200 mt-0.5">{cl.monthlyDeliverables || 10} posts</p>
                        </div>
                        <div>
                          <span className="text-slate-400">SLA schedule date:</span>
                          <p className="font-bold text-slate-200 mt-0.5">{cl.paymentDate || "5th"}</p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleEditClientPayment(cl)}
                      className="px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-300 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-all self-end sm:self-center"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Modify Billing
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* PAYMENTS EDITOR POPUP FORM (5cols) */}
            <div className="lg:col-span-5">
              {editingClientId ? (() => {
                const matched = clients.find(c => c.id === editingClientId);
                return (
                  <form onSubmit={handleSaveClientPaymentChanges} className="p-6 bg-white/5 border border-cyan-500/20 rounded-2xl backdrop-blur-md space-y-4">
                    <div className="pb-2 border-b border-white/5">
                      <span className="text-[9px] text-cyan-400 font-black tracking-widest uppercase">Contract modifier panel</span>
                      <h4 className="font-extrabold text-sm text-slate-100 mt-1">{matched?.brandName} Retainer Settings</h4>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10.5px] text-slate-300 font-bold uppercase">Monthly package amount</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-100 font-bold"
                        value={editMonthlyPkg}
                        onChange={(e) => setEditMonthlyPkg(e.target.value)}
                        placeholder="e.g. ₹2,50,000/mo"
                      />
                      <span className="text-[9.5px] text-slate-450 block">Be sure to write in rupees format (e.g. ₹3,50,000/mo) for financial parsers.</span>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10.5px] text-slate-300 font-bold uppercase">SLA payment schedule text</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-100"
                        value={editPaymentDate}
                        onChange={(e) => setEditPaymentDate(e.target.value)}
                        placeholder="e.g. 10th of every month"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10.5px] text-slate-300 font-bold uppercase">Billing comments / notes</label>
                      <textarea
                        rows={3}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-200 resize-none"
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        placeholder="e.g. Retainer paid partially via Jaipur branch ledger."
                      />
                    </div>

                    <div className="flex gap-4 pt-3">
                      <button
                        type="submit"
                        className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold rounded-xl text-xs uppercase cursor-pointer"
                      >
                        Save Contract Overrides
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingClientId(null)}
                        className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-slate-400"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                );
              })() : (
                <div className="p-12 text-center bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-slate-400 text-xs">Select a brand retainer on the left to activate the payment contract modifier panel.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. STAFF ATTENDANCE TRACKER SUBTAB */}
      {activeSubTab === "attendance" && (
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-white/5">
            <div>
              <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider">Corporate Staff Attendance Console</h3>
              <p className="text-xs text-slate-400 mt-1">Simulate specialist check-in schedules, monitor unapproved leaves, and track real-time active daily clock-ins.</p>
            </div>
            <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded">
              Today: {presentTodayCount} Present / {activeStaffCount} Active
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-[10px] uppercase font-black text-slate-400 border-b border-white/10">
                <tr>
                  <th className="p-3">Specialist Name</th>
                  <th className="p-3">Role Designation</th>
                  <th className="p-3">Attendance Status</th>
                  <th className="p-3">Clock-In Time</th>
                  <th className="p-3">Clock-Out Time</th>
                  <th className="p-3 text-center">Modify check-in status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {employees.map(emp => {
                  const log = attendanceLogs[emp.id] || { status: "Present", checkIn: "09:30 AM", checkOut: "Pending" };
                  return (
                    <tr key={emp.id} className={emp.activeStatus !== "Active" ? "opacity-40" : ""}>
                      <td className="p-3">
                        <p className="font-bold text-slate-100">{emp.name}</p>
                        <p className="text-[9px] text-slate-450">{emp.email}</p>
                      </td>
                      <td className="p-3">{emp.role}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase ${
                          log.status === "Present"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : log.status === "Checked-Out"
                            ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                            : log.status === "On Leave"
                            ? "bg-red-500/10 text-red-400 border border-red-500/20"
                            : "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                        }`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="p-3 font-mono font-medium">{log.checkIn}</td>
                      <td className="p-3 font-mono font-medium">{log.checkOut}</td>
                      <td className="p-3">
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => handleToggleAttendance(emp.id, "Present")}
                            disabled={emp.activeStatus !== "Active"}
                            className="px-2 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded text-[10px] font-bold"
                          >
                            Mark Present
                          </button>
                          <button
                            onClick={() => handleToggleAttendance(emp.id, "Checked-Out")}
                            disabled={emp.activeStatus !== "Active"}
                            className="px-2 py-1 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded text-[10px] font-bold"
                          >
                            Mark Checked Out
                          </button>
                          <button
                            onClick={() => handleToggleAttendance(emp.id, "On Leave")}
                            disabled={emp.activeStatus !== "Active"}
                            className="px-2 py-1 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded text-[10px] font-bold"
                          >
                            Mark Leave
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. DYNAMIC STAFF PAYROLL CALCULATOR SUBTAB */}
      {activeSubTab === "payroll" && (
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-2 border-b border-white/5 gap-2">
            <div>
              <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
                <Calculator className="w-4 h-4 text-cyan-400" /> Specialist Pro-rata Payroll Calculator
              </h3>
              <p className="text-xs text-slate-400 mt-1">Audit active base salaries, customize days present, allocate performative SLA bonuses, and check output ledger.</p>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-300 font-bold uppercase">Working Days in Cycle:</span>
              <input
                type="number"
                className="w-16 bg-slate-900 border border-white/10 rounded-lg p-1 text-center font-bold text-slate-200"
                value={workingDaysInMonth}
                onChange={(e) => setWorkingDaysInMonth(Math.max(1, Number(e.target.value)))}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-[10px] uppercase font-black text-slate-400 border-b border-white/10">
                <tr>
                  <th className="p-3">Specialist</th>
                  <th className="p-3">Base Salary Code</th>
                  <th className="p-3 text-center">Days Clocked</th>
                  <th className="p-3 text-center">Performance Bonus</th>
                  <th className="p-3 text-center">Leave Deductions</th>
                  <th className="p-3 text-right">Net Payable Salary</th>
                  <th className="p-3 text-center">Payout</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-350">
                {calculatedPayrollList.map(({ employee, baseSalary, daysPresent, bonus, deductions, netPayable }) => (
                  <tr key={employee.id} className={employee.activeStatus !== "Active" ? "opacity-30" : ""}>
                    <td className="p-3">
                      <p className="font-bold text-slate-100">{employee.name}</p>
                      <p className="text-[9px] text-slate-450 uppercase font-black tracking-widest mt-0.5 text-cyan-400">{employee.role}</p>
                    </td>
                    <td className="p-3 font-mono text-slate-200 font-bold">{employee.salary}</td>
                    
                    <td className="p-3 text-center">
                      <input
                        type="number"
                        min="0"
                        max={workingDaysInMonth}
                        disabled={employee.activeStatus !== "Active"}
                        className="w-14 bg-slate-900 border border-white/10 rounded text-center text-slate-100 font-bold p-1"
                        value={daysPresent}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setPayrollAdjustments(prev => ({
                            ...prev,
                            [employee.id]: {
                              ...(prev[employee.id] || { daysPresent: 25, bonus: 0, deductions: 0 }),
                              daysPresent: val
                            }
                          }));
                        }}
                      />
                    </td>

                    <td className="p-3 text-center">
                      <input
                        type="number"
                        min="0"
                        disabled={employee.activeStatus !== "Active"}
                        className="w-20 bg-slate-900 border border-white/10 rounded text-center text-emerald-400 font-bold p-1"
                        value={bonus}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setPayrollAdjustments(prev => ({
                            ...prev,
                            [employee.id]: {
                              ...(prev[employee.id] || { daysPresent: 25, bonus: 0, deductions: 0 }),
                              bonus: val
                            }
                          }));
                        }}
                      />
                    </td>

                    <td className="p-3 text-center">
                      <input
                        type="number"
                        min="0"
                        disabled={employee.activeStatus !== "Active"}
                        className="w-20 bg-slate-900 border border-white/10 rounded text-center text-red-400 font-bold p-1"
                        value={deductions}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setPayrollAdjustments(prev => ({
                            ...prev,
                            [employee.id]: {
                              ...(prev[employee.id] || { daysPresent: 25, bonus: 0, deductions: 0 }),
                              deductions: val
                            }
                          }));
                        }}
                      />
                    </td>

                    <td className="p-3 text-right font-mono font-black text-cyan-300">
                      {formatINR(netPayable)}
                    </td>

                    <td className="p-3">
                      <div className="flex justify-center">
                        <button
                          onClick={() => alert(`SLA direct salary payout of ${formatINR(netPayable)} sent corporate endpoints for ${employee.name}!`)}
                          disabled={employee.activeStatus !== "Active"}
                          className="px-2.5 py-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded text-[10px] font-bold uppercase transition-all"
                        >
                          Push Payout
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. CORPORATE BUDGETING FORECAST SUBTAB */}
      {activeSubTab === "budgeting" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* CONFIGURE FIXED OVERHEADS (5cols) */}
            <div className="md:col-span-5 bg-white/5 rounded-2xl border border-white/10 p-6 space-y-4">
              <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-wider flex items-center gap-1">
                <Coins className="w-4 h-4" /> Fixed Overheads Buffer Config
              </h3>
              <p className="text-xs text-slate-400">Configure corporate operating elements to generate precise cash-retention ratios.</p>

              <div className="space-y-3 pt-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-black uppercase">Software Tools & AI Systems Fee</span>
                    <span className="text-slate-200 font-mono font-bold">{formatINR(toolsBudget)}</span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="150000"
                    step="5000"
                    className="w-full h-1.5 bg-slate-900 rounded-lg cursor-pointer accent-cyan-400"
                    value={toolsBudget}
                    onChange={(e) => setToolsBudget(Number(e.target.value))}
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-black uppercase">Rent & Creative Studio Depreciation</span>
                    <span className="text-slate-200 font-mono font-bold">{formatINR(officeDepreciation)}</span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="200000"
                    step="5000"
                    className="w-full h-1.5 bg-slate-900 rounded-lg cursor-pointer accent-cyan-400"
                    value={officeDepreciation}
                    onChange={(e) => setOfficeDepreciation(Number(e.target.value))}
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-black uppercase">Miscellaneous / Travel buffers</span>
                    <span className="text-slate-200 font-mono font-bold">{formatINR(miscOverheads)}</span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="100000"
                    step="5000"
                    className="w-full h-1.5 bg-slate-900 rounded-lg cursor-pointer accent-cyan-400"
                    value={miscOverheads}
                    onChange={(e) => setMiscOverheads(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="p-4 bg-cyan-950/20 rounded-xl border border-cyan-500/10 text-xs text-slate-300 leading-normal space-y-1">
                <p className="font-extrabold text-cyan-400">📊 Algorithmic Suggestion:</p>
                <p className="text-[11px] text-slate-400">
                  Maintain non-staff overheads below 15% of parsed retainers. Your current fixed configuration is: <b>{Math.round(((toolsBudget + officeDepreciation + miscOverheads) / (totalClientRevenue || 1)) * 100)}%</b> of total cash inflow.
                </p>
              </div>
            </div>

            {/* CORPORATE BUDGET MATRIX (7cols) */}
            <div className="md:col-span-7 bg-white/5 rounded-2xl border border-white/10 p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider pb-2 border-b border-white/5 flex items-center gap-1.5">
                  🛡️ Operational Capital Allocation Matrix
                </h3>

                <div className="space-y-4 pt-4 text-xs font-medium">
                  <div className="flex justify-between items-center text-slate-300">
                    <span>Recurring Inflow MRR:</span>
                    <span className="font-bold text-emerald-400">{formatINR(totalClientRevenue)}</span>
                  </div>

                  <div className="flex justify-between items-center text-slate-300">
                    <span>Specialist Salaries (Payroll Calculator ledger):</span>
                    <span className="font-bold text-red-400">-{formatINR(totalPayrollOverhead)}</span>
                  </div>

                  <div className="flex justify-between items-center text-slate-300">
                    <span>Corporate Buffer & Operating Overheads:</span>
                    <span className="font-bold text-slate-150">-{formatINR(toolsBudget + officeDepreciation + miscOverheads)}</span>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex justify-between items-center text-sm font-black">
                    <span className="text-light text-cyan-400">Projected Agency Net Surplus:</span>
                    <span className={`text-base font-black ${netCorporateProfit >= 0 ? "text-emerald-400 text-glow-emerald" : "text-red-400"}`}>
                      {formatINR(netCorporateProfit)} ({grossProfitMarginPercentage}%)
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-black/35 p-4 rounded-xl border border-white/5 text-[10px] text-slate-450 leading-relaxed mt-4">
                💡 <b className="text-slate-300">Financial Audit Note:</b> Calculations recalculate instantly when client package retainers are modified inside the "Edit Brand Payments" tab, or when payroll active statuses are toggled within the "Staff Roster" pane.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

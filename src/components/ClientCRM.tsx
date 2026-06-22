import React, { useState } from "react";
import { UserCircle, Plus, Eye, Trash2, Edit2, Check, ExternalLink, Paperclip, Calendar, BarChart3, HelpCircle } from "lucide-react";
import { Client, Task, CustomizationSettings } from "../types";

interface ClientCRMProps {
  clients: Client[];
  tasks: Task[];
  customSettings: CustomizationSettings;
  onAddClient: (newClient: Client) => void;
  onUpdateClient: (uc: Client) => void;
  onDeleteClient: (id: string) => void;
}

export default function ClientCRM({ clients, tasks, customSettings, onAddClient, onUpdateClient, onDeleteClient }: ClientCRMProps) {
  const [selectedClientId, setSelectedClientId] = useState<string | null>(clients[0]?.id || null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingClientId, setEditingClientId] = useState<string | null>(null);

  // Form State
  const [clientName, setClientName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [industry, setIndustry] = useState((customSettings?.clientIndustries && customSettings.clientIndustries[0]) || "Luxury Jewelry");
  const [contactPerson, setContactPerson] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [instagramHandle, setInstagramHandle] = useState("");
  const [website, setWebsite] = useState("");
  const [servicesSelected, setServicesSelected] = useState<string[]>([]);
  const [monthlyPackage, setMonthlyPackage] = useState("₹2,50,000/mo");
  const [monthlyDeliverables, setMonthlyDeliverables] = useState(15);
  const [brandColorsCsv, setBrandColorsCsv] = useState("#D4AF37, #000000, #FFFDD0");
  const [brandFonts, setBrandFonts] = useState("Playfair Display, Inter");
  const [contentStyleNotes, setContentStyleNotes] = useState("");
  const [paymentDate, setPaymentDate] = useState("5th of every month");
  const [contractStartDate, setContractStartDate] = useState("2026-06-01");
  const [contractEndDate, setContractEndDate] = useState("2027-06-01");
  const [notes, setNotes] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !brandName.trim()) return;

    const colors = brandColorsCsv.split(",").map(c => c.trim()).filter(Boolean);

    if (editingClientId) {
      const updatedClient: Client = {
        id: editingClientId,
        clientName,
        brandName,
        industry,
        contactPerson,
        phoneNumber,
        email,
        instagramHandle,
        website,
        servicesSelected,
        monthlyPackage,
        monthlyDeliverables,
        brandColors: colors,
        brandFonts,
        contentStyleNotes,
        paymentDate,
        contractStartDate,
        contractEndDate,
        notes,
        filesLinks: clients.find(c => c.id === editingClientId)?.filesLinks || [{ name: "Brand Intake Note", url: "#" }],
      };

      onUpdateClient(updatedClient);
      setSelectedClientId(editingClientId);
      setEditingClientId(null);
      setShowAddForm(false);
    } else {
      const newClient: Client = {
        id: `c-${Date.now()}`,
        clientName,
        brandName,
        industry,
        contactPerson,
        phoneNumber,
        email,
        instagramHandle,
        website,
        servicesSelected,
        monthlyPackage,
        monthlyDeliverables,
        brandColors: colors,
        brandFonts,
        contentStyleNotes,
        paymentDate,
        contractStartDate,
        contractEndDate,
        notes,
        filesLinks: [{ name: "Brand Intake Note", url: "#" }],
      };

      onAddClient(newClient);
      setSelectedClientId(newClient.id);
      setShowAddForm(false);
    }

    // Reset Form
    setClientName("");
    setBrandName("");
    setContactPerson("");
    setPhoneNumber("");
    setEmail("");
    setInstagramHandle("");
    setWebsite("");
    setServicesSelected([]);
    setContentStyleNotes("");
    setNotes("");
  };

  const handleToggleService = (service: string) => {
    if (servicesSelected.includes(service)) {
      setServicesSelected(servicesSelected.filter(s => s !== service));
    } else {
      setServicesSelected([...servicesSelected, service]);
    }
  };

  const currentClient = clients.find(c => c.id === selectedClientId) || clients[0];
  const clientTasks = currentClient ? tasks.filter(t => t.clientId === currentClient.id) : [];
  const completedTasksCount = clientTasks.filter(t => t.status === "Completed" || t.status === "Approved").length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
      {/* LEFT COLUMN: CLIENT ROSTER */}
      <div className="lg:col-span-1 p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg text-slate-100">Brand Portfolio</h3>
          <button
            onClick={() => {
              setEditingClientId(null);
              setClientName("");
              setBrandName("");
              setContactPerson("");
              setPhoneNumber("");
              setEmail("");
              setInstagramHandle("");
              setWebsite("");
              setServicesSelected([]);
              setMonthlyPackage("₹2,50,000/mo");
              setMonthlyDeliverables(15);
              setBrandColorsCsv("#D4AF37, #000000, #FFFDD0");
              setBrandFonts("Playfair Display, Inter");
              setContentStyleNotes("");
              setNotes("");
              setShowAddForm(!showAddForm);
            }}
            className="p-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl flex items-center justify-center gap-1.5 text-xs font-bold transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Brand
          </button>
        </div>

        <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
          {clients.map(cl => {
            const isSel = currentClient?.id === cl.id;
            return (
              <div
                key={cl.id}
                onClick={() => {
                  setSelectedClientId(cl.id);
                  setShowAddForm(false);
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                  isSel
                    ? "bg-white/10 border-cyan-400/40 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.1)]"
                    : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                <div>
                  <h4 className="font-bold text-sm">{cl.brandName}</h4>
                  <p className="text-[10px] text-slate-400 capitalize">{cl.industry}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-400 mr-1">{cl.monthlyPackage}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingClientId(cl.id);
                      setClientName(cl.clientName);
                      setBrandName(cl.brandName);
                      setIndustry(cl.industry);
                      setContactPerson(cl.contactPerson);
                      setPhoneNumber(cl.phoneNumber || "");
                      setEmail(cl.email || "");
                      setInstagramHandle(cl.instagramHandle || "");
                      setWebsite(cl.website || "");
                      setServicesSelected(cl.servicesSelected || []);
                      setMonthlyPackage(cl.monthlyPackage || "");
                      setMonthlyDeliverables(cl.monthlyDeliverables || 15);
                      setBrandColorsCsv(cl.brandColors?.join(", ") || "");
                      setBrandFonts(cl.brandFonts || "");
                      setContentStyleNotes(cl.contentStyleNotes || "");
                      setPaymentDate(cl.paymentDate || "5th of every month");
                      setContractStartDate(cl.contractStartDate || "");
                      setContractEndDate(cl.contractEndDate || "");
                      setNotes(cl.notes || "");
                      setShowAddForm(true);
                    }}
                    className="p-1 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-300 rounded"
                    title="Edit brand client details / package"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteClient(cl.id);
                      if (selectedClientId === cl.id) setSelectedClientId(null);
                    }}
                    className="p-1 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: ACTION PANEL */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {showAddForm ? (
          /* BRAND CREATION FORM */
          <form onSubmit={handleCreate} className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4">
            <h3 className="font-bold text-lg text-cyan-400">{editingClientId ? "✏ Edit Brand Client Profile" : "Onboard New Client Brand"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Client Company Name</label>
                <input
                  required
                  type="text"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150 outline-none"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Cafe Azure Bistro"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Public Brand Name</label>
                <input
                  required
                  type="text"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150 outline-none"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="e.g. Cafe Azure"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Industry/Niche</label>
                <select
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-300 outline-none"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                >
                  {(customSettings?.clientIndustries || []).map((ind, i) => (
                    <option key={i} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Contact Representative</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder="Amara Shah"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Phone Number</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+91 98200 ... "
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Email Account</label>
                <input
                  type="email"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hello@brand.com"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Instagram Handle</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150"
                  value={instagramHandle}
                  onChange={(e) => setInstagramHandle(e.target.value)}
                  placeholder="@handle"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Website Domain</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="www.brand.com"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Monthly Package Cost</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150"
                  value={monthlyPackage}
                  onChange={(e) => setMonthlyPackage(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Monthly Deliverables Count</label>
                <input
                  type="number"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150"
                  value={monthlyDeliverables}
                  onChange={(e) => setMonthlyDeliverables(Number(e.target.value))}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Brand Colors (comma-separated hex)</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150"
                  value={brandColorsCsv}
                  onChange={(e) => setBrandColorsCsv(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Brand Font Coordinates</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-slate-150"
                  value={brandFonts}
                  onChange={(e) => setBrandFonts(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-slate-300 font-bold uppercase">Selected Services</label>
              <div className="flex flex-wrap gap-2">
                {customSettings.serviceTypes.map(srv => {
                  const hasSrv = servicesSelected.includes(srv);
                  return (
                    <button
                      type="button"
                      key={srv}
                      onClick={() => handleToggleService(srv)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                        hasSrv ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-slate-900 text-slate-300 border-white/5"
                      }`}
                    >
                      {srv}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Invoice Billing Date</label>
                <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2" value={paymentDate} onChange={(e) => setPaymentDate(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Contract Start Date</label>
                <input type="date" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-xs" value={contractStartDate} onChange={(e) => setContractStartDate(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold uppercase">Contract End Date</label>
                <input type="date" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-xs" value={contractEndDate} onChange={(e) => setContractEndDate(e.target.value)} />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-300 font-bold uppercase">Content Design Style Profile Guidance</label>
              <textarea
                className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-xs outline-none"
                rows={3}
                value={contentStyleNotes}
                onChange={(e) => setContentStyleNotes(e.target.value)}
                placeholder="Paste client design references, photography styling limits, guidelines notes..."
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-center text-xs uppercase cursor-pointer"
              >
                {editingClientId ? "Save Brand Profile Changes" : "Finalize Brand Integration"}
              </button>
              {editingClientId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingClientId(null);
                    setShowAddForm(false);
                  }}
                  className="px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl text-slate-300 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        ) : currentClient ? (
          /* REAL-TIME CLIENT PROFILE PREVIEW */
          <div className="space-y-6">
            {/* BRAND HERO CARD */}
            <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-full w-1/3 bg-slate-900/10 backdrop-blur-3xl flex flex-col justify-center items-center p-4 border-l border-white/5 z-0">
                <div className="text-[10px] font-bold text-cyan-400 tracking-wider">BRAND COLOR DNA</div>
                <div className="flex gap-2 mt-2">
                  {currentClient.brandColors?.map((c, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border border-white/20 shadow-md flex items-center justify-center text-[8px] font-black group relative"
                      style={{ backgroundColor: c }}
                      title={c}
                    >
                      <span className="opacity-0 group-hover:opacity-100 bg-black text-white p-1 rounded absolute -top-8 text-[8px]">{c}</span>
                    </div>
                  ))}
                </div>
                <div className="text-[10px] text-slate-400 mt-3 uppercase tracking-wider font-bold">FONTS: {currentClient.brandFonts}</div>
              </div>

              <div className="z-10 relative pr-36">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-400 text-[#020d1a] flex items-center justify-center font-bold text-2xl">
                    {currentClient.brandName[0]}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-100">{currentClient.brandName}</h2>
                    <p className="text-xs text-slate-300 font-medium">Under {currentClient.clientName} group</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6 text-xs">
                  <div>
                    <span className="text-slate-400 uppercase tracking-widest text-[9px] font-bold">Primary Representative:</span>
                    <p className="font-semibold text-slate-200 mt-1">{currentClient.contactPerson} ({currentClient.phoneNumber})</p>
                    <p className="text-[10px] text-slate-400 mt-1">{currentClient.email}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 uppercase tracking-widest text-[9px] font-bold">Billing Cycle & Contract:</span>
                    <p className="font-semibold text-slate-200 mt-1">Billing Date: {currentClient.paymentDate}</p>
                    <p className="text-[10px] text-slate-400 mt-1">Ends on: {currentClient.contractEndDate}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* DYNAMIC PROGRESS AND DELIVERABLES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-4">
                <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-cyan-400" /> Deliverables Pulse Track
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-slate-300">
                    <span>Monthly Quota Met:</span>
                    <span>{completedTasksCount} / {currentClient.monthlyDeliverables} completed</span>
                  </div>
                  <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-cyan-400 h-full rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)] transition-all duration-500"
                      style={{ width: `${Math.min(100, (completedTasksCount / currentClient.monthlyDeliverables) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="text-[10px] font-bold text-slate-400 uppercase mt-2">Services Enrolled:</div>
                  <div className="flex flex-wrap gap-1">
                    {currentClient.servicesSelected?.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white/10 rounded border border-white/5 text-[9px] text-cyan-300 font-bold">{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* BRAND ASSETS & ATTACHMENTS */}
              <div className="p-5 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider flex items-center gap-2">
                    <Paperclip className="w-4 h-4 text-cyan-400" /> Brand guidelines assets
                  </h3>
                  <div className="space-y-1.5 mt-3 text-xs">
                    {currentClient.filesLinks?.map((f, i) => (
                      <div key={i} className="flex justify-between items-center px-2.5 py-1.5 bg-white/5 rounded border border-white/5 text-slate-200">
                        <span>{f.name}</span>
                        <a href={f.url} className="text-cyan-400 hover:text-cyan-300"><ExternalLink className="w-3.5 h-3.5" /></a>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-[10px] text-slate-400">
                  <span className="font-bold text-slate-250">Content Guidelines Note: </span>
                  {currentClient.contentStyleNotes || "No custom styling uploaded."}
                </div>
              </div>
            </div>

            {/* RELATED TASKS IN PROGRESS */}
            <div className="p-5 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
              <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wider mb-3">Active Tasks queue ({clientTasks.length})</h3>
              {clientTasks.length === 0 ? (
                <p className="text-xs text-slate-400">No current tasks running for this brand.</p>
              ) : (
                <div className="space-y-2">
                  {clientTasks.map(t => (
                    <div key={t.id} className="p-3 bg-slate-950/40 rounded-xl border border-white/5 flex justify-between items-center text-xs">
                      <div className="flex items-center gap-3">
                        <span className={`w-2 h-2 rounded-full ${t.priority === "Urgent" ? "bg-red-500" : "bg-cyan-400"}`}></span>
                        <div>
                          <span className="font-bold text-slate-200">{t.title}</span>
                          <span className="text-[10px] text-slate-400 ml-2">Due {t.deadline}</span>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 bg-cyan-400/10 text-cyan-200 text-[10px] rounded font-bold uppercase">{t.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="p-12 text-center text-slate-400 bg-white/5 rounded-2xl border border-white/10">
            No brand selected. Onboard a client to view details.
          </div>
        )}
      </div>
    </div>
  );
}

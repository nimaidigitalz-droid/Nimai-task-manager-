import React, { useState } from "react";
import { Camera, Calendar, Plus, Trash2, Check, Video, Image, Instagram, Facebook, Linkedin, Youtube, MessageSquare, Map, UserPlus, Edit } from "lucide-react";
import { Client, Employee, ShootPlan, ContentCalendarItem, Platform } from "../types";

interface CalendarAndProductionProps {
  shoots: ShootPlan[];
  contentCalendar: ContentCalendarItem[];
  clients: Client[];
  employees: Employee[];
  onAddShoot: (newShoot: ShootPlan) => void;
  onUpdateShoot: (updatedShoot: ShootPlan) => void;
  onDeleteShoot: (id: string) => void;
  onAddContent: (newContent: ContentCalendarItem) => void;
  onUpdateContent: (updatedContent: ContentCalendarItem) => void;
  onDeleteContent: (id: string) => void;
}

export default function CalendarAndProduction({
  shoots,
  contentCalendar,
  clients,
  employees,
  onAddShoot,
  onUpdateShoot,
  onDeleteShoot,
  onAddContent,
  onUpdateContent,
  onDeleteContent,
}: CalendarAndProductionProps) {
  const [activeSub, setActiveSub] = useState<"calendar" | "shoots">("calendar");

  // Filter States for Calendar
  const [filterPlatform, setFilterPlatform] = useState("");
  const [filterClient, setFilterClient] = useState("");

  // Create Shoot State
  const [showShootForm, setShowShootForm] = useState(false);
  const [editingShootId, setEditingShootId] = useState<string | null>(null);
  const [shootClientId, setShootClientId] = useState(clients[0]?.id || "");
  const [shootDate, setShootDate] = useState("2026-06-25");
  const [shootTime, setShootTime] = useState("10:00 AM");
  const [location, setLocation] = useState("");
  const [shootType, setShootType] = useState("Aesthetic Bistro Content Run");
  const [modelsRequired, setModelsRequired] = useState("Barista staff");
  const [productsRequired, setProductsRequired] = useState("");
  const [propsRequired, setPropsRequired] = useState("");
  const [outfitNotes, setOutfitNotes] = useState("");
  const [equipmentRequired, setEquipmentRequired] = useState("Sony FX3, Nanlite tubes");
  const [finalShootStatus, setFinalShootStatus] = useState("Planning");

  // Create Content Calendar Item State
  const [showContentForm, setShowContentForm] = useState(false);
  const [editingContentId, setEditingContentId] = useState<string | null>(null);
  const [conDate, setConDate] = useState("2026-06-23");
  const [conClientId, setConClientId] = useState(clients[0]?.id || "");
  const [conPlatform, setConPlatform] = useState<Platform | string>("Instagram");
  const [contentType, setContentType] = useState("Carousel");
  const [topic, setTopic] = useState("");
  const [capStatus, setCapStatus] = useState<"Drafting" | "Completed" | "Approved">("Drafting");
  const [designStatus, setDesignStatus] = useState<"Not Started" | "In Progress" | "In Review" | "Completed">("Not Started");
  const [postingStatus, setPostingStatus] = useState<"Unscheduled" | "Scheduled" | "Posted">("Unscheduled");
  const [assignedPersonId, setAssignedPersonId] = useState(employees[0]?.id || "");

  const handleCreateShoot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) return;

    if (editingShootId) {
      const existing = shoots.find(s => s.id === editingShootId);
      const updatedShoot: ShootPlan = {
        id: editingShootId,
        clientId: shootClientId,
        shootDate,
        shootTime,
        location,
        shootType,
        teamAssigned: existing?.teamAssigned || [employees[0]?.id || "e-8"],
        modelsRequired,
        productsRequired: productsRequired || existing?.productsRequired || "",
        propsRequired: propsRequired || existing?.propsRequired || "",
        shotList: existing?.shotList || ["Introductory Establishing Shot", "Macro detailed closeups"],
        reelConcepts: existing?.reelConcepts || "Behind the scenes mood transition",
        photoConcepts: existing?.photoConcepts || "Detailed high shadows portrait edit",
        outfitNotes,
        equipmentRequired,
        clientConfirmationStatus: existing?.clientConfirmationStatus || "Confirmed",
        finalShootStatus,
      };
      onUpdateShoot(updatedShoot);
      setEditingShootId(null);
      setShowShootForm(false);
      setLocation("");
      return;
    }

    const newShoot: ShootPlan = {
      id: `s-${Date.now()}`,
      clientId: shootClientId,
      shootDate,
      shootTime,
      location,
      shootType,
      teamAssigned: [employees[0]?.id || "e-8"],
      modelsRequired,
      productsRequired,
      propsRequired,
      shotList: ["Introductory Establishing Shot", "Macro detailed closeups"],
      reelConcepts: "Behind the scenes mood transition",
      photoConcepts: "Detailed high shadows portrait edit",
      outfitNotes,
      equipmentRequired,
      clientConfirmationStatus: "Confirmed",
      finalShootStatus,
    };
    onAddShoot(newShoot);
    setShowShootForm(false);
    setLocation("");
  };

  const handleCreateContent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    if (editingContentId) {
      const existing = contentCalendar.find(c => c.id === editingContentId);
      const updatedCon: ContentCalendarItem = {
        id: editingContentId,
        date: conDate,
        clientId: conClientId,
        platform: conPlatform as Platform,
        contentType,
        topic,
        captionStatus: capStatus,
        designStatus,
        approvalStatus: existing?.approvalStatus || (capStatus === "Approved" ? "Approved" : "Pending"),
        postingStatus,
        assignedPersonId,
      };
      onUpdateContent(updatedCon);
      setEditingContentId(null);
      setShowContentForm(false);
      setTopic("");
      return;
    }

    const newCon: ContentCalendarItem = {
      id: `cc-${Date.now()}`,
      date: conDate,
      clientId: conClientId,
      platform: conPlatform as Platform,
      contentType,
      topic,
      captionStatus: capStatus,
      designStatus,
      approvalStatus: capStatus === "Approved" ? "Approved" : "Pending",
      postingStatus,
      assignedPersonId,
    };
    onAddContent(newCon);
    setShowContentForm(false);
    setTopic("");
  };

  const getBrandName = (id: string) => clients.find(c => c.id === id)?.brandName || "No Brand";
  const getEmployeeName = (id: string) => employees.find(e => e.id === id)?.name || "Unassigned";

  const getPlatformIcon = (plt: string) => {
    switch (plt) {
      case "Instagram": return <Instagram className="w-4 h-4 text-pink-400" />;
      case "Facebook": return <Facebook className="w-4 h-4 text-blue-500" />;
      case "LinkedIn": return <Linkedin className="w-4 h-4 text-blue-400" />;
      case "YouTube": return <Youtube className="w-4 h-4 text-red-500" />;
      case "WhatsApp": return <MessageSquare className="w-4 h-4 text-green-400" />;
      default: return <Map className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER BANNER */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cyan-400" /> Content & Production Schedule
          </h2>
          <p className="text-xs text-slate-400">
            Orchestrate social media posting workflows or plan premium photo/video brand shoot logistics.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setActiveSub("calendar");
              setShowShootForm(false);
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all border ${
              activeSub === "calendar" ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-white/5 text-slate-300 border-white/10"
            }`}
          >
            Multi-Platform Content Calendar
          </button>
          <button
            onClick={() => {
              setActiveSub("shoots");
              setShowContentForm(false);
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all border ${
              activeSub === "shoots" ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-white/5 text-slate-300 border-white/10"
            }`}
          >
            Shoot Production Plans ({shoots.length})
          </button>
        </div>
      </div>

      {activeSub === "calendar" ? (
        /* CONTENT CALENDAR MODULE */
        <div className="space-y-6">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div className="flex gap-4 text-xs">
              <select className="bg-slate-900 border border-white/10 p-2 rounded-lg text-slate-200" value={filterPlatform} onChange={(e) => setFilterPlatform(e.target.value)}>
                <option value="">All Platforms</option>
                <option value="Instagram">Instagram</option>
                <option value="Facebook">Facebook</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="YouTube">YouTube</option>
                <option value="WhatsApp">WhatsApp</option>
              </select>
              <select className="bg-slate-900 border border-white/10 p-2 rounded-lg text-slate-200" value={filterClient} onChange={(e) => setFilterClient(e.target.value)}>
                <option value="">All Clients</option>
                {clients.map(c => <option key={c.id} value={c.id}>{c.brandName}</option>)}
              </select>
            </div>

            <button
              onClick={() => setShowContentForm(!showContentForm)}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Post Topic
            </button>
          </div>

          {showContentForm && (
            /* CONENT ENTRY FORM */
            <form onSubmit={handleCreateContent} className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4 text-xs">
              <h3 className="font-bold text-sm text-cyan-400">
                {editingContentId ? "✏ Edit Calendar Content Slot" : "Schedule Post Topic"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Publish Date</label>
                  <input type="date" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-100" value={conDate} onChange={(e) => setConDate(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Client Brand</label>
                  <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-300" value={conClientId} onChange={(e) => setConClientId(e.target.value)}>
                    {clients.map(c => <option key={c.id} value={c.id}>{c.brandName}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Target Channel</label>
                  <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-300" value={conPlatform} onChange={(e) => setConPlatform(e.target.value)}>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="YouTube">YouTube</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Google My Business">Google My Business</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Content Format</label>
                  <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-100" placeholder="Carousel / Reel / Thread" value={contentType} onChange={(e) => setContentType(e.target.value)} />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">Topic Idea & Creative Outline</label>
                <input required type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-slate-100" placeholder="e.g. ASMR sourdough crunch sourdough reveals..." value={topic} onChange={(e) => setTopic(e.target.value)} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Caption Status</label>
                  <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-350" value={capStatus} onChange={(e) => setCapStatus(e.target.value as any)}>
                    <option value="Drafting">Drafting</option>
                    <option value="Completed">Completed</option>
                    <option value="Approved">Approved</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Design Assets Status</label>
                  <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-350" value={designStatus} onChange={(e) => setDesignStatus(e.target.value as any)}>
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="In Review">In Review</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Posting Status</label>
                  <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-350" value={postingStatus} onChange={(e) => setPostingStatus(e.target.value as any)}>
                    <option value="Unscheduled">Unscheduled</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Posted">Posted</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Lead Specialist Assigned</label>
                  <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-350" value={assignedPersonId} onChange={(e) => setAssignedPersonId(e.target.value)}>
                    {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="flex gap-2">
                <button type="submit" className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg uppercase tracking-wider">
                  {editingContentId ? "Save content changes" : "Lock Calendar Content slot"}
                </button>
                {editingContentId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingContentId(null);
                      setShowContentForm(false);
                      setTopic("");
                    }}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-slate-300 font-bold rounded-lg uppercase"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          )}

          {/* CALENDAR SPREADSHEET CARD LISTING */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden">
            <div className="p-4 bg-white/5 border-b border-white/5 text-xs font-bold text-slate-300">
              Content Pipeline List view
            </div>
            <div className="divide-y divide-white/5">
              {contentCalendar
                .filter(item => !filterPlatform || item.platform === filterPlatform)
                .filter(item => !filterClient || item.clientId === filterClient)
                .map(item => (
                  <div key={item.id} className="p-4 flex flex-col md:flex-row justify-between md:items-center gap-4 hover:bg-white/5 transition-all text-xs">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-white/5 rounded-lg border border-white/5 flex-shrink-0">
                        {getPlatformIcon(item.platform)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-100 flex items-center gap-2">
                          <span>{item.topic}</span>
                          <span className="px-2 py-0.5 bg-cyan-400/10 text-cyan-300 rounded text-[9px] font-black">{item.contentType}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1 flex gap-2">
                          <span className="font-bold text-cyan-400">{getBrandName(item.clientId)}</span>
                          <span>•</span>
                          <span>Assigned: {getEmployeeName(item.assignedPersonId)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex gap-1">
                        <span className="px-2 py-0.5 bg-white/5 rounded-[4px] border border-white/5 text-[9px] text-slate-300">Caption: {item.captionStatus}</span>
                        <span className="px-2 py-0.5 bg-white/5 rounded-[4px] border border-white/5 text-[9px] text-slate-300">Design: {item.designStatus}</span>
                      </div>
                      <span className={`px-2 py-1 text-[9px] font-bold rounded-lg ${
                        item.postingStatus === "Posted"
                          ? "bg-green-500/20 text-green-300"
                          : item.postingStatus === "Scheduled"
                          ? "bg-cyan-500/20 text-cyan-300 animate-pulse"
                          : "bg-white/5 text-slate-400"
                      }`}>{item.postingStatus.toUpperCase()}</span>
                      <span className="text-[11px] text-slate-400 font-bold">{item.date}</span>
                      
                      <div className="flex items-center gap-1 ml-3">
                        <button
                          onClick={() => {
                            setEditingContentId(item.id);
                            setConDate(item.date);
                            setConClientId(item.clientId);
                            setConPlatform(item.platform);
                            setContentType(item.contentType);
                            setTopic(item.topic);
                            setCapStatus(item.captionStatus);
                            setDesignStatus(item.designStatus);
                            setPostingStatus(item.postingStatus);
                            setAssignedPersonId(item.assignedPersonId);
                            setShowContentForm(true);
                          }}
                          className="p-1 hover:bg-cyan-500/15 text-cyan-400 hover:text-cyan-300 rounded cursor-pointer"
                          title="Edit other live details"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteContent(item.id)}
                          className="p-1 hover:bg-red-500/10 text-red-400 hover:text-red-300 rounded cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      ) : (
        /* SHOOT PRODUCTION MODULE */
        <div className="space-y-6">
          <div className="flex justify-end">
            <button
              onClick={() => setShowShootForm(!showShootForm)}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer"
            >
              <Camera className="w-4 h-4" /> Create Shoot production plan
            </button>
          </div>

          {showShootForm && (
            <form onSubmit={handleCreateShoot} className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4 text-xs">
              <h3 className="font-bold text-sm text-cyan-400">
                {editingShootId ? "✏ Edit Production Field Shoot" : "Organize Field Shoot"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-304">Brand</label>
                  <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-300" value={shootClientId} onChange={(e) => setShootClientId(e.target.value)}>
                    {clients.map(c => <option key={c.id} value={c.id}>{c.brandName}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-304">Shoot Date</label>
                  <input type="date" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-100" value={shootDate} onChange={(e) => setShootDate(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-304">Time Window</label>
                  <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-100" placeholder="11:30 AM" value={shootTime} onChange={(e) => setShootTime(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-304">Shoot Location</label>
                  <input required type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-100" placeholder="e.g. Bandra Bistro, Mumbai" value={location} onChange={(e) => setLocation(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-304">Shoot Type Concept</label>
                  <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-105" placeholder="Editorial, ASMR reel package" value={shootType} onChange={(e) => setShootType(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-304">Models Scheduled</label>
                  <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-105" value={modelsRequired} onChange={(e) => setModelsRequired(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-34">Gears Required</label>
                  <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-105" value={equipmentRequired} onChange={(e) => setEquipmentRequired(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-304">Workflow Status</label>
                  <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-350" value={finalShootStatus} onChange={(e) => setFinalShootStatus(e.target.value)}>
                    <option value="Idea Stage">Idea Stage</option>
                    <option value="Planning">Planning</option>
                    <option value="Shot List Ready">Shot List Ready</option>
                    <option value="Shoot Completed">Shoot Completed</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2">
                <button type="submit" className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg uppercase tracking-wider">
                  {editingShootId ? "Save Shoot Changes" : "Lock Production Shoot run"}
                </button>
                {editingShootId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingShootId(null);
                      setShowShootForm(false);
                      setLocation("");
                    }}
                    className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-slate-300 font-bold rounded-lg uppercase"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          )}

          {/* LIST OF SHOOT PLANS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {shoots.map(s => (
              <div key={s.id} className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4 hover:border-cyan-400/20 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-2 py-0.5 rounded">PRODUCTION PLAN</span>
                      <h4 className="text-lg font-black text-slate-100 uppercase tracking-tight mt-1">
                        {getBrandName(s.clientId)}
                      </h4>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setEditingShootId(s.id);
                          setShootClientId(s.clientId);
                          setShootDate(s.shootDate);
                          setShootTime(s.shootTime);
                          setLocation(s.location);
                          setShootType(s.shootType);
                          setModelsRequired(s.modelsRequired);
                          setEquipmentRequired(s.equipmentRequired);
                          setFinalShootStatus(s.finalShootStatus);
                          setShowShootForm(true);
                        }}
                        className="p-1 hover:bg-cyan-500/15 text-cyan-400 hover:text-cyan-300 rounded cursor-pointer"
                        title="Edit shoot details even if live/completed"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteShoot(s.id)}
                        className="p-1 hover:bg-red-500/15 text-red-400 hover:text-red-300 rounded cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs pt-3 mt-3 border-t border-white/5">
                    <div className="space-y-1 font-medium text-slate-300">
                      <div>📍 <span className="font-bold text-slate-200">Location:</span> {s.location}</div>
                      <div>🕒 <span className="font-bold text-slate-200">Date/Time:</span> {s.shootDate} at {s.shootTime}</div>
                      <div>🎬 <span className="font-bold text-slate-200">Concept:</span> {s.shootType}</div>
                    </div>
                    <div className="space-y-1 font-medium text-slate-300">
                      <div>👥 <span className="font-bold text-slate-200">Models:</span> {s.modelsRequired}</div>
                      <div>⚙️ <span className="font-bold text-slate-200">Hardware:</span> {s.equipmentRequired}</div>
                      <div>📦 <span className="font-bold text-slate-200">Workflow:</span> <span className="text-cyan-400 font-bold">{s.finalShootStatus}</span></div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Crew roster active</span>
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded font-bold uppercase">{s.clientConfirmationStatus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

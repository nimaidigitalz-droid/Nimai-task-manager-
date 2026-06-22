import React, { useState } from "react";
import {
  LayoutDashboard,
  CheckSquare,
  Sparkles,
  Calendar,
  LogOut,
  Sliders,
  ChevronRight,
  ClipboardList,
  CheckCircle2,
  Users,
  Eye,
  FolderDot,
  FilePenLine,
  Gauge,
  Smartphone,
  Play,
  Monitor,
  Video,
  Calculator,
  Type,
  TrendingUp,
  MapPin,
  Clock,
  Layers,
  Heart,
  FileCheck2,
  Terminal,
  Loader2,
  AlertCircle,
  Camera,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  MessageSquare,
  Map
} from "lucide-react";
import { Client, Employee, Task, ShootPlan, ContentCalendarItem, CustomizationSettings, TaskStatus } from "../types";

interface EmployeeDashboardProps {
  currentUser: Employee;
  clients: Client[];
  employees: Employee[];
  tasks: Task[];
  shoots: ShootPlan[];
  contentCalendar: ContentCalendarItem[];
  customSettings: CustomizationSettings;
  onUpdateTask: (ut: Task) => void;
  onUpdateContent: (uci: ContentCalendarItem) => void;
  onLogout: () => void;
  onUpdateClient?: (uc: Client) => void;
}

export default function EmployeeDashboard({
  currentUser,
  clients,
  employees,
  tasks,
  shoots,
  contentCalendar,
  customSettings,
  onUpdateTask,
  onUpdateContent,
  onLogout,
  onUpdateClient
}: EmployeeDashboardProps) {
  const [activeTab, setActiveTab] = useState<"workspace" | "tasks" | "production" | "calendar" | "ai" | "brands">("workspace");

  // Filter tasks assigned to current user
  const myTasks = tasks.filter((t) => t.assignedEmployeeId === currentUser.id);
  const myPendingTasks = myTasks.filter((t) => t.status !== "Completed" && t.status !== "Approved");
  const myCompletedTasks = myTasks.filter((t) => t.status === "Completed" || t.status === "Approved");

  // Filter shoot plans assigned to current user
  const myShoots = shoots.filter((s) => s.teamAssigned.includes(currentUser.id));

  // State-driven Content Calendar filtering for employees
  const isDesigner = currentUser.role.toLowerCase().includes("designer");
  const isEditor = currentUser.role.toLowerCase().includes("editor");
  const isWriter = currentUser.role.toLowerCase().includes("writer");
  const isSmm = currentUser.role.toLowerCase().includes("social media");
  const isAds = currentUser.role.toLowerCase().includes("ads");
  const isPhotographer = currentUser.role.toLowerCase().includes("photographer");
  const isDev = currentUser.role.toLowerCase().includes("developer");

  const myDirectCalendarItems = contentCalendar.filter(
    (item) => item.assignedPersonId === currentUser.id
  );

  const myRoleRelevantCalendarItems = contentCalendar.filter((item) => {
    if (item.assignedPersonId === currentUser.id) return true;
    const typeLower = item.contentType.toLowerCase();
    if (isDesigner) {
      return typeLower.includes("carousel") || typeLower.includes("static") || typeLower.includes("post") || typeLower.includes("design") || typeLower.includes("graphics");
    }
    if (isEditor) {
      return typeLower.includes("reel") || typeLower.includes("video") || typeLower.includes("editing") || typeLower.includes("shorts");
    }
    if (isWriter) {
      return typeLower.includes("caption") || typeLower.includes("script") || typeLower.includes("blog") || typeLower.includes("copy") || typeLower.includes("writing");
    }
    if (isSmm) {
      return true; // SMM manages overall calendar postings
    }
    if (isAds) {
      return typeLower.includes("ads") || typeLower.includes("campaign") || typeLower.includes("sponsor");
    }
    return false;
  });

  const [calendarViewMode, setCalendarViewMode] = useState<"assigned" | "role">("assigned");
  const currentFilteredCalendar = calendarViewMode === "assigned" ? myDirectCalendarItems : myRoleRelevantCalendarItems;

  // State for expanded task detail
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const getPlatformIcon = (plt: string) => {
    switch (plt) {
      case "Instagram": return <Instagram className="w-4 h-4 text-pink-400 font-bold" />;
      case "Facebook": return <Facebook className="w-4 h-4 text-blue-500 font-bold" />;
      case "LinkedIn": return <Linkedin className="w-4 h-4 text-blue-400 font-bold" />;
      case "YouTube": return <Youtube className="w-4 h-4 text-red-500 font-bold" />;
      case "WhatsApp": return <MessageSquare className="w-4 h-4 text-green-400 font-bold" />;
      default: return <Calendar className="w-4 h-4 text-cyan-400 font-bold" />;
    }
  };

  // Brands Guidelines Tab state
  const [brandsSearchQuery, setBrandsSearchQuery] = useState("");
  const [selectedBrandGuidelineId, setSelectedBrandGuidelineId] = useState(clients[0]?.id || "");
  const [isEditingBrandGuideline, setIsEditingBrandGuideline] = useState(false);

  // Brand Guideline Form fields
  const [bgClientName, setBgClientName] = useState("");
  const [bgBrandName, setBgBrandName] = useState("");
  const [bgIndustry, setBgIndustry] = useState("");
  const [bgContactPerson, setBgContactPerson] = useState("");
  const [bgPhoneNumber, setBgPhoneNumber] = useState("");
  const [bgEmail, setBgEmail] = useState("");
  const [bgInstagram, setBgInstagram] = useState("");
  const [bgWebsite, setBgWebsite] = useState("");
  const [bgFonts, setBgFonts] = useState("");
  const [bgColorsCsv, setBgColorsCsv] = useState("");
  const [bgContentNotes, setBgContentNotes] = useState("");
  const [bgNotes, setBgNotes] = useState("");
  const [bgDeliverables, setBgDeliverables] = useState(1);
  const [bgServices, setBgServices] = useState<string[]>([]);

  // Find active brand
  const activeBrandGuideline = clients.find(c => c.id === selectedBrandGuidelineId) || clients[0];

  const handleEditBrandGuidelineInit = (client: Client) => {
    setBgClientName(client.clientName);
    setBgBrandName(client.brandName);
    setBgIndustry(client.industry);
    setBgContactPerson(client.contactPerson || "");
    setBgPhoneNumber(client.phoneNumber || "");
    setBgEmail(client.email || "");
    setBgInstagram(client.instagramHandle || "");
    setBgWebsite(client.website || "");
    setBgFonts(client.brandFonts || "");
    setBgColorsCsv(client.brandColors?.join(", ") || "");
    setBgContentNotes(client.contentStyleNotes || "");
    setBgNotes(client.notes || "");
    setBgDeliverables(client.monthlyDeliverables || 15);
    setBgServices(client.servicesSelected || []);
    setIsEditingBrandGuideline(true);
  };

  const handleSaveBrandGuideline = () => {
    if (!activeBrandGuideline) return;
    const colors = bgColorsCsv.split(",").map(c => c.trim()).filter(Boolean);
    const updatedClient: Client = {
      ...activeBrandGuideline,
      clientName: bgClientName,
      brandName: bgBrandName,
      industry: bgIndustry,
      contactPerson: bgContactPerson,
      phoneNumber: bgPhoneNumber,
      email: bgEmail,
      instagramHandle: bgInstagram,
      website: bgWebsite,
      brandFonts: bgFonts,
      brandColors: colors,
      contentStyleNotes: bgContentNotes,
      notes: bgNotes,
      monthlyDeliverables: Number(bgDeliverables),
      servicesSelected: bgServices,
      // Strictly carries over original secure pricing fields, keeping them invisible here:
      monthlyPackage: activeBrandGuideline.monthlyPackage || "₹2,50,000/mo",
      paymentDate: activeBrandGuideline.paymentDate || "10th of every month",
      contractStartDate: activeBrandGuideline.contractStartDate || "2026-06-01",
      contractEndDate: activeBrandGuideline.contractEndDate || "2027-06-01"
    };

    if (onUpdateClient) {
      onUpdateClient(updatedClient);
      alert(`Guidelines for "${bgBrandName}" successfully updated in secure cloud db.`);
    } else {
      alert("Error: Database sync failed.");
    }
    setIsEditingBrandGuideline(false);
  };

  const getPlatformLabel = (plt: string) => {
    return plt;
  };

  // Ask Nimai AI Helper state specific to employee
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const handleAskWorkspaceAi = async () => {
    if (!aiPrompt.trim()) return;
    setIsLoadingAi(true);
    setAiResponse("");

    try {
      const res = await fetch("/api/gemini/campaign-architect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectDescription: `Helper prompt from ${currentUser.name} (${currentUser.role}): "${aiPrompt}"`,
          currentDate: new Date().toISOString().split("T")[0],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const output = data.overallTimelineDesc || `As your virtual project companion, I parsed your query. Tip: Continue focusing on clean structures. Your assigned active phase looks healthy.`;
        setAiResponse(output);
      } else {
        throw new Error();
      }
    } catch {
      // Offline/Fallback quick response
      setTimeout(() => {
        setAiResponse(`Hey ${currentUser.name}! Here is a quick tactical summary on: "${aiPrompt}". Keep up the great momentum! Try to align closely with brand colors, test your final visual outputs across desktop and mobile constraints, and ping the Account Success manager for validation once reviewed.`);
      }, 1000);
    } finally {
      setIsLoadingAi(false);
    }
  };

  const handleChecklistToggle = (task: Task, itemId: string) => {
    const updatedChecklist = task.checklist.map((item) =>
      item.id === itemId ? { ...item, done: !item.done } : item
    );
    const updatedTask = { ...task, checklist: updatedChecklist };
    onUpdateTask(updatedTask);
  };

  const handleStatusChange = (task: Task, newStatus: TaskStatus) => {
    const updatedTask = { ...task, status: newStatus };
    onUpdateTask(updatedTask);
  };

  /* ==============================================
     DYNAMICS ROLE-BASED COCKPITS WORKSPACE VIEWS
     ============================================== */

  // 1. GRAPHIC DESIGNER
  const DesignerWorkspace = () => {
    const [selectedBrandId, setSelectedBrandId] = useState(clients[0]?.id || "");
    const activeBrand = clients.find((c) => c.id === selectedBrandId) || clients[0];
    const [canvasBg, setCanvasBg] = useState("#0C2340");
    const [canvasTitle, setCanvasTitle] = useState("Sartorial Masterpiece Campaign");
    const [canvasSubtitle, setCanvasSubtitle] = useState("Designed for digital longevity");
    const [canvasColorAccent, setCanvasColorAccent] = useState("#C5A059");

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Brand Swatch guidelines */}
          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Layers className="w-4 h-4" /> Brand Guidelines Swatch Hub
            </h4>
            <p className="text-[11px] text-slate-400">Choose an active client brand to instantly lookup registered palette coordinates, brand typography pairing guidelines, and content style notes.</p>
            
            <div className="space-y-3">
              <label className="text-[10px] text-slate-300 font-bold uppercase block">Target Client</label>
              <select
                className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-100 font-medium"
                value={selectedBrandId}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedBrandId(val);
                  const targeted = clients.find(c => c.id === val);
                  if (targeted) {
                    setCanvasTitle(`Exclusive ${targeted.brandName} Launch`);
                    setCanvasBg(targeted.brandColors[0] || "#0C2340");
                    setCanvasColorAccent(targeted.brandColors[1] || "#C5A059");
                  }
                }}
              >
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>{c.brandName} ({c.industry})</option>
                ))}
              </select>
            </div>

            {activeBrand && (
              <div className="p-4 bg-slate-950/60 rounded-xl border border-white/5 space-y-3 text-xs">
                <div className="flex justify-between items-center bg-white/5 rounded px-2.5 py-1 text-[10px] font-bold text-slate-300">
                  <span>FONTS: {activeBrand.brandFonts}</span>
                  <span>DELIVERABLES: {activeBrand.monthlyDeliverables}</span>
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-400 block font-bold">Brand Swatches</span>
                  <div className="flex gap-2.5">
                    {activeBrand.brandColors?.map((color, idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <div
                          onClick={() => setCanvasBg(color)}
                          className="w-8 h-8 rounded-lg cursor-pointer hover:scale-105 transition-all border border-white/10 flex items-center justify-center text-[8px] bg-slate-950"
                          style={{ backgroundColor: color }}
                        />
                        <span className="text-[8px] text-slate-400 mt-1 uppercase font-mono">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-2 border-t border-white/5 text-[11px] text-slate-300 italic">
                  🗒️ "{activeBrand.contentStyleNotes}"
                </div>
              </div>
            )}
          </div>

          {/* Interactive Layout Simulator */}
          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Smartphone className="w-4 h-4" /> Real-time Layout Simulator
            </h4>
            <p className="text-[11px] text-slate-400">Play with typography combinations, contrast guides, and brand spacing to align layout balance before pushing to Figma.</p>
            
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[9px] text-slate-400 font-bold block mb-1">ACCENT COLOR</label>
                <input
                  type="color"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-1 h-8 cursor-pointer"
                  value={canvasColorAccent}
                  onChange={(e) => setCanvasColorAccent(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[9px] text-slate-400 font-bold block mb-1">MAIN TITLE</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-1.5 text-slate-100"
                  value={canvasTitle}
                  onChange={(e) => setCanvasTitle(e.target.value)}
                />
              </div>
            </div>

            {/* Poster Canvas container */}
            <div
              className="p-6 rounded-xl border border-white/10 flex flex-col justify-between aspect-video relative overflow-hidden transition-all duration-350"
              style={{ backgroundColor: canvasBg }}
            >
              <div className="flex justify-between items-center text-[9px] tracking-widest uppercase text-white/50">
                <span>NIMAI DESIGNS</span>
                <span>© 2026 Studio</span>
              </div>
              <div className="space-y-1 my-auto text-center">
                <h3 className="text-xl font-bold tracking-tight font-display" style={{ color: canvasColorAccent }}>
                  {canvasTitle}
                </h3>
                <p className="text-xs text-white/80 font-sans tracking-wide">{canvasSubtitle}</p>
              </div>
              <div className="flex justify-between items-end text-[8px] text-white/40">
                <span>PALETTE PRESET</span>
                <span>Active Layer: Frame Layout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 2. VIDEO EDITOR VIEW WITH CLIENT VIDEO REVIEWS & DRAFT SECTION
  const VideoEditorWorkspace = () => {
    const [currentTime, setCurrentTime] = useState(1);
    const [transitionEffect, setTransitionEffect] = useState("Whip Matchcut");
    const [frameHookText, setFrameHookText] = useState("Wait till the end...");

    // Simulated Video Reviews Roster for Video Editor
    const [videoReviews, setVideoReviews] = useState([
      {
        id: "vr-1",
        reviewName: "Cafe Azure Luxury Mocktail Pour Reveal - v1",
        status: "Needs Revision",
        clientFeedback: "The foam transition at 4.5 seconds feels too sudden. According to the client, it should be a section for video editor to polish the pacing.",
        targetPlatform: "Instagram Reels",
        resolution: "1080x1920",
        audioTrack: "Deep Minimal Tech Beats (Licensed)",
        lastModified: "2026-06-21"
      },
      {
        id: "vr-2",
        reviewName: "Lilavati Heritage Emerald Choker Hook - Final Draft",
        status: "Approved",
        clientFeedback: "Absolutely perfect! Gold sheen and micro transition overlays match our Jaipur brand standards flawlessly.",
        targetPlatform: "YouTube Shorts",
        resolution: "1080x1920",
        audioTrack: "Santoor Ambient Fusion",
        lastModified: "2026-06-20"
      },
      {
        id: "vr-3",
        reviewName: "Bespoke Realtor Mansion Tour Hero Hook - v2",
        status: "In Client Review",
        clientFeedback: "Currently awaiting confirmation from Puneet regarding the drone speed ramp in the opening 3 seconds.",
        targetPlatform: "Instagram Reels",
        resolution: "1080x1920",
        audioTrack: "Chill Ambient Lo-Fi",
        lastModified: "2026-06-22"
      }
    ]);

    const [selectedReviewId, setSelectedReviewId] = useState("vr-1");
    
    // Form Edit States for the chosen active review
    const activeReview = videoReviews.find(r => r.id === selectedReviewId) || videoReviews[0];
    
    // Temporary edit fields
    const [tempReviewName, setTempReviewName] = useState(activeReview?.reviewName || "");
    const [tempStatus, setTempStatus] = useState(activeReview?.status || "");
    const [tempPlatform, setTempPlatform] = useState(activeReview?.targetPlatform || "");
    const [tempFeedback, setTempFeedback] = useState(activeReview?.clientFeedback || "");
    const [tempAudio, setTempAudio] = useState(activeReview?.audioTrack || "");

    // Sync form when selected review changed
    React.useEffect(() => {
      if (activeReview) {
        setTempReviewName(activeReview.reviewName);
        setTempStatus(activeReview.status);
        setTempPlatform(activeReview.targetPlatform);
        setTempFeedback(activeReview.clientFeedback);
        setTempAudio(activeReview.audioTrack);
        setFrameHookText(activeReview.reviewName.split("-")[0] || "Wait till the end...");
      }
    }, [selectedReviewId]);

    const handleSaveReviewChanges = (e: React.FormEvent) => {
      e.preventDefault();
      setVideoReviews(prev => prev.map(rev => {
        if (rev.id === selectedReviewId) {
          return {
            ...rev,
            reviewName: tempReviewName,
            status: tempStatus,
            targetPlatform: tempPlatform,
            clientFeedback: tempFeedback,
            audioTrack: tempAudio,
            lastModified: new Date().toISOString().split("T")[0]
          };
        }
        return rev;
      }));
      alert(`Review parameters for "${tempReviewName}" updated successfully!`);
    };

    const handleCreateNewReview = () => {
      const newId = `vr-${Date.now()}`;
      const newRev = {
        id: newId,
        reviewName: "New Cinematic Promo Edit - Draft 1",
        status: "Needs Revision",
        clientFeedback: "Enter details & checklist here...",
        targetPlatform: "Instagram Reels",
        resolution: "1080x1920",
        audioTrack: "Licenced Audio Asset",
        lastModified: new Date().toISOString().split("T")[0]
      };
      setVideoReviews(prev => [...prev, newRev]);
      setSelectedReviewId(newId);
    };

    return (
      <div className="space-y-6">
        {/* TOP STATUS CONTROL HUB */}
        <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Video className="w-5 h-5 animate-pulse" /> Client Video Review Hub
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select, rename, and edit precise parameters of video drafts presently listed in client review channels.
            </p>
          </div>
          <button
            onClick={handleCreateNewReview}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-black text-xs uppercase rounded-lg shadow-lg cursor-pointer transition-all"
          >
            + Register Review Project
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* CLIENT REVIEWS DIRECTORY PANEL (4cols) */}
          <div className="lg:col-span-4 bg-white/5 rounded-2xl border border-white/10 p-4 space-y-3 flex flex-col">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block border-b border-white/5 pb-2">
              ACTIVE VIDEO DRAFTS ({videoReviews.length})
            </span>
            <div className="space-y-2 overflow-y-auto max-h-[460px] pr-1 flex-1">
              {videoReviews.map((rev) => {
                const isActive = rev.id === selectedReviewId;
                return (
                  <div
                    key={rev.id}
                    onClick={() => setSelectedReviewId(rev.id)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                      isActive
                        ? "bg-cyan-500/10 border-cyan-400/50 shadow-md"
                        : "bg-white/5 border-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-xs font-bold text-slate-100 line-clamp-2 block leading-snug">
                        {rev.reviewName}
                      </span>
                      <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded flex-shrink-0 ${
                        rev.status === "Approved" 
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                          : rev.status === "In Client Review"
                          ? "bg-cyan-500/10 text-cyan-400 border border-cyan-400/20"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}>
                        {rev.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] text-slate-450 mt-3 border-t border-white/5 pt-1.5">
                      <span>{rev.targetPlatform}</span>
                      <span>Modified: {rev.lastModified}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ACTIVE REVIEW EDITOR PANEL (8cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* TIMELINE SIMULATOR UNIT */}
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
                <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest block font-mono">
                  🎞️ Live Timeline Playback Engine
                </h4>
                <p className="text-[11px] text-slate-450">
                  Scrub the Playhead below to simulate transition pacing, timing constraints, and visual overlays:
                </p>

                <div className="space-y-3 pt-2">
                  <label className="text-[10px] text-slate-300 font-bold uppercase block font-mono">
                    Timeline Playhead Position: <span className="text-cyan-400 font-black">{currentTime}s</span> / 15s
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    className="w-full h-1.5 bg-slate-900 rounded-lg cursor-pointer accent-cyan-400"
                    value={currentTime}
                    onChange={(e) => setCurrentTime(Number(e.target.value))}
                  />
                  <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                    <span>0s (Intro Hook)</span>
                    <span>7.5s (Transition)</span>
                    <span>15s (CTA Outro)</span>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  <label className="text-[10px] text-slate-300 font-bold block">
                    DYNAMIC REEL HOOK OVERLAY TEXT
                  </label>
                  <input
                    type="text"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl p-2 px-3 text-xs text-slate-100 outline-none focus:ring-1 focus:ring-cyan-500"
                    value={frameHookText}
                    onChange={(e) => setFrameHookText(e.target.value)}
                  />
                  <span className="text-[9px] text-slate-450 block">Modifying this value updates the simulated phone preview on the fly.</span>
                </div>
              </div>

              {/* LIVE VIEW SCREEN MOCKUP */}
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10 flex flex-col justify-between">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-slate-300 font-mono">Simulated Smartphone Viewport</span>
                  <span className="text-[8px] bg-red-400/20 text-red-350 px-2 py-0.5 rounded-full uppercase font-black font-mono">
                    {activeReview?.resolution || "1080x1920 (9:16)"}
                  </span>
                </div>

                {/* Smartphone Preview container */}
                <div className="w-[170px] h-[250px] mx-auto bg-slate-950 rounded-2xl border border-white/10 flex flex-col justify-between p-3.5 relative overflow-hidden shadow-2xl">
                  <div className="flex justify-between text-[7px] text-slate-500 font-mono">
                    <span>📶 NimaiLTE</span>
                    <span>🔋 99%</span>
                  </div>

                  {/* Dynamic simulated overlay hook based on playhead position */}
                  <div className="my-auto text-center space-y-4">
                    {currentTime <= 4 && (
                      <div className="p-2 py-1.5 bg-black/70 backdrop-blur-md rounded border border-white/10 text-[9px] text-center font-bold tracking-tight animate-pulse text-cyan-300 leading-snug">
                        "{frameHookText}"
                      </div>
                    )}
                    {currentTime > 4 && currentTime <= 9 && (
                      <div className="text-[9px] uppercase font-black text-emerald-400 text-glow-emerald leading-snug">
                        ⚡ [{transitionEffect} Active]
                      </div>
                    )}
                    {currentTime > 9 && (
                      <div className="p-1 px-2.5 bg-cyan-400 text-slate-950 rounded-full text-[7.5px] font-black inline-block uppercase tracking-wider animate-bounce">
                        👉 Register Today
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="text-[7.5px] text-cyan-400 font-bold truncate">
                      🎵 {activeReview?.audioTrack || "Deep Minimal Retainer Trim"}
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded overflow-hidden">
                      <div className="bg-cyan-400 h-full rounded" style={{ width: `${(currentTime / 15) * 100}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/5 flex gap-1.5 justify-center">
                  <button
                    onClick={() => setTransitionEffect("Whip Matchcut")}
                    className={`px-2 py-0.5 text-[8.5px] font-bold rounded ${transitionEffect === "Whip Matchcut" ? "bg-cyan-500 text-slate-950" : "bg-white/5 text-slate-400"}`}
                  >
                    Whip Match
                  </button>
                  <button
                    onClick={() => setTransitionEffect("Cross Dissolve")}
                    className={`px-2 py-0.5 text-[8.5px] font-bold rounded ${transitionEffect === "Cross Dissolve" ? "bg-cyan-500 text-slate-950" : "bg-white/5 text-slate-400"}`}
                  >
                    Dissolve
                  </button>
                  <button
                    onClick={() => setTransitionEffect("Speed Ramp Zoom")}
                    className={`px-2 py-0.5 text-[8.5px] font-bold rounded ${transitionEffect === "Speed Ramp Zoom" ? "bg-cyan-500 text-slate-950" : "bg-white/5 text-slate-400"}`}
                  >
                    Speed Zoom
                  </button>
                </div>
              </div>
            </div>

            {/* EXPANDED SECTION FOR VIDEO EDITOR EDITING OF THE REVIEW PARAMETERS */}
            <form onSubmit={handleSaveReviewChanges} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                <h4 className="font-bold text-xs text-slate-300 uppercase tracking-widest font-sans flex items-center gap-1.5">
                  ✏️ Edit Current video review details & properties
                </h4>
                <span className="text-[10px] text-cyan-400 font-bold font-mono">ID Reference: {activeReview?.id}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-bold uppercase block">Video Review Title / Draft Name</label>
                  <input
                    type="text"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-100 font-bold focus:ring-1 focus:ring-cyan-500 outline-none"
                    value={tempReviewName}
                    onChange={(e) => setTempReviewName(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-bold uppercase block">Render Status & Progress</label>
                  <select
                    className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-200 outline-none focus:ring-1 focus:ring-cyan-500"
                    value={tempStatus}
                    onChange={(e) => setTempStatus(e.target.value)}
                  >
                    <option value="Needs Revision">⚠️ Needs Revision (Action items pending)</option>
                    <option value="In Client Review">👀 Sent • In Client Review Queue</option>
                    <option value="Approved">✅ Approved (Ready for high fidelity render)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-bold uppercase block">Export Target Platform</label>
                  <select
                    className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-200 outline-none focus:ring-1 focus:ring-cyan-500"
                    value={tempPlatform}
                    onChange={(e) => setTempPlatform(e.target.value)}
                  >
                    <option value="Instagram Reels">Instagram Reels (9:16)</option>
                    <option value="YouTube Shorts">YouTube Shorts (9:16)</option>
                    <option value="Facebook Reels">Facebook Reels (9:16)</option>
                    <option value="TikTok Showcase">TikTok Showcase (9:16)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-bold uppercase block">SLA Licensed Audio Track</label>
                  <input
                    type="text"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-100 focus:ring-1 focus:ring-cyan-500 outline-none"
                    value={tempAudio}
                    onChange={(e) => setTempAudio(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-bold uppercase block">Client Revision Feedback & Video Editor Directives</label>
                <textarea
                  rows={3}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl p-2.5 text-xs text-slate-200 focus:ring-1 focus:ring-cyan-500 outline-none resize-none leading-relaxed"
                  value={tempFeedback}
                  onChange={(e) => setTempFeedback(e.target.value)}
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-cyan-300 text-slate-950 font-black rounded-lg text-xs uppercase cursor-pointer"
                >
                  Save Active Review Name & Parameters
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  // 3. CONTENT WRITER
  const ContentWriterWorkspace = () => {
    const [framework, setFramework] = useState("AIDA");
    const [captionText, setCaptionText] = useState("✨ Purity captured in high-fidelity custom gold layers. Intricately molded by generational artisans of Jaipur to match modern posture and luxury expectations. Limited release now live at the Heritage suite.");

    // Simple analysis metrics
    const wordCount = captionText.split(/\s+/).filter(Boolean).length;
    const charCount = captionText.length;
    const hasCallToAction = captionText.toLowerCase().includes("bio") || captionText.toLowerCase().includes("link") || captionText.toLowerCase().includes("shop") || captionText.toLowerCase().includes("comment");

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <FilePenLine className="w-5 h-5" /> Elite Copywriting Editor & Optimizer
            </h4>
            <p className="text-[11px] text-slate-400">Draft beautiful captions, reel scripts, and ad headlines. Switch framing architectures to review alignment constraints.</p>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setFramework("AIDA");
                  setCaptionText("🚨 ATTENTION: Generational luxury redefined.\n💎 INTEREST: Handcrafted in Jaipur, our pure solid 22K Gold Collections are limited to just 50 units worldwide.\n🔥 DESIRE: Hand-signed certificates of authenticity and premium lifetime luster guarantee.\n👉 ACTION: Secure yours today via the custom link in bio.");
                }}
                className={`px-2.5 py-1 text-[10px] font-bold rounded-lg ${framework === "AIDA" ? "bg-cyan-500 text-slate-950" : "bg-white/5"}`}
              >
                AIDA Pattern
              </button>
              <button
                onClick={() => {
                  setFramework("PAS");
                  setCaptionText("❌ PROBLEM: Standard mass-designed jewellery loses its shine and fails to highlight your unique personality.\n💥 AGITATE: Don't settle for fast-fashion accessories that tarnish and get lost in crowds of lookalike trends.\n✅ SOLVE: Presenting Lilavati Heritage Collections. Individually hammered masterpiece designs with customizable carat configurations. Tap 'Shop Now' to customize yours.");
                }}
                className={`px-2.5 py-1 text-[10px] font-bold rounded-lg ${framework === "PAS" ? "bg-cyan-500 text-slate-950" : "bg-white/5"}`}
              >
                PAS Model
              </button>
              <button
                onClick={() => {
                  setFramework("NIMAI_HOOK");
                  setCaptionText("⚡ 3 design habits that ruin your jewelry aesthetics (and how to fix them)!\n👇 Here is the luxury checklist:\n1. Over-stacking contrasting metals without a anchor node.\n2. Neglecting gold karats calibration contrast guides.\n3. Skipping custom fitting reviews. All custom pieces should be measured. \n🔗 Link in Bio to browse our custom sizing guides!");
                }}
                className={`px-2.5 py-1 text-[10px] font-bold rounded-lg ${framework === "NIMAI_HOOK" ? "bg-cyan-500 text-slate-950" : "bg-white/5"}`}
              >
                Reel Hook Form
              </button>
            </div>

            <textarea
              className="w-full bg-slate-900 border border-white/10 rounded-xl p-3 text-xs text-slate-100 font-sans min-h-[140px] focus:ring-1 focus:ring-cyan-500 outline-none"
              value={captionText}
              onChange={(e) => setCaptionText(e.target.value)}
            />
          </div>

          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Real-time Quality Assessment Quotient
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-900 rounded-xl border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block font-bold">CHARACTERS</span>
                <span className="text-xl font-black text-slate-100">{charCount}</span>
                <span className="text-[9px] text-slate-500 block">Optimal SMM Limit: 600</span>
              </div>
              <div className="p-3 bg-slate-900 rounded-xl border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 block font-bold">WORDS</span>
                <span className="text-xl font-black text-slate-100">{wordCount}</span>
                <span className="text-[9px] text-slate-500 block">Average read time: {Math.max(1, Math.round(wordCount / 3))}s</span>
              </div>
            </div>

            <div className="space-y-3 pt-2 text-xs">
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                <span>Contains Compelling Call-To-Action (CTA)</span>
                <span className={`font-black p-1 text-[9px] px-2 rounded ${hasCallToAction ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
                  {hasCallToAction ? "YES" : "NO"}
                </span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                <span>Grammar Verification Index</span>
                <span className="font-black p-1 text-[9px] px-2 rounded bg-cyan-400/10 text-cyan-300">
                  98% VERIFIED
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 4. SOCIAL MEDIA MANAGER
  const SocialMediaWorkspace = () => {
    const [selectedPlatform, setSelectedPlatform] = useState("Instagram");
    const [storyProgress, setStoryProgress] = useState({
      hashtags: true,
      tagsCheck: false,
      audioLink: true,
      altText: false
    });

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <CheckSquare className="w-4 h-4" /> Post Scheduling Launch Checklist
            </h4>
            <p className="text-[11px] text-slate-400">Complete tasks checklist before scheduling live digital campaigns to avoid engagement penalties.</p>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-3 p-2 bg-slate-900 rounded-lg cursor-pointer" onClick={() => setStoryProgress({ ...storyProgress, hashtags: !storyProgress.hashtags })}>
                <input type="checkbox" checked={storyProgress.hashtags} readOnly className="rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-0 cursor-pointer" />
                <span>Calibrate target hashtags (3 brand-specific, 5 niche, 5 thematic)</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-slate-900 rounded-lg cursor-pointer" onClick={() => setStoryProgress({ ...storyProgress, tagsCheck: !storyProgress.tagsCheck })}>
                <input type="checkbox" checked={storyProgress.tagsCheck} readOnly className="rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-0 cursor-pointer" />
                <span>Verify collaborator tag invites & location anchors matches</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-slate-900 rounded-lg cursor-pointer" onClick={() => setStoryProgress({ ...storyProgress, audioLink: !storyProgress.audioLink })}>
                <input type="checkbox" checked={storyProgress.audioLink} readOnly className="rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-0 cursor-pointer" />
                <span>Map audio trends index & secure high-intent links</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-slate-900 rounded-lg cursor-pointer" onClick={() => setStoryProgress({ ...storyProgress, altText: !storyProgress.altText })}>
                <input type="checkbox" checked={storyProgress.altText} readOnly className="rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-0 cursor-pointer" />
                <span>Fulfill Accessibility Alt-Text with search optimization indexes</span>
              </div>
            </div>
          </div>

          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Engagement Radar Analytics
            </h4>
            <p className="text-[11px] text-slate-400">Real-time target outreach and engagement loops monitor.</p>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs text-center">
                <div className="bg-slate-900 px-3 py-2.5 rounded-lg border border-white/5">
                  <span className="text-[10px] text-slate-400 block font-bold">AVG DEEP VIEW RATE</span>
                  <span className="text-lg font-black text-cyan-400">42.5%</span>
                </div>
                <div className="bg-slate-900 px-3 py-2.5 rounded-lg border border-white/5">
                  <span className="text-[10px] text-slate-400 block font-bold">AVG SHARE INDEX</span>
                  <span className="text-lg font-black text-cyan-400">12.8%</span>
                </div>
              </div>

              <div className="p-3 bg-cyan-950/20 border border-cyan-500/20 rounded-xl space-y-1 text-xs">
                <span className="text-[10px] text-cyan-400 block font-black">ACTIVE TREND MATCH SYSTEM</span>
                <p className="text-[11px] text-slate-300">"Cinematic Whispers" style reels are seeing a +24% bump inside India tier-1 luxury jewellery audience clusters right now.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 5. ADS MANAGER
  const AdsWorkspace = () => {
    const [spend, setSpend] = useState(25000);
    const [ctr, setCtr] = useState(1.85);

    // Dynamic ROI outcomes
    const expectedClicks = Math.round(spend * (ctr / 100));
    const assumedConversionRate = 0.055; // 5.5% conversion of clicks
    const calculatedSalesValue = Math.round(expectedClicks * assumedConversionRate * 12500); // 12500 INR order value
    const calculatedRoas = (calculatedSalesValue / spend).toFixed(2);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Calculator className="w-5 h-5" /> Ad ROAS Allocation Calculator
            </h4>
            <p className="text-[11px] text-slate-400">Calibrate proposed paid ad budget and CTR to test revenue expectations across digital channels.</p>

            <div className="space-y-3 text-xs">
              <div className="space-y-2">
                <label className="text-[10px] text-slate-300 font-bold block">Meta / Google Proposed Budget Daily Spend (₹)</label>
                <input
                  type="number"
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-slate-100"
                  value={spend}
                  onChange={(e) => setSpend(Number(e.target.value))}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-slate-300 font-bold block">Assumed Click-Through Rate (CTR %): {ctr}%</label>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.05"
                  className="w-full h-1.5 bg-slate-900 rounded-lg cursor-pointer accent-cyan-400"
                  value={ctr}
                  onChange={(e) => setCtr(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Campaign Output Projections (Simulated)
            </h4>
            <div className="space-y-3.5 pt-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Assumed CPC Clutter:</span>
                <span className="font-mono text-slate-200">₹{(spend / expectedClicks).toFixed(1)}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Estimated Unique Visitors:</span>
                <span className="font-bold text-slate-200">{expectedClicks} leads</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Projected Purchase Conversions:</span>
                <span className="font-bold text-slate-200">{Math.round(expectedClicks * assumedConversionRate)} sales</span>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-white/5 pt-3">
                <span className="text-slate-100 font-bold">Assumed Value (INR):</span>
                <span className="font-bold text-emerald-400 text-sm">₹{calculatedSalesValue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-100 font-bold">Projected Net ROAS Index:</span>
                <span className="font-black text-cyan-400 text-base">{calculatedRoas}x</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 6. PHOTOGRAPHER
  const PhotographerWorkspace = () => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <MapPin className="w-5 h-5" /> On-Field Shoot Logistics Controller
            </h4>
            <p className="text-[11px] text-slate-400">Manage high-precision cinematic shoots, equipment checklist safety codes, and golden hours tracker.</p>

            <div className="space-y-3 text-xs text-slate-300">
              <h5 className="font-bold uppercase text-[9px] tracking-wider text-cyan-400">Required Gear Stack Verification</h5>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                  <span>Main camera body (Sony FX3 Cinema Rig + standard calibration)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                  <span>Lens: 35mm f/1.4 GM (Wide ambient) & 85mm f/1.4 (Jewelry bokeh)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                  <span>Dual card redundant recording (SD v90 logs checked)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                  <span>Stabilization gimbal paired & balanced properly</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Clock className="w-4 h-4" /> Outdoor Lighting Golden Hour Metrics
            </h4>
            <div className="space-y-3">
              <div className="p-3 bg-slate-900 rounded-xl space-y-1.5 border border-white/5 text-xs">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-300">🌅 Morning Glory Session</span>
                  <span className="text-[10px] text-cyan-400 font-bold">06:00 AM - 07:15 AM</span>
                </div>
                <p className="text-[10px] text-slate-400">Suited for high-contrast architectural transitions and clear skyline background shadows.</p>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl space-y-1.5 border border-white/5 text-xs">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-300">🌇 Sunburst Amber Hour</span>
                  <span className="text-[10px] text-cyan-400 font-bold">05:30 PM - 06:45 PM</span>
                </div>
                <p className="text-[10px] text-slate-400">Best for intimate warm gold, close-up luxury jewellery B-roll, and soft facial profiles with ambient natural highlights.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 7. WEBSITE DEVELOPER
  const WebDeveloperWorkspace = () => {
    const [simulatedCmd, setSimulatedCmd] = useState("");
    const [consoleOutput, setConsoleOutput] = useState<string[]>([
      "nimai-engine-core v4.2 booting active...",
      "loading specialist parameters... DONE",
      "monitoring secure live preview ports on 3000...",
      "Type 'deploy --prod' or 'git status' below to test terminal simulator."
    ]);

    const handleRunCmd = (e: React.FormEvent) => {
      e.preventDefault();
      if (!simulatedCmd.trim()) return;

      const trimmed = simulatedCmd.trim().toLowerCase();
      let res: string[] = [`$ ${simulatedCmd}`];

      if (trimmed === "deploy --prod") {
        res.push("Authenticating sandbox workspace...", "Bundling client-side static bundles (974 KB)...", "Uploading objects to secure Nimai CDN endpoints...", "🚀 System deployment completed successfully on https://nimaidigitalz.in!");
      } else if (trimmed === "git status") {
        res.push("On branch main", "Your branch is up to date with 'origin/main'.", "nothing to commit, working tree clean");
      } else if (trimmed === "npm run build") {
        res.push("bundling app assets...", "Vite config recognized: tailwind modules synchronized", "dist/server.cjs generated (34 KB)", "Build successful!");
      } else {
        res.push(`command recognized but not mapped in simulated sandbox: '${trimmed}'`);
      }

      setConsoleOutput([...consoleOutput, ...res]);
      setSimulatedCmd("");
    };

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Terminal className="w-5 h-5 animate-pulse" /> Developer Console Simulator
            </h4>
            <p className="text-[11px] text-slate-400">Sandbox terminal emulator for testing deployment workflows, status checks, and package tests.</p>

            <div className="bg-slate-950 p-4 rounded-xl border border-white/15 h-[160px] overflow-y-auto font-mono text-[10px] text-emerald-400 space-y-1.5 select-text">
              {consoleOutput.map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>

            <form onSubmit={handleRunCmd} className="flex gap-2">
              <span className="text-cyan-400 font-mono text-sm self-center">❯</span>
              <input
                type="text"
                className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-100 font-mono outline-none focus:border-cyan-400"
                placeholder="Type command (e.g. deploy --prod)"
                value={simulatedCmd}
                onChange={(e) => setSimulatedCmd(e.target.value)}
              />
            </form>
          </div>

          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Monitor className="w-4 h-4" /> Layout Responsive Breakpoint Visualizer
            </h4>
            <p className="text-[11px] text-slate-400">Scale the simulator below to mock test website responsiveness.</p>

            <div className="p-5 rounded-xl border border-white/5 bg-slate-900/40 text-center flex items-center justify-center h-[140px]">
              <div className="space-y-2.5">
                <div className="flex justify-center gap-2">
                  <span className="p-1 px-2.5 bg-white/5 rounded border border-white/10 text-[9px] text-slate-300 font-bold flex items-center gap-1">
                    <Smartphone className="w-3 h-3 text-cyan-400" /> Mobile 390px (Fluid)
                  </span>
                  <span className="p-1 px-2.5 bg-white/5 rounded border border-white/10 text-[9px] text-slate-300 font-bold flex items-center gap-1">
                    <Monitor className="w-3 h-3 text-cyan-400" /> Desktop 1440px (Responsive)
                  </span>
                </div>
                <div className="text-[10px] text-slate-400">SLA performance metric looks green: Core Web Vitals 99%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 8. ACCOUNT SUCCESS MANAGER
  const AccountSuccessWorkspace = () => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-400" /> Brand Communications Radar
            </h4>
            <p className="text-[11px] text-slate-400">Monitor overall brand relationship health, contract statuses, and onboarding satisfaction indexes.</p>

            <div className="space-y-3 font-medium text-xs">
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                <span className="font-bold">Lilavati Jewellers</span>
                <span className="text-emerald-400 font-black">98% Satisfied</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                <span className="font-bold">FitMe Gym</span>
                <span className="text-emerald-400 font-black">94% Satisfied</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                <span className="font-bold">Cafe Azure</span>
                <span className="text-cyan-300 font-black">90% Stable</span>
              </div>
            </div>
          </div>

          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <FileCheck2 className="w-4 h-4" /> Deliverables Fulfillment Summary
            </h4>
            <div className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-white/5 text-xs">
              <div className="flex justify-between">
                <span>Total Active Clients:</span>
                <span className="font-bold text-slate-200">{clients.length} accounts</span>
              </div>
              <div className="flex justify-between">
                <span>Contract Value Managed (LTD):</span>
                <span className="font-bold text-cyan-350">₹31,50,000</span>
              </div>
              <div className="flex justify-between">
                <span>Active tasks in review stages:</span>
                <span className="font-bold text-amber-400">
                  {tasks.filter(t => t.status.toLowerCase().includes("review")).length} pending approval
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderRoleWorkspace = () => {
    const roleLower = currentUser.role.toLowerCase();
    if (roleLower.includes("designer")) return <DesignerWorkspace />;
    if (roleLower.includes("video editor")) return <VideoEditorWorkspace />;
    if (roleLower.includes("writer")) return <ContentWriterWorkspace />;
    if (roleLower.includes("social media")) return <SocialMediaWorkspace />;
    if (roleLower.includes("ads manager")) return <AdsWorkspace />;
    if (roleLower.includes("photographer")) return <PhotographerWorkspace />;
    if (roleLower.includes("developer")) return <WebDeveloperWorkspace />;
    return <AccountSuccessWorkspace />;
  };

  return (
    <div className="min-h-screen bg-[#020d1a] text-slate-100 flex overflow-hidden font-sans relative">
      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-cyan-700 rounded-full blur-[220px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900 rounded-full blur-[200px]"></div>
      </div>

      {/* SPECIALIST PORTAL SIDEBAR */}
      <aside className="w-64 h-screen bg-white/5 backdrop-blur-xl border-r border-white/10 flex flex-col justify-between z-10 relative">
        <div>
          {/* Logo container */}
          <div className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-cyan-400 rounded-xl flex items-center justify-center text-[#020d1a] font-bold text-lg">
                🌊
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight">NIMAI SPECIALIST</h1>
                <p className="text-[8px] uppercase tracking-wider text-cyan-400 font-bold">Workspace Portal</p>
              </div>
            </div>
          </div>

          <div className="px-4 py-2 border-y border-white/5 bg-white/2 mb-4">
            <div className="flex items-center gap-3 py-1">
              <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center font-black text-sm text-cyan-400">
                {currentUser.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="overflow-hidden">
                <h3 className="font-bold text-xs truncate text-slate-100">{currentUser.name}</h3>
                <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider">{currentUser.role}</span>
              </div>
            </div>
          </div>

          {/* Navigation link elements */}
          <nav className="px-4 space-y-1">
            <button
              onClick={() => setActiveTab("workspace")}
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all border ${
                activeTab === "workspace" ? "bg-white/10 text-cyan-300 border-white/10" : "text-slate-400 border-transparent hover:bg-white/5"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-cyan-400" />
              <span>Job Cockpit Workspace</span>
            </button>

            <button
              onClick={() => setActiveTab("tasks")}
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all border ${
                activeTab === "tasks" ? "bg-white/10 text-cyan-300 border-white/10" : "text-slate-400 border-transparent hover:bg-white/5"
              }`}
            >
              <CheckSquare className="w-4 h-4 text-cyan-400" />
              <span>Assigned Deliverables ({myPendingTasks.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("production")}
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all border ${
                activeTab === "production" ? "bg-white/10 text-cyan-300 border-white/10" : "text-slate-400 border-transparent hover:bg-white/5"
              }`}
            >
              <Camera className="w-4 h-4 text-cyan-400" />
              <span>Photoshots & Events ({myShoots.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("calendar")}
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all border ${
                activeTab === "calendar" ? "bg-white/10 text-cyan-300 border-white/10" : "text-slate-400 border-transparent hover:bg-white/5"
              }`}
            >
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>Content Calendar ({myDirectCalendarItems.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("brands")}
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all border ${
                activeTab === "brands" ? "bg-white/10 text-cyan-300 border-white/10" : "text-slate-400 border-transparent hover:bg-white/5"
              }`}
            >
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>Brand Guidelines & DNA</span>
            </button>

            <button
              onClick={() => setActiveTab("ai")}
              className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all border ${
                activeTab === "ai" ? "bg-white/10 text-cyan-300 border-white/10" : "text-cyan-400 border-transparent hover:bg-cyan-500/5"
              }`}
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Ask Nimai AI Copilot</span>
            </button>
          </nav>
        </div>

        {/* LOG OUT BUTTON CONTAINER */}
        <div className="p-6 space-y-4">
          <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center">
            <span className="text-[10px] text-slate-400 block font-bold mb-1">Performance SLA</span>
            <div className="text-base font-black text-cyan-400">{currentUser.performanceScore || 90}%</div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-bold transition-all border border-red-500/25 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* MAIN SPECIFIC CONTAINER */}
      <main className="flex-1 h-screen overflow-y-auto z-10 relative flex flex-col">
        {/* HEADER BRAND BAR */}
        <header className="h-20 flex items-center justify-between px-8 bg-white/5 backdrop-blur-md border-b border-white/10">
          <div>
            <h1 className="text-sm font-bold tracking-tight uppercase">
              {activeTab === "workspace" && `${currentUser.role} Control Panel`}
              {activeTab === "tasks" && "Assigned Production Deliverables"}
              {activeTab === "production" && "Studio On-Field Shoot Roadmap"}
              {activeTab === "calendar" && "Continuous Content & Social Roadmap"}
              {activeTab === "brands" && "Client Brand DNA & Guidelines"}
              {activeTab === "ai" && "Generative AI Creative Assistant"}
            </h1>
            <p className="text-[10px] text-slate-400">Spec. Profile: {currentUser.name} • {currentUser.department}</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-300">
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase text-right">Compensation Pack</span>
              <p className="font-bold text-cyan-400">{currentUser.salary}</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase text-right">Bandwidth</span>
              <p className="font-bold text-slate-200">{currentUser.workCapacityPerDay} hrs / day</p>
            </div>
          </div>
        </header>

        {/* CONTAINER CONTENT */}
        <div className="p-8 flex-1 max-w-7xl w-full mx-auto pb-16 space-y-6">
          
          {/* TAB 1: WORKSPACE */}
          {activeTab === "workspace" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-2">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <div>
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      👋 Welcome back, {currentUser.name.split(" ")[0]}!
                    </h2>
                    <p className="text-xs text-slate-400">Your custom creative cockpit workspace is live below. Test templates, review visual guidelines, and update task logs.</p>
                  </div>
                  <div className="px-3 py-1.5 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/35 text-emerald-400 rounded-xl text-xs font-bold font-mono">
                    ● STATE: ACTIVE WORKPLACE
                  </div>
                </div>
              </div>

              {renderRoleWorkspace()}
            </div>
          )}

          {/* TAB 2: TASKS */}
          {activeTab === "tasks" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
                <h3 className="font-bold text-sm uppercase text-slate-100 tracking-wider">Your Active Task Operations</h3>
                <p className="text-xs text-slate-400 mt-1">Complete your assigned project checklist targets and click status changes to sync with agency managers.</p>
              </div>

              {myTasks.length === 0 ? (
                <div className="p-8 bg-white/2 rounded-2xl border border-dashed border-white/10 text-center text-slate-400 text-xs">
                  No deliverables are currently mapped to your work queue. Check in with the agency admin!
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                  
                  {/* Task list Column */}
                  <div className="lg:col-span-1 space-y-3">
                    <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block px-1">TASK DIRECTORY</span>
                    {myTasks.map((t) => (
                      <div
                        key={t.id}
                        onClick={() => setSelectedTaskId(t.id)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                          selectedTaskId === t.id
                            ? "bg-cyan-500/10 border-cyan-400/50 shadow-md"
                            : t.status === "Completed" || t.status === "Approved"
                            ? "bg-emerald-950/10 border-emerald-500/20 text-slate-400"
                            : "bg-white/5 border-white/5 hover:bg-white/10"
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-bold text-xs truncate flex-1">{t.title}</h4>
                          <span className={`text-[8px] px-1 rounded font-black tracking-widest uppercase ${
                            t.priority === "Urgent" ? "bg-red-500/20 text-red-400" : "bg-cyan-500/15 text-cyan-300"
                          }`}>
                            {t.priority}
                          </span>
                        </div>

                        {t.tags && t.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {t.tags.map(tag => (
                              <span key={tag} className="text-[7.5px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-cyan-400/5 border border-cyan-400/20 text-cyan-400">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1">
                          <span>SLA Goal: {t.deadline}</span>
                          <span className="font-bold text-slate-300 uppercase">{t.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Task focus panel */}
                  <div className="lg:col-span-2">
                    {(() => {
                      const activeTask = myTasks.find((t) => t.id === selectedTaskId) || myPendingTasks[0] || myTasks[0];
                      if (!activeTask) return null;

                      const relativeClient = clients.find((c) => c.id === activeTask.clientId);
                      const isComplete = activeTask.status === "Completed" || activeTask.status === "Approved";

                      return (
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-6 animate-fadeIn">
                          <div className="flex justify-between items-start flex-wrap gap-4 border-b border-white/5 pb-4">
                            <div>
                              <div className="flex items-center flex-wrap gap-2">
                                <span className="text-[10px] text-cyan-400 uppercase font-black tracking-wide">ACTIVELY STRUCTURING DELIVERABLE</span>
                                {activeTask.tags && activeTask.tags.length > 0 && (
                                  <span className="flex flex-wrap gap-1">
                                    {activeTask.tags.map(tag => (
                                      <span key={tag} className="text-[7.5px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/25 text-cyan-400 font-sans">
                                        #{tag}
                                      </span>
                                    ))}
                                  </span>
                                )}
                              </div>
                              <h3 className="text-lg font-bold text-slate-100 mt-1">{activeTask.title}</h3>
                              <p className="text-xs text-slate-300 mt-2">{activeTask.description}</p>
                            </div>
                            <div className="flex flex-col items-end">
                              <span className="text-[9px] text-slate-400 uppercase font-bold">CLIENT PARTNER</span>
                              <span className="text-xs font-black text-cyan-400 text-glow-cyan">{relativeClient?.brandName || "Luxury Brand client"}</span>
                            </div>
                          </div>

                          {/* Task status control box */}
                          <div className="p-4 bg-slate-900/60 rounded-xl border border-white/5 space-y-3">
                            <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Calibrate Delivery Stages</span>
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => handleStatusChange(activeTask, "In Progress")}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                  activeTask.status === "In Progress" ? "bg-cyan-500 text-slate-950" : "bg-white/5 text-slate-300 hover:bg-white/10"
                                }`}
                              >
                                ⏳ In Progress
                              </button>
                              <button
                                onClick={() => handleStatusChange(activeTask, "Internal Review")}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                  activeTask.status === "Internal Review" ? "bg-blue-500 text-slate-950" : "bg-white/5 text-slate-300 hover:bg-white/10"
                                }`}
                              >
                                🔍 Submit Internal Review
                              </button>
                              <button
                                onClick={() => handleStatusChange(activeTask, "Completed")}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                  isComplete ? "bg-emerald-500 text-slate-950" : "bg-white/5 text-slate-300 hover:bg-white/10"
                                }`}
                              >
                                ✅ Complete & Finalize
                              </button>
                            </div>
                          </div>

                          {/* Action checklists */}
                          <div className="space-y-3">
                            <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Interactive Subtask Checklist</span>
                            <div className="space-y-1.5">
                              {activeTask.checklist?.map((item) => (
                                <div
                                  key={item.id}
                                  onClick={() => handleChecklistToggle(activeTask, item.id)}
                                  className="p-3 bg-white/2 hover:bg-white/5 rounded-xl border border-white/5 flex items-center justify-between cursor-pointer transition-all"
                                >
                                  <div className="flex items-center gap-3">
                                    <input
                                      type="checkbox"
                                      checked={item.done}
                                      onChange={() => {}} // Swallowed to let entire div hand click
                                      className="rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-0 cursor-pointer"
                                    />
                                    <span className={`text-xs ${item.done ? "line-through text-slate-500" : "text-slate-200"}`}>{item.text}</span>
                                  </div>
                                  <span className={`text-[8px] px-1.5 py-0.5 rounded font-black ${item.done ? "bg-emerald-500/10 text-emerald-400" : "bg-white/5 text-slate-400"}`}>
                                    {item.done ? "DONE" : "PENDING"}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                </div>
              )}
            </div>
          )}

          {/* TAB 3: PRODUCTION */}
          {activeTab === "production" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
                <h3 className="font-bold text-sm uppercase text-slate-100 tracking-wider">Assigned Studio Event Productions</h3>
                <p className="text-xs text-slate-400 mt-1">Review active photo sessions, location requirements, outfit setups, and model slots.</p>
              </div>

              {myShoots.length === 0 ? (
                <div className="p-8 bg-white/2 rounded-2xl border border-dashed border-white/10 text-center text-slate-400 text-xs">
                  You are not assigned to any shoot production schedules this week.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myShoots.map((shoot) => {
                    const relativeClient = clients.find((c) => c.id === shoot.clientId);
                    return (
                      <div key={shoot.id} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4 hover:border-cyan-500/20 transition-all">
                        <div className="flex justify-between items-start border-b border-white/5 pb-3">
                          <div>
                            <span className="text-[10px] text-cyan-400 uppercase font-black bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/20">
                              📷 {shoot.shootType}
                            </span>
                            <h4 className="font-bold text-sm text-slate-100 mt-2">{relativeClient?.brandName || "Heritage Client Showcase"}</h4>
                          </div>
                          <span className={`text-[9px] px-2 py-0.5 rounded-full font-black uppercase ${
                            shoot.clientConfirmationStatus === "Confirmed" ? "bg-emerald-500/15 text-emerald-400" : "bg-cyan-500/15 text-cyan-300"
                          }`}>
                            {shoot.clientConfirmationStatus}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-300 bg-slate-900/60 p-3.5 rounded-xl border border-white/5">
                          <p>📅 <span className="font-bold">Date:</span> {shoot.shootDate}</p>
                          <p>⏰ <span className="font-bold">Time:</span> {shoot.shootTime}</p>
                          <p className="col-span-2">📍 <span className="font-bold">Location:</span> {shoot.location}</p>
                        </div>

                        <div className="space-y-1 text-xs">
                          <span className="text-[10px] text-slate-400 block font-bold">Concept / Theme Focus</span>
                          <p className="text-slate-300 leading-normal bg-white/2 p-2.5 rounded border border-white/5 italic">
                            "{shoot.reelConcepts}"
                          </p>
                        </div>

                        <div className="space-y-1 text-xs">
                          <span className="text-[10px] text-slate-400 block font-bold">Assigned Shot Checklist</span>
                          <div className="flex flex-wrap gap-1.5">
                            {shoot.shotList?.map((shot, idx) => (
                              <span key={idx} className="p-1 px-2.5 bg-white/5 border border-white/10 rounded-full text-[9px] text-slate-300 font-semibold">
                                ✓ {shot}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3.5: CONTENT CALENDAR */}
          {activeTab === "calendar" && (
            <div className="space-y-6 animate-fadeIn">
              {/* Info banner with toggle options */}
              <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-cyan-400" /> Personalized Content Planner
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Track drafting, visual layout design assets, approval pipelines, and scheduling states.
                  </p>
                </div>
                
                {/* View Toggles */}
                <div className="flex gap-2 bg-slate-950/65 p-1 rounded-xl border border-white/10 shrink-0">
                  <button
                    onClick={() => setCalendarViewMode("assigned")}
                    className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                      calendarViewMode === "assigned"
                        ? "bg-cyan-500 text-slate-950 shadow-[0_0_10px_rgba(34,211,238,0.3)]"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Direct Assignments ({myDirectCalendarItems.length})
                  </button>
                  <button
                    onClick={() => setCalendarViewMode("role")}
                    className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                      calendarViewMode === "role"
                        ? "bg-cyan-500 text-slate-950 shadow-[0_0_10px_rgba(34,211,238,0.3)]"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                    title={`View postings requiring specialist work for a ${currentUser.role}`}
                  >
                    Specialty Relevance ({myRoleRelevantCalendarItems.length})
                  </button>
                </div>
              </div>

              {/* Grid of counters */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Drafting Captions</span>
                  <div className="text-xl font-extrabold text-[#22d3ee] mt-1">
                    {currentFilteredCalendar.filter((i) => i.captionStatus === "Drafting").length}
                  </div>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">In-Review Designs</span>
                  <div className="text-xl font-extrabold text-[#a78bfa] mt-1">
                    {currentFilteredCalendar.filter((i) => i.designStatus === "In Review").length}
                  </div>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                  <span className="text-[10px] font-bold text-emerald-400 block uppercase">Approved Posts</span>
                  <div className="text-xl font-extrabold text-emerald-400 mt-1">
                    {currentFilteredCalendar.filter((i) => i.approvalStatus === "Approved").length}
                  </div>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                  <span className="text-[10px] font-bold text-cyan-400 block uppercase">Scheduled / Posted</span>
                  <div className="text-xl font-extrabold text-cyan-400 mt-1">
                    {currentFilteredCalendar.filter((i) => i.postingStatus === "Scheduled" || i.postingStatus === "Posted").length}
                  </div>
                </div>
              </div>

              {/* Content items */}
              {currentFilteredCalendar.length === 0 ? (
                <div className="p-12 text-center bg-white/5 border border-white/10 rounded-2xl space-y-2">
                  <Calendar className="w-10 h-10 text-slate-500 mx-auto" />
                  <p className="text-slate-300 font-bold text-sm">No scheduled postings found</p>
                  <p className="text-slate-400 text-xs">
                    {calendarViewMode === "assigned"
                      ? "There are currently no multi-platform content roadmap posts directly assigned to you."
                      : `There are currently no multi-platform content postings flagged as relevant to a ${currentUser.role}.`}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {currentFilteredCalendar.map((item) => {
                    const client = clients.find((c) => c.id === item.clientId);
                    return (
                      <div
                        key={item.id}
                        className="p-5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl transition-all space-y-4"
                      >
                        <div className="flex justify-between items-start flex-wrap gap-4">
                          <div className="flex gap-3">
                            <div className="p-2.5 bg-slate-950/65 border border-white/10 rounded-xl flex items-center justify-center h-10 w-10">
                              {getPlatformIcon(item.platform)}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-xs text-[#020d1a] px-2 py-0.5 bg-cyan-400 rounded">
                                  {client?.brandName || "Brand Client"}
                                </span>
                                <span className="text-[10px] text-slate-400 font-bold">{item.date}</span>
                              </div>
                              <h4 className="font-bold text-sm text-slate-100 mt-1.5 leading-snug">{item.topic}</h4>
                              <p className="text-[11px] text-slate-400 mt-1">
                                Format: <b className="text-slate-300">{item.contentType}</b>
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            {/* Interactive caption toggles */}
                            <div className="space-y-1">
                              <span className="text-[8px] text-slate-400 font-bold uppercase block">Caption</span>
                              <select
                                className="bg-slate-900 border border-white/10 rounded-lg p-1.5 text-xs text-slate-200 cursor-pointer outline-none focus:border-cyan-400"
                                value={item.captionStatus}
                                onChange={(e) => {
                                  onUpdateContent({
                                    ...item,
                                    captionStatus: e.target.value as any,
                                  });
                                }}
                              >
                                <option value="Drafting">✍ Drafting</option>
                                <option value="Completed">✓ Completed</option>
                                <option value="Approved">⭐ Approved</option>
                              </select>
                            </div>

                            {/* Interactive layout design assets */}
                            <div className="space-y-1">
                              <span className="text-[8px] text-slate-400 font-bold uppercase block">Design Assets</span>
                              <select
                                className="bg-slate-900 border border-white/10 rounded-lg p-1.5 text-xs text-slate-200 cursor-pointer outline-none focus:border-cyan-400"
                                value={item.designStatus}
                                onChange={(e) => {
                                  onUpdateContent({
                                    ...item,
                                    designStatus: e.target.value as any,
                                  });
                                }}
                              >
                                <option value="Not Started">⚪ Not Started</option>
                                <option value="In Progress">🎨 In Progress</option>
                                <option value="In Review">🔍 In Review</option>
                                <option value="Completed">✓ Completed</option>
                              </select>
                            </div>

                            {/* Posting approval status */}
                            <div className="space-y-1">
                              <span className="text-[8px] text-slate-400 font-bold uppercase block">Client Review</span>
                              <select
                                className="bg-slate-300 text-slate-950 border border-white/10 rounded-lg p-1.5 text-xs cursor-not-allowed font-semibold opacity-85"
                                value={item.approvalStatus}
                                disabled
                                title="Client approval states are managed strictly by Founders or Account Managers."
                              >
                                <option value="Pending">⏳ Pending</option>
                                <option value="Approved">👍 Approved</option>
                              </select>
                            </div>

                            {/* Posting status */}
                            <div className="space-y-1">
                              <span className="text-[8px] text-slate-400 font-bold uppercase block">Calendar State</span>
                              <select
                                className="bg-slate-900 border border-white/10 rounded-lg p-1.5 text-xs text-slate-200 cursor-pointer outline-none focus:border-cyan-400"
                                value={item.postingStatus}
                                onChange={(e) => {
                                  onUpdateContent({
                                    ...item,
                                    postingStatus: e.target.value as any,
                                  });
                                }}
                              >
                                <option value="Unscheduled">Unscheduled</option>
                                <option value="Scheduled">Scheduled</option>
                                <option value="Posted">Posted</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3.8: BRAND GUIDELINES & DNA CAST */}
          {activeTab === "brands" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Layers className="w-5 h-5 text-cyan-400" /> Agency Brand Guidelines & Style Directories
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Equip your creative and social content with pristine brand typography, swatches, content pillars, and styling notes.
                  </p>
                </div>
                <div className="px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/25 rounded-xl text-[10px] uppercase font-black tracking-widest text-[#22d3ee]">
                  Editor Permissions Active
                </div>
              </div>

              {/* No clients fallback */}
              {clients.length === 0 ? (
                <div className="p-12 text-center bg-white/5 border border-white/10 rounded-2xl space-y-2">
                  <Layers className="w-10 h-10 text-slate-500 mx-auto" />
                  <p className="text-slate-300 font-bold text-sm">No client brands registered</p>
                  <p className="text-slate-400 text-xs">Access is secure. Reach out to founder to configure database directories.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                  
                  {/* Left Column: Brand list selection with search filter */}
                  <div className="lg:col-span-1 space-y-4">
                    <div className="p-4 bg-slate-950/65 rounded-2xl border border-white/10 space-y-3">
                      <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block px-1">Search Clients Directory</span>
                      <input
                        type="text"
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400 font-medium"
                        placeholder="Filter by brand name or industry..."
                        value={brandsSearchQuery}
                        onChange={(e) => setBrandsSearchQuery(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
                      {clients
                        .filter(c => 
                          (c.brandName || "").toLowerCase().includes(brandsSearchQuery.toLowerCase()) || 
                          (c.industry || "").toLowerCase().includes(brandsSearchQuery.toLowerCase())
                        )
                        .map(c => (
                          <div
                            key={c.id}
                            onClick={() => {
                              setSelectedBrandGuidelineId(c.id);
                              setIsEditingBrandGuideline(false);
                            }}
                            className={`p-4 rounded-2xl border transition-all cursor-pointer text-left space-y-2 ${
                              selectedBrandGuidelineId === c.id
                                ? "bg-cyan-500/10 border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.06)]"
                                : "bg-white/5 border-white/5 hover:bg-white/10"
                            }`}
                          >
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="font-extrabold text-xs text-slate-100">{c.brandName}</h4>
                              <span className="text-[9px] px-2 py-0.5 rounded uppercase font-black tracking-wider bg-slate-900 border border-white/10 text-slate-300">
                                {c.industry}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-400 line-clamp-1">{c.clientName}</p>
                            
                            <div className="flex flex-wrap gap-1 mt-1">
                              {c.servicesSelected?.slice(0, 2).map((srv, i) => (
                                <span key={i} className="text-[8px] bg-white/5 border border-white/5 px-1.5 py-0.5 rounded text-slate-400">
                                  {srv}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Right Column: Detailed Brand DNA Card & Form Editor */}
                  <div className="lg:col-span-2">
                    {activeBrandGuideline && (
                      <div className="p-6 bg-white/5 border border-white/10 rounded-3xl space-y-6">
                        
                        {/* Header metadata row */}
                        <div className="flex justify-between items-center flex-wrap gap-4 border-b border-white/10 pb-4">
                          <div>
                            <span className="text-[9px] font-black uppercase text-cyan-400 tracking-wider">SECURE BRAND HANDBOOK</span>
                            <h3 className="text-xl font-black text-slate-100 mt-1">{activeBrandGuideline.brandName}</h3>
                            <p className="text-xs text-slate-400 font-medium">Registrar Corporate: {activeBrandGuideline.clientName} • {activeBrandGuideline.industry}</p>
                          </div>
                          
                          {!isEditingBrandGuideline && (
                            <button
                              onClick={() => handleEditBrandGuidelineInit(activeBrandGuideline)}
                              className="px-4 py-2 bg-cyan-500 text-slate-950 hover:bg-cyan-400 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_4px_10px_rgba(34,211,238,0.25)] border-0"
                            >
                              <FilePenLine className="w-3.5 h-3.5 shrink-0" /> Edit Guidelines
                            </button>
                          )}
                        </div>

                        {/* VIEW MODE */}
                        {!isEditingBrandGuideline ? (
                          <div className="space-y-6">
                            {/* Visual palette & typography showcase */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              
                              {/* Typography swatch */}
                              <div className="p-4 bg-slate-950/65 rounded-2xl border border-white/5 space-y-3">
                                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-widest block font-mono">Brand Typography Pairing</span>
                                <div className="space-y-1.5 p-3.5 bg-white/2 rounded-xl border border-white/5">
                                  <span className="text-[10px] text-slate-400 block font-sans">Fonts Selected:</span>
                                  <p className="text-sm font-extrabold text-slate-100 italic">
                                    "{activeBrandGuideline.brandFonts || "Inter, Space Grotesk"}"
                                  </p>
                                  <div className="mt-2 text-xs text-slate-500 font-medium">
                                    Primary body, titles, and creative captions.
                                  </div>
                                </div>
                              </div>

                              {/* Colors swatch live preview */}
                              <div className="p-4 bg-slate-950/65 rounded-2xl border border-white/5 space-y-3">
                                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-widest block font-mono">Identified Swatch Palette</span>
                                <div className="flex flex-wrap gap-2.5 items-center p-2.5 bg-white/2 rounded-xl">
                                  {activeBrandGuideline.brandColors && activeBrandGuideline.brandColors.length > 0 ? (
                                    activeBrandGuideline.brandColors.map((color, idx) => {
                                      const cleanColor = color.trim();
                                      const isValidHex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(cleanColor);
                                      return (
                                        <div key={idx} className="flex flex-col items-center gap-1.5 group cursor-help">
                                          <div
                                            className="w-10 h-10 rounded-full border border-white/20 transition-transform group-hover:scale-110 duration-200"
                                            style={{ backgroundColor: isValidHex ? cleanColor : "#1e293b" }}
                                            title={`Color swatch hex code: ${cleanColor}`}
                                          />
                                          <span className="text-[9px] font-mono text-slate-400 tracking-tighter uppercase font-semibold">
                                            {cleanColor}
                                          </span>
                                        </div>
                                      );
                                    })
                                  ) : (
                                    <span className="text-xs text-slate-500 italic p-3 font-medium">No custom swatch HEX palette uploaded.</span>
                                  )}
                                </div>
                              </div>

                            </div>

                            {/* Creative Style Notes block */}
                            <div className="p-5 bg-white/2 border border-white/5 rounded-2xl space-y-2.5">
                              <span className="text-[9px] font-bold tracking-widest text-[#a78bfa] uppercase font-mono block">Content style tone & visual messaging guidelines</span>
                              <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line bg-slate-950/40 p-4 rounded-xl border border-white/5">
                                {activeBrandGuideline.contentStyleNotes || "No styling guidelines uploaded yet. Request onboarding briefing notes."}
                              </p>
                            </div>

                            {/* Core deliveries stats & notes */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="p-4 bg-slate-950/65 rounded-2xl border border-white/5 space-y-2 text-xs">
                                <span className="text-[9px] uppercase font-bold text-slate-400 font-mono tracking-widest">Deliverables SLA</span>
                                <p className="text-sm font-extrabold text-cyan-400">{activeBrandGuideline.monthlyDeliverables || 15} deliverables / month</p>
                                <div className="flex flex-wrap gap-1.5 mt-2">
                                  {activeBrandGuideline.servicesSelected?.map((srv, i) => (
                                    <span key={i} className="text-[9px] bg-white/5 px-2 py-0.5 rounded-md text-slate-300 font-medium">
                                      {srv}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="p-4 bg-slate-950/65 rounded-2xl border border-white/5 space-y-1.5 text-xs">
                                <span className="text-[9px] uppercase font-bold text-slate-400 font-mono tracking-widest">Internal Creative Notes</span>
                                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line italic">
                                  "{activeBrandGuideline.notes || "No general internal creative notes cataloged."}"
                                </p>
                              </div>
                            </div>

                            {/* Public Brand directories handles */}
                            <div className="p-4 bg-slate-950/65 rounded-2xl border border-white/5 space-y-3">
                              <span className="text-[9px] uppercase font-bold text-slate-400 font-mono tracking-widest block font-sans">Official Contact Points & Social Anchors</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                                <div className="space-y-1 bg-white/2 p-2.5 rounded-lg">
                                  <span className="text-[9px] text-slate-500 uppercase font-bold block">Contact Coordinator</span>
                                  <p className="font-extrabold text-slate-200">{activeBrandGuideline.contactPerson || "Primary Coordinator"}</p>
                                  <p className="text-[10px] text-slate-400">{activeBrandGuideline.email} • {activeBrandGuideline.phoneNumber}</p>
                                </div>
                                <div className="space-y-1 bg-white/2 p-2.5 rounded-lg">
                                  <span className="text-[9px] text-slate-500 uppercase font-bold block">Digital Anchors</span>
                                  <p className="font-bold text-sky-400 truncate">🌐 {activeBrandGuideline.website || "No official website"}</p>
                                  <p className="font-bold text-[#f43f5e] truncate">📸 @{activeBrandGuideline.instagramHandle || "no_handle"}</p>
                                </div>
                              </div>
                            </div>

                          </div>
                        ) : (
                          
                          /* EDIT FORM MODE */
                          <div className="space-y-4 text-left">
                            <span className="text-[10px] uppercase font-bold text-cyan-400 font-mono tracking-widest block border-b border-cyan-400/20 pb-2">Modify Brand DNA Specifications</span>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase">Client/Company Name</label>
                                <input
                                  type="text"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgClientName}
                                  onChange={(e) => setBgClientName(e.target.value)}
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase">Public Brand Identifier</label>
                                <input
                                  type="text"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgBrandName}
                                  onChange={(e) => setBgBrandName(e.target.value)}
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase">Client/Brand Industry</label>
                                <input
                                  type="text"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgIndustry}
                                  onChange={(e) => setBgIndustry(e.target.value)}
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase">Monthly Deliverables Count</label>
                                <input
                                  type="number"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgDeliverables}
                                  onChange={(e) => setBgDeliverables(Number(e.target.value))}
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase">Contact Representative</label>
                                <input
                                  type="text"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgContactPerson}
                                  onChange={(e) => setBgContactPerson(e.target.value)}
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase">Representative Email</label>
                                <input
                                  type="email"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgEmail}
                                  onChange={(e) => setBgEmail(e.target.value)}
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase">Representative Phone</label>
                                <input
                                  type="text"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgPhoneNumber}
                                  onChange={(e) => setBgPhoneNumber(e.target.value)}
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase">Official Website URL</label>
                                <input
                                  type="text"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgWebsite}
                                  onChange={(e) => setBgWebsite(e.target.value)}
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase font-sans">Primary Typography Fonts (comma-separated)</label>
                                <input
                                  type="text"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgFonts}
                                  onChange={(e) => setBgFonts(e.target.value)}
                                  placeholder="e.g. Playfair Display, Inter"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase font-sans">Color Swatches (comma-separated HEX codes)</label>
                                <input
                                  type="text"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgColorsCsv}
                                  onChange={(e) => setBgColorsCsv(e.target.value)}
                                  placeholder="e.g. #D4AF37, #FFFFFF, #121212"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold uppercase">Instagram Handle (without @ symbol)</label>
                                <input
                                  type="text"
                                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                  value={bgInstagram}
                                  onChange={(e) => setBgInstagram(e.target.value)}
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-300 font-bold">Services Selection & Channels</label>
                                <div className="p-3 bg-slate-900 border border-white/10 rounded-xl flex flex-wrap gap-2 text-[10px]">
                                  {["Social Media Management", "Reel Shoots", "Performance Ads", "Website Design", "Influencer Collaboration", "Brand Strategy"].map((srv) => {
                                    const hasSrv = bgServices.includes(srv);
                                    return (
                                      <button
                                        type="button"
                                        key={srv}
                                        onClick={() => {
                                          if (hasSrv) {
                                            setBgServices(bgServices.filter(s => s !== srv));
                                          } else {
                                            setBgServices([...bgServices, srv]);
                                          }
                                        }}
                                        className={`px-2 py-1 rounded-md border font-semibold transition-all cursor-pointer ${
                                          hasSrv
                                            ? "bg-cyan-500/10 border-cyan-400 text-cyan-300 font-black"
                                            : "bg-transparent border-white/10 text-slate-400 hover:text-slate-200"
                                        }`}
                                      >
                                        {srv}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] text-slate-300 font-bold uppercase">Visual Messaging Style Notes & Content Pillars</label>
                              <textarea
                                rows={4}
                                className="w-full bg-slate-900 border border-white/10 rounded-xl p-3 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                value={bgContentNotes}
                                onChange={(e) => setBgContentNotes(e.target.value)}
                                placeholder="Describe brand voice, color pairings, image concepts, typography rules..."
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] text-slate-300 font-bold uppercase font-sans">General Production Logs</label>
                              <textarea
                                rows={2}
                                className="w-full bg-slate-900 border border-white/10 rounded-xl p-3 text-xs text-slate-100 outline-none focus:border-cyan-400"
                                value={bgNotes}
                                onChange={(e) => setBgNotes(e.target.value)}
                              />
                            </div>

                            <div className="flex gap-3 justify-end pt-4 border-t border-white/10">
                              <button
                                type="button"
                                onClick={() => setIsEditingBrandGuideline(false)}
                                className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs font-bold rounded-xl cursor-pointer"
                              >
                                Cancel Custom Edit
                              </button>
                              <button
                                type="button"
                                onClick={handleSaveBrandGuideline}
                                className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer shadow-[0_4px_10px_rgba(16,185,129,0.3)] border-0"
                              >
                                Save Guidelines Changes
                              </button>
                            </div>

                          </div>
                        )}

                      </div>
                    )}
                  </div>

                </div>
              )}
            </div>
          )}

          {/* TAB 4: ASK AI */}
          {activeTab === "ai" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
                  <h3 className="font-bold text-base text-slate-100">Nimai AI Generative Workplace Assistant</h3>
                </div>
                <p className="text-xs text-slate-300">
                  Access your private generative assistant customized directly to your position as a <b>{currentUser.role}</b>. Ask for visual outlines, copywriting concepts checkout, or timeline optimization suggestions.
                </p>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    className="flex-1 bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                    placeholder="e.g. Suggest 3 copywriting hook options for a premium jewelry collection launch on Reels"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                  />
                  <button
                    onClick={handleAskWorkspaceAi}
                    disabled={isLoadingAi || !aiPrompt.trim()}
                    className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wide cursor-pointer transition-all flex items-center justify-center gap-1.5"
                  >
                    {isLoadingAi ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" /> Thinking...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-slate-950" /> Prompt AI
                      </>
                    )}
                  </button>
                </div>
              </div>

              {aiResponse && (
                <div className="p-5 bg-cyan-950/20 rounded-2xl border border-cyan-500/25 space-y-2 animate-fadeIn">
                  <span className="text-[10px] text-cyan-400 font-black uppercase tracking-wider block">AI Generated Blueprint Guidance</span>
                  <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">{aiResponse}</p>
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

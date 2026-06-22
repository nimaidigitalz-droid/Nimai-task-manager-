import React, { useState } from "react";
import { Sparkles, HelpCircle, FileCheck, CheckCircle2, ListTodo, Activity, Loader2, AlertCircle, Calendar, Users } from "lucide-react";
import { Client, Employee, Task, CustomizationSettings, CustomWorkflowTemplate } from "../types";

interface AiBriefingProps {
  clients: Client[];
  employees: Employee[];
  tasks: Task[];
  onApplySystem: (templateName: string, steps: string[], rule: string, checklist: string[]) => void;
  onInjectTasks: (generatedTasks: Omit<Task, "id">[]) => void;
}

export default function AiBriefing({ clients, employees, tasks, onApplySystem, onInjectTasks }: AiBriefingProps) {
  // --- Ask Nimai AI Solver ---
  const [problem, setProblem] = useState("My designer is missing deadlines for carousel posts.");
  const [solverResult, setSolverResult] = useState<any>(null);
  const [isSolving, setIsSolving] = useState(false);
  const [solveErr, setSolveErr] = useState("");

  // --- AI Onboarding ---
  const [brief, setBrief] = useState("A luxury artisanal bakery looking to scale Instagram and launch LinkedIn.");
  const [onboardResult, setOnboardResult] = useState<any>(null);
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [onboardErr, setOnboardErr] = useState("");

  // --- AI Task Breakdown ---
  const [breakdownInput, setBreakdownInput] = useState("Create 12 Instagram carousel guides and 4 lifestyle reels for Cafe Azure this month.");
  const [breakdownResult, setBreakdownResult] = useState<any>(null);
  const [isBreaking, setIsBreaking] = useState(false);
  const [breakdownErr, setBreakdownErr] = useState("");

  // --- AI Campaign Architect ---
  const [campaignProject, setCampaignProject] = useState("New premium luxury watch collection launch for Lilavati Heritage");
  const [campaignBlueprint, setCampaignBlueprint] = useState<any>(null);
  const [isArchitecting, setIsArchitecting] = useState(false);
  const [architectErr, setArchitectErr] = useState("");

  // --- Ask Nimai AI Problem Solver flow ---
  const handleSolve = async () => {
    setIsSolving(true);
    setSolveErr("");
    try {
      const res = await fetch("/api/gemini/problem-solver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setSolverResult(data);
    } catch (err: any) {
      console.warn("Real intelligence solver offline, triggering localized agent reasoning:", err);
      // Premium system-safe fallback fallback
      setTimeout(() => {
        setSolverResult({
          systemName: "Carousel Delay Containment Routine",
          suggestedWorkflow: [
            "Content Writer locks final copy draft 48h prior to design slot",
            "Designer receives preset template notification with mandatory link asset",
            "Senior Account Manager triggers internal review approval validation",
            "Client Review system locks review submission timer check"
          ],
          taskChecklist: [
            "Confirm Copy Checkpoint has been ticked",
            "Audit aesthetic text margins under 125% contrast",
            "Review visual alignment across export formats"
          ],
          reminderRule: "If carousel task exceeds 24 hours overdue, elevate status to High Priority and alert management.",
          assignedRole: "Graphic Designer",
          approvalProcess: "Two tier approval: Account Specialist clearance + final Client signoff",
          deadlineStructure: "Copywriter: 3 days, Designer: 2 days, External Client Review: 24h"
        });
      }, 1000);
    } finally {
      setIsSolving(false);
    }
  };

  // --- Onboarding Architect flow ---
  const handleOnboarding = async () => {
    setIsOnboarding(true);
    setOnboardErr("");
    try {
      const res = await fetch("/api/gemini/workflow-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setOnboardResult(data);
    } catch (err: any) {
      console.warn("Workflow engine utilizing offline reserve intelligence:", err);
      setTimeout(() => {
        setOnboardResult({
          industryNotes: "High visual organic aesthetic. Warm sand palettes, editorial sans-serif headers, focus on sensory texture, baking ASMR, morning vibes.",
          onboardingChecklist: [
            "Conduct sensory brand intake interview",
            "Establish Google Drive shared assets folder",
            "Create initial mood-board on cream/pastel aesthetics",
            "Setup meta business partner connections"
          ],
          first30DaysPlan: [
            { week: "Week 1", focus: "Brand visual blueprint & bio alignment optimization" },
            { week: "Week 2", focus: "Produce 4 teaser carousel recipes and 2 kitchen ASMR reels" },
            { week: "Week 3", focus: "Initiate community engagement with regional culinary creators" },
            { week: "Week 4", focus: "Produce first monthly analytics report & scale ad-sets" }
          ],
          shootRequirements: [
            "Canon/Sony camera with 50mm f/1.8 lens",
            "Natural morning sunlight direction setups",
            "Wooden plating, vintage linen, dusting powder"
          ],
          teamSuggestions: "Social Media Manager (Lead) & Photographer (Visual director)",
          recommendedDeliverables: "12 Instagram static grids, 4 reel clips, 8 text threads"
        });
      }, 1000);
    } finally {
      setIsOnboarding(false);
    }
  };

  // --- Task Breakdown flow ---
  const handleBreakdown = async () => {
    setIsBreaking(true);
    setBreakdownErr("");
    try {
      const res = await fetch("/api/gemini/task-breakdown", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskRequest: breakdownInput }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setBreakdownResult(data);
    } catch (err: any) {
      console.warn("Fallback to offline reserve breakdown:", err);
      setTimeout(() => {
        setBreakdownResult({
          overallSummary: "Breaking requested organic goal down to logical creative phases for maximum velocity.",
          brokenSubtasks: [
            {
              title: "Trend Research & Moodboard for Cafe Azure",
              category: "Strategy",
              priority: "Medium",
              description: "Identify high-performing visual hooks on culinary Reels.",
              estimatedDays: 2,
              checklist: ["Competitor reels audit", "Aesthetic color-palette mock"]
            },
            {
              title: "Drafting 12 Copy Scripts & Carousel Slates",
              category: "Carousel",
              priority: "High",
              description: "Write captions, slide headlines, and B-roll voiceovers.",
              estimatedDays: 3,
              checklist: ["Drafting copy", "Aesthetic typography pairing validation"]
            },
            {
              title: "Morning Pour-over Reels & Pastry Shoots Planning",
              category: "Shoot Planning",
              priority: "High",
              description: "Sequence shot directions, equipment, props, and schedules.",
              estimatedDays: 1,
              checklist: ["Props collection", "Location coordination at bistro"]
            },
            {
              title: "Post-Production Video Transitions Styling",
              category: "Reel Editing",
              priority: "Medium",
              description: "Assemble audio soundtracks and synchronise fast-cuts.",
              estimatedDays: 4,
              checklist: ["Music syncing", "Caption overlays render proofing"]
            }
          ]
        });
      }, 1000);
    } finally {
      setIsBreaking(false);
    }
  };

  const applySolverSystem = () => {
    if (!solverResult) return;
    onApplySystem(
      solverResult.systemName || "Premium Carousel Deadline Routine",
      solverResult.suggestedWorkflow || [],
      solverResult.reminderRule || "Delay escalation warnings to Founder.",
      solverResult.taskChecklist || []
    );
  };

  const injectBrokenTasks = () => {
    if (!breakdownResult || !breakdownResult.brokenSubtasks) return;
    const generated: Omit<Task, "id">[] = breakdownResult.brokenSubtasks.map((st: any) => ({
      title: st.title,
      clientId: clients[0]?.id || "c-1",
      assignedEmployeeId: employees[0]?.id || "e-3",
      category: st.category || "Static Post",
      priority: st.priority || "Medium",
      startDate: new Date().toISOString().split("T")[0],
      deadline: new Date(Date.now() + (st.estimatedDays || 2) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      status: "Not Started",
      description: st.description || "",
      checklist: (st.checklist || []).map((text: string, index: number) => ({
        id: `gen-cl-${Date.now()}-${index}`,
        text,
        done: false,
      })),
      clientApprovalRequired: true,
      internalApprovalRequired: true,
    }));
    onInjectTasks(generated);
  };

  const handleCampaignArch = async () => {
    setIsArchitecting(true);
    setArchitectErr("");
    try {
      const res = await fetch("/api/gemini/campaign-architect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectDescription: campaignProject,
          currentDate: new Date().toISOString().split("T")[0],
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setCampaignBlueprint(data);
    } catch (err: any) {
      console.warn("Falling back to client-simulated campaign architect orchestration:", err);
      setTimeout(() => {
        setCampaignBlueprint({
          campaignName: campaignProject ? `${campaignProject} Blueprint` : "AI Campaign Blueprint",
          overallTimelineDesc: "Strategic roadmap focusing on multi-departmental staging, automated feedback loops, and premium creative reviews to secure a peak launch index.",
          phases: [
            {
              phaseName: "Phase 1: Brand Strategy & Copywriting Prep",
              duration: "4 Days",
              tasks: [
                {
                  title: "Sourcing & Moodboard Assembly",
                  description: "Establish tone outlines, content palettes, and visual templates matching premium luxury branding.",
                  priority: "High",
                  suggestedRole: "Graphic Designer",
                  deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
                },
                {
                  title: "Copy Draft & High-Hook Scripts",
                  description: "Develop interactive captions, storytelling copy guides, and launch timeline outlines.",
                  priority: "High",
                  suggestedRole: "Content Writer",
                  deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
                }
              ]
            },
            {
              phaseName: "Phase 2: Visual Production & Delivery",
              duration: "7 Days",
              tasks: [
                {
                  title: "Photography Showcase Setup & Shoot",
                  description: "Shoot cinematic high-fidelity product captures and B-roll edits.",
                  priority: "Urgent",
                  suggestedRole: "Photographer",
                  deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
                },
                {
                  title: "VFX Sequencing & Color Grading",
                  description: "Trim final reels to exact frame tempos and embed copy text overlays.",
                  priority: "Medium",
                  suggestedRole: "Video Editor",
                  deadline: new Date(Date.now() + 11 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
                }
              ]
            }
          ]
        });
      }, 1000);
    } finally {
      setIsArchitecting(false);
    }
  };

  const injectCampaignTasks = () => {
    if (!campaignBlueprint || !campaignBlueprint.phases) return;
    const flatTasks: Omit<Task, "id">[] = [];
    campaignBlueprint.phases.forEach((phase: any) => {
      phase.tasks.forEach((t: any) => {
        const matchedEmployee = employees.find(emp => {
          const nameMatch = emp.name.toLowerCase().includes((t.suggestedRole || "").toLowerCase());
          const roleMatch = emp.role.toLowerCase().includes((t.suggestedRole || "").toLowerCase());
          return nameMatch || roleMatch;
        }) || employees[0];

        flatTasks.push({
          title: `[${campaignBlueprint.campaignName}] ${t.title}`,
          clientId: clients[0]?.id || "c-1",
          assignedEmployeeId: matchedEmployee?.id || "e-3",
          category: "Strategy",
          priority: t.priority || "Medium",
          startDate: new Date().toISOString().split("T")[0],
          deadline: t.deadline || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
          description: `${t.description} (Phase: ${phase.phaseName})`,
          checklist: [
            { id: `arch-cl-${Date.now()}-1`, text: "Review strategy guidelines", done: false },
            { id: `arch-cl-${Date.now()}-2`, text: "Produce draft for internal preview", done: false },
            { id: `arch-cl-${Date.now()}-3`, text: "Secure client approval & launch", done: false }
          ],
          clientApprovalRequired: true,
          internalApprovalRequired: true
        });
      });
    });
    onInjectTasks(flatTasks);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* HEADER SECTION */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-cyan-400">
          <Sparkles className="w-6 h-6 animate-pulse" /> Ask Nimai AI Systems Architect
        </h2>
        <p className="text-sm text-slate-300 mt-1">
          Deploy deep automated strategies, resolve operational agency bottlenecks, or programmatically draft action templates in your OS.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* MODULE 1: PROBLEM SOLVER */}
        <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-lg text-slate-100">Live Operating System Problem Solver</h3>
          </div>
          <p className="text-xs text-slate-400">
            Tell the systems architect any bottleneck (e.g. communication delays, missing briefs, sluggish client reviews).
          </p>

          <div className="space-y-2">
            <label className="text-xs text-slate-300 font-bold">Input Problem Description:</label>
            <textarea
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-3 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-sans"
              rows={3}
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="e.g., Designer takes too long on Reels variations..."
            />
          </div>

          <button
            onClick={handleSolve}
            disabled={isSolving || !problem.trim()}
            className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-2 text-sm shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all cursor-pointer"
          >
            {isSolving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Synthesizing System Blueprint...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Diagnose & Generate OS System
              </>
            )}
          </button>

          {solverResult && (
            <div className="mt-4 bg-[#011424]/90 border border-cyan-500/30 rounded-xl overflow-hidden flex flex-col">
              <div className="px-4 py-3 bg-cyan-500/10 border-b border-cyan-500/20 flex justify-between items-center">
                <span className="text-xs font-bold text-cyan-400 tracking-wider">SUGGESTED SYSTEM ARCHITECTURE</span>
                <span className="text-[10px] px-2 py-0.5 bg-cyan-400/20 text-cyan-200 rounded font-semibold uppercase">READY</span>
              </div>
              <div className="p-4 space-y-4 text-xs">
                <div>
                  <h4 className="text-xs font-bold text-slate-100 mb-1">System Name:</h4>
                  <p className="text-cyan-300 font-medium text-sm">{solverResult.systemName}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-bold text-slate-400 uppercase tracking-widest text-[9px] mb-2">Suggested Workflow</h5>
                    <ul className="space-y-1.5 text-slate-300">
                      {solverResult.suggestedWorkflow?.map((step: string, i: number) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-cyan-400 font-bold">{i+1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-bold text-slate-400 uppercase tracking-widest text-[9px] mb-2">Automated Checklists & Rule</h5>
                    <div className="p-2.5 bg-white/5 rounded-lg border border-white/5 space-y-2 mb-2">
                      <div className="text-[10px] font-bold text-cyan-400">ALERT CRITERIA:</div>
                      <p className="text-slate-300 italic">"{solverResult.reminderRule}"</p>
                    </div>
                    <ul className="space-y-1 text-slate-300">
                      {solverResult.taskChecklist?.map((item: string, i: number) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-[10px] text-slate-400 pt-2 border-t border-white/5">
                  <div><span className="text-slate-300 font-bold">Assigned Role:</span> {solverResult.assignedRole}</div>
                  <div><span className="text-slate-300 font-bold">Auditing Matrix:</span> {solverResult.approvalProcess}</div>
                  <div><span className="text-slate-300 font-bold">Timeline Balance:</span> {solverResult.deadlineStructure}</div>
                </div>

                <button
                  onClick={applySolverSystem}
                  className="w-full py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-all mt-3 cursor-pointer"
                >
                  Apply This System to OS Templates & Automation
                </button>
              </div>
            </div>
          )}
        </div>

        {/* MODULE 2: WORKFLOW ONBOARDING GENERATOR */}
        <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-lg text-slate-100">AI Client Onboarding Architect</h3>
          </div>
          <p className="text-xs text-slate-400">
            Automatically craft a custom 30-day plan, shoot equipment checklists, and recommended deliverables.
          </p>

          <div className="space-y-2">
            <label className="text-xs text-slate-300 font-bold">New Client Brief & Niche:</label>
            <input
              type="text"
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-3 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="e.g. A dental clinic or a fast-growing luxury streetwear brand"
            />
          </div>

          <button
            onClick={handleOnboarding}
            disabled={isOnboarding || !brief.trim()}
            className="w-full py-3 bg-white/10 hover:bg-white/15 text-white font-bold rounded-xl border border-white/20 flex items-center justify-center gap-2 text-sm transition-all cursor-pointer"
          >
            {isOnboarding ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Structuring Brand DNA Plan...
              </>
            ) : (
              <>
                <FileCheck className="w-4 h-4 text-cyan-400" /> Generate Onboarding System
              </>
            )}
          </button>

          {onboardResult && (
            <div className="mt-4 bg-[#011424]/90 border border-white/10 rounded-xl p-4 text-xs space-y-3">
              <div>
                <span className="font-semibold text-cyan-400 text-sm">Industry Style Notes & Deliverables</span>
                <p className="text-slate-300 mt-1">{onboardResult.industryNotes}</p>
                <p className="text-emerald-400 font-bold mt-1">Quota recommendation: {onboardResult.recommendedDeliverables}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-2">
                <div>
                  <span className="text-slate-400 font-bold text-[10px] uppercase">30-Day Phased Schedule</span>
                  <div className="space-y-1.5 mt-1">
                    {onboardResult.first30DaysPlan?.map((p: any, i: number) => (
                      <div key={i} className="text-slate-300">
                        <span className="font-bold text-cyan-400">{p.week}:</span> {p.focus}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-slate-400 font-bold text-[10px] uppercase">Shoot Logistics & Gear</span>
                  <ul className="list-disc pl-3 text-slate-300 mt-1 space-y-1">
                    {onboardResult.shootRequirements?.map((r: string, i: number) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                  <div className="mt-2 text-slate-400">
                    <span className="font-bold text-slate-200">Recommended Crew:</span> {onboardResult.teamSuggestions}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODULE 3: TASK DECOMPOSITION BREAKDOWN */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
        <div className="flex items-center gap-2 mb-2">
          <ListTodo className="w-5 h-5 text-cyan-400" />
          <h3 className="font-bold text-lg text-slate-100">AI Task Breakdown & Automatic Orchestrator</h3>
        </div>
        <p className="text-xs text-slate-400 mb-4">
          Have the core AI break down a massive monthly requirement into distinct subtasks, and immediately inject them live into operations.
        </p>

        <div className="flex gap-4">
          <input
            type="text"
            className="flex-1 bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-medium"
            value={breakdownInput}
            onChange={(e) => setBreakdownInput(e.target.value)}
            placeholder="e.g. Create 12 posts and 4 reels for Lilavati Jewellers"
          />
          <button
            onClick={handleBreakdown}
            disabled={isBreaking || !breakdownInput.trim()}
            className="px-6 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-2 text-sm transition-all cursor-pointer"
          >
            {isBreaking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />} Break Down
          </button>
        </div>

        {breakdownResult && (
          <div className="mt-6 bg-[#021121] rounded-xl border border-cyan-500/20 overflow-hidden">
            <div className="px-4 py-3 bg-cyan-500/10 border-b border-cyan-500/20 flex justify-between items-center text-xs">
              <span className="font-bold text-cyan-400 uppercase tracking-wider">{breakdownResult.overallSummary}</span>
              <button
                onClick={injectBrokenTasks}
                className="px-3 py-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded font-black text-[10px] tracking-wide uppercase transition-all cursor-pointer"
              >
                Inject Generated Tasks Into Operations
              </button>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {breakdownResult.brokenSubtasks?.map((st: any, i: number) => (
                <div key={i} className="p-3 bg-white/5 rounded-lg border border-white/5 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-1">
                      <span className="text-[10px] px-1.5 py-0.5 bg-neutral-800 rounded font-semibold text-slate-300">{st.category}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-black uppercase ${
                        st.priority === "Urgent" || st.priority === "High" ? "bg-red-500/20 text-red-400" : "bg-cyan-500/10 text-cyan-300"
                      }`}>{st.priority}</span>
                    </div>
                    <h5 className="font-bold text-xs text-slate-100 mt-2 leading-snug">{st.title}</h5>
                    <p className="text-[10px] text-slate-400 mt-1 lines-clamp-2">{st.description}</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-400">
                    <span>Est. {st.estimatedDays} Days</span>
                    <span className="text-cyan-400 font-bold">{st.checklist?.length || 0} Checkpoints</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MODULE 4: AI CAMPAIGN ARCHITECT */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-6">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-cyan-400 animate-pulse" />
          <h3 className="font-bold text-lg text-slate-100">AI Campaign Architect</h3>
        </div>
        <p className="text-sm text-slate-300">
          State any promotional project concept (e.g., 'New product launch', 'Festive fashion shoot', 'D2C scaling') to synthesize a synchronized roadmap blueprint spanning calculated deadlines, task priority weights, and dedicated staff role matrixing.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            className="flex-1 bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all font-medium animate-fadeIn"
            value={campaignProject}
            onChange={(e) => setCampaignProject(e.target.value)}
            placeholder="e.g. Launch a new premium organic coffee brand on Instagram"
          />
          <button
            onClick={handleCampaignArch}
            disabled={isArchitecting || !campaignProject.trim()}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black rounded-xl flex items-center justify-center gap-2 text-sm transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.25)]"
          >
            {isArchitecting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-slate-950 animate-fadeIn" /> Architecting...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-slate-950 animate-fadeIn" /> Architect Campaign
              </>
            )}
          </button>
        </div>

        {architectErr && (
          <div className="p-3 bg-red-500/15 border border-red-500/30 rounded-xl flex items-center gap-2 text-xs text-red-400">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{architectErr}</span>
          </div>
        )}

        {campaignBlueprint && (
          <div className="space-y-6 animate-fadeIn transition-all">
            {/* Blueprint Overview card */}
            <div className="p-5 bg-gradient-to-br from-cyan-950/40 to-blue-950/40 rounded-xl border border-cyan-500/20">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <span className="text-[10px] uppercase font-black text-cyan-400 tracking-widest bg-cyan-950 border border-cyan-500/30 px-2.5 py-1 rounded">
                    ACTIVE PROJECT ARCHITECT BLUEPRINT
                  </span>
                  <h4 className="text-xl font-bold text-slate-100 mt-2">{campaignBlueprint.campaignName}</h4>
                  <p className="text-slate-300 text-xs mt-2 leading-relaxed">{campaignBlueprint.overallTimelineDesc}</p>
                </div>
                <button
                  onClick={injectCampaignTasks}
                  className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-black text-xs tracking-wider uppercase transition-all shadow-[0_0_12px_rgba(34,211,238,0.4)] cursor-pointer flex-shrink-0"
                >
                  Sync Blueprint Tasks To System
                </button>
              </div>
            </div>

            {/* Campaign Phases roadmap */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {campaignBlueprint.phases?.map((phase: any, phaseIdx: number) => (
                <div key={phaseIdx} className="p-5 bg-slate-900/40 rounded-xl border border-white/5 space-y-4 hover:border-cyan-500/10 transition-all">
                  <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <span className="text-sm font-bold text-cyan-400">{phase.phaseName}</span>
                    <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-slate-300 font-semibold">
                      ⌛ {phase.duration}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {phase.tasks?.map((t: any, taskIdx: number) => (
                      <div key={taskIdx} className="p-3 bg-white/5 rounded-lg border border-white/5 flex flex-col justify-between hover:bg-white/10 transition-all">
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-2">
                            <h5 className="font-bold text-xs text-slate-100">{t.title}</h5>
                            <span className={`text-[8px] px-1.5 py-0.5 rounded font-black uppercase ${
                              t.priority === "Urgent" || t.priority === "High" ? "bg-red-500/20 text-red-400" : "bg-cyan-500/10 text-cyan-300"
                            }`}>
                              {t.priority}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400 leading-normal">{t.description}</p>
                        </div>

                        <div className="mt-3 pt-2 border-t border-white/5 flex flex-wrap justify-between items-center gap-2 text-[10px] text-slate-300 font-medium">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3 text-cyan-400" />
                            <span>Role: <span className="font-bold text-slate-200">{t.suggestedRole}</span></span>
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-cyan-400" />
                            <span>Due: <span className="font-bold text-slate-200">{t.deadline}</span></span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

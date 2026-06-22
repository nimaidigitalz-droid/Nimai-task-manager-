import React, { useState } from "react";
import { Settings, Plus, Trash2, Save, HelpCircle, FileText, Check, ListChecks } from "lucide-react";
import { CustomizationSettings, CustomWorkflowTemplate } from "../types";

interface CustomizerPanelProps {
  customSettings: CustomizationSettings;
  onUpdateSettings: (settings: CustomizationSettings) => void;
}

export default function CustomizerPanel({ customSettings, onUpdateSettings }: CustomizerPanelProps) {
  const [activeSub, setActiveSub] = useState<"general" | "workflow" | "templates">("general");

  const [newCategory, setNewCategory] = useState("");
  const [newService, setNewService] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newIndustry, setNewIndustry] = useState("");

  const [newWorkflowStage, setNewWorkflowStage] = useState("");
  const [newShootChecklist, setNewShootChecklist] = useState("");

  // Create new task workflow template
  const [tempName, setTempName] = useState("");
  const [tempStepsText, setTempStepsText] = useState("");

  const handleAddField = (fieldKey: keyof CustomizationSettings, value: string, setter: (val: string) => void) => {
    if (!value.trim()) return;
    const currentList = customSettings[fieldKey] as string[];
    if (currentList.includes(value.trim())) return;

    const updated = {
      ...customSettings,
      [fieldKey]: [...currentList, value.trim()],
    };
    onUpdateSettings(updated);
    setter("");
  };

  const handleRemoveField = (fieldKey: keyof CustomizationSettings, indexToRemove: number) => {
    const currentList = customSettings[fieldKey] as any[];
    const updated = {
      ...customSettings,
      [fieldKey]: currentList.filter((_, idx) => idx !== indexToRemove),
    };
    onUpdateSettings(updated);
  };

  const handleAddTemplate = () => {
    if (!tempName.trim() || !tempStepsText.trim()) return;
    const steps = tempStepsText.split(",").map(s => s.trim()).filter(Boolean);
    const newTemplate: CustomWorkflowTemplate = { name: tempName.trim(), steps };

    const updated: CustomizationSettings = {
      ...customSettings,
      taskTemplates: [...customSettings.taskTemplates, newTemplate],
    };
    onUpdateSettings(updated);
    setTempName("");
    setTempStepsText("");
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER banner */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2 text-cyan-400">
            <Settings className="w-6 h-6" /> Customization & Control Panel
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Re-engineer the core mechanics of Nimai Digitalz OS. All settings immediately update dropdown options and AI directives.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveSub("general")}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all border ${
              activeSub === "general" ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
            }`}
          >
            General Variables
          </button>
          <button
            onClick={() => setActiveSub("workflow")}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all border ${
              activeSub === "workflow" ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
            }`}
          >
            Workflow & Checklists
          </button>
          <button
            onClick={() => setActiveSub("templates")}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all border ${
              activeSub === "templates" ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
            }`}
          >
            Task Templates
          </button>
        </div>
      </div>

      {activeSub === "general" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* TASK CATEGORIES */}
          <div className="p-5 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-4">
            <h3 className="font-bold text-sm uppercase text-slate-300 tracking-wider">Task Categories</h3>
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 bg-slate-900/50 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
                placeholder="e.g. TikTok Reels, SEO Audit"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              />
              <button
                onClick={() => handleAddField("taskCategories", newCategory, setNewCategory)}
                className="px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {customSettings.taskCategories.map((cat, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/5 rounded-lg border border-white/10 text-xs text-slate-200">
                  {cat}
                  <button onClick={() => handleRemoveField("taskCategories", idx)} className="text-red-400 hover:text-red-300 ml-1">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* SERVICE TYPES */}
          <div className="p-5 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-4">
            <h3 className="font-bold text-sm uppercase text-slate-300 tracking-wider">Service Packages</h3>
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 bg-slate-900/50 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
                placeholder="e.g. Lead Gen Ads, Influencer PR"
                value={newService}
                onChange={(e) => setNewService(e.target.value)}
              />
              <button
                onClick={() => handleAddField("serviceTypes", newService, setNewService)}
                className="px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {customSettings.serviceTypes.map((srv, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/5 rounded-lg border border-white/10 text-xs text-slate-200">
                  {srv}
                  <button onClick={() => handleRemoveField("serviceTypes", idx)} className="text-red-400 hover:text-red-300 ml-1">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* TEAM ROLES */}
          <div className="p-5 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-4">
            <h3 className="font-bold text-sm uppercase text-slate-300 tracking-wider">Employee Roles</h3>
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 bg-slate-900/50 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
                placeholder="e.g. Lead Animator, Jr SMM"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
              />
              <button
                onClick={() => handleAddField("employeeRoles", newRole, setNewRole)}
                className="px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {customSettings.employeeRoles.map((role, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/5 rounded-lg border border-white/10 text-xs text-slate-200">
                  {role}
                  <button onClick={() => handleRemoveField("employeeRoles", idx)} className="text-red-400 hover:text-red-300 ml-1">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* CLIENT INDUSTRIES */}
          <div className="p-5 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-4">
            <h3 className="font-bold text-sm uppercase text-slate-300 tracking-wider">Client Industries</h3>
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 bg-slate-900/50 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
                placeholder="e.g. Crypto Finance, Real Estate"
                value={newIndustry}
                onChange={(e) => setNewIndustry(e.target.value)}
              />
              <button
                onClick={() => handleAddField("clientIndustries", newIndustry, setNewIndustry)}
                className="px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {customSettings.clientIndustries.map((ind, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/5 rounded-lg border border-white/10 text-xs text-slate-200">
                  {ind}
                  <button onClick={() => handleRemoveField("clientIndustries", idx)} className="text-red-400 hover:text-red-300 ml-1">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSub === "workflow" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* WORKFLOW STAGES */}
          <div className="p-5 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm uppercase text-slate-300 tracking-wider">Operational Workflow Stages</h3>
              <span className="text-[10px] text-cyan-400 font-bold">Standard Progression</span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 bg-slate-900/50 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
                placeholder="e.g. Legal Team Signoff"
                value={newWorkflowStage}
                onChange={(e) => setNewWorkflowStage(e.target.value)}
              />
              <button
                onClick={() => handleAddField("workflowStages", newWorkflowStage, setNewWorkflowStage)}
                className="px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs"
              >
                Add Stage
              </button>
            </div>
            <div className="space-y-1.5">
              {customSettings.workflowStages.map((stg, idx) => (
                <div key={idx} className="flex justify-between items-center px-3 py-2 bg-slate-950/40 rounded-lg border border-white/5 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 bg-cyan-500/10 text-cyan-400 rounded flex items-center justify-center font-bold text-[10px]">{idx+1}</span>
                    <span className="font-medium text-slate-200">{stg}</span>
                  </div>
                  <button onClick={() => handleRemoveField("workflowStages", idx)} className="text-red-400 hover:text-red-300">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* SHOOT CHECKLIST TEMPLATE ITEMS */}
          <div className="p-5 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-4">
            <h3 className="font-bold text-sm uppercase text-slate-300 tracking-wider">Default Shoot Checklists</h3>
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 bg-slate-900/50 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
                placeholder="e.g. Clean lens filter before arrival"
                value={newShootChecklist}
                onChange={(e) => setNewShootChecklist(e.target.value)}
              />
              <button
                onClick={() => handleAddField("shootChecklists", newShootChecklist, setNewShootChecklist)}
                className="px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs"
              >
                Add Option
              </button>
            </div>
            <div className="space-y-1.5">
              {customSettings.shootChecklists.map((ch, idx) => (
                <div key={idx} className="flex justify-between items-center px-3 py-2 bg-[#021324]/40 rounded-lg border border-white/5 text-xs">
                  <div className="flex items-start gap-2 text-slate-200">
                    <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span>{ch}</span>
                  </div>
                  <button onClick={() => handleRemoveField("shootChecklists", idx)} className="text-red-400 hover:text-red-300 flex-shrink-0 ml-2">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSub === "templates" && (
        <div className="p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-6">
          <div>
            <h3 className="font-bold text-sm uppercase text-slate-300 tracking-wider mb-2">Preset Task Templates</h3>
            <p className="text-xs text-slate-400">
              Templates let managers create recurring multi-stage workflows with pre-filled checklists in seconds.
            </p>
          </div>

          <div className="bg-slate-900/40 p-4 rounded-xl border border-white/5 max-w-2xl space-y-4">
            <h4 className="font-bold text-xs text-cyan-400 uppercase">Create New Template</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold">Template Name</label>
                <input
                  type="text"
                  className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-100 outline-none"
                  placeholder="e.g. Luxury Reel Post Workflow"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-300 font-bold">Checkpoints (comma-separated)</label>
                <input
                  type="text"
                  className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-100 outline-none"
                  placeholder="Draft copy, Check safe-zones, Final export, Sync render"
                  value={tempStepsText}
                  onChange={(e) => setTempStepsText(e.target.value)}
                />
              </div>
            </div>
            <button
              onClick={handleAddTemplate}
              disabled={!tempName.trim() || !tempStepsText.trim()}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs cursor-pointer"
            >
              Save Template
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {customSettings.taskTemplates.map((tp, idx) => (
              <div key={idx} className="p-4 bg-white/5 rounded-xl border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-bold text-sm text-cyan-400">{tp.name}</span>
                    <button onClick={() => handleRemoveField("taskTemplates", idx)} className="text-red-400 hover:text-red-300">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="mt-3 space-y-2">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Injected Checkpoints</span>
                    <div className="space-y-1">
                      {tp.steps.map((st, s_idx) => (
                        <div key={s_idx} className="flex items-center gap-1.5 text-xs text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                          <span>{st}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

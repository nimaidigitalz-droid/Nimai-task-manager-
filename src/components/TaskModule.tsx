import React, { useState } from "react";
import { CheckSquare, Plus, Trash2, Edit, Check, Eye, HelpCircle, User, Calendar, ExternalLink, RefreshCw, Layers, Tag } from "lucide-react";
import { Client, Employee, Task, TaskStatus, TaskCategory, CustomizationSettings } from "../types";

const PRESET_TAGS = [
  "Priority: Urgent",
  "Priority: High",
  "Priority: Medium",
  "Priority: Low",
  "Project: Static Post",
  "Project: Reel Editing",
  "Project: Carousel",
  "Project: Copywriter",
  "Project: Shoot",
  "Project: Website",
  "Project: Ads",
  "Client: Review Required",
  "Client: Approved"
];

interface TaskModuleProps {
  tasks: Task[];
  clients: Client[];
  employees: Employee[];
  customSettings: CustomizationSettings;
  onAddTask: (newTask: Task) => void;
  onUpdateTask: (updatedTask: Task) => void;
  onDeleteTask: (id: string) => void;
}

export default function TaskModule({ tasks, clients, employees, customSettings, onAddTask, onUpdateTask, onDeleteTask }: TaskModuleProps) {
  const [viewMode, setViewMode] = useState<"list" | "kanban">("list");
  const [filterClient, setFilterClient] = useState("");
  const [filterEmployee, setFilterEmployee] = useState("");
  const [filterTag, setFilterTag] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  // Form states for creating a task
  const [title, setTitle] = useState("");
  const [clientId, setClientId] = useState(clients[0]?.id || "");
  const [assignedEmployeeId, setAssignedEmployeeId] = useState(employees[0]?.id || "");
  const [category, setCategory] = useState(customSettings.taskCategories[0] || "Static Post");
  const [priority, setPriority] = useState("Medium");
  const [startDate, setStartDate] = useState("2026-06-21");
  const [deadline, setDeadline] = useState("2026-06-25");
  const [status, setStatus] = useState("Not Started");
  const [description, setDescription] = useState("");
  const [checklistText, setChecklistText] = useState("");
  const [fileLink, setFileLink] = useState("");
  const [clientApprovalRequired, setClientApprovalRequired] = useState(false);
  const [internalApprovalRequired, setInternalApprovalRequired] = useState(true);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTagInput, setCustomTagInput] = useState("");

  const handleToggleFormTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleAddCustomTag = () => {
    const cleanTag = customTagInput.trim();
    if (cleanTag && !selectedTags.includes(cleanTag)) {
      setSelectedTags([...selectedTags, cleanTag]);
      setCustomTagInput("");
    }
  };

  // Quick helper to fetch brand names
  const getBrandName = (id: string) => clients.find(c => c.id === id)?.brandName || "No Brand";
  const getEmployeeName = (id: string) => employees.find(e => e.id === id)?.name || "Unassigned";

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingTaskId) {
      const existing = tasks.find(t => t.id === editingTaskId);
      const splitChecklist = checklistText
        .split(",")
        .map(s => s.trim())
        .filter(Boolean)
        .map((text, idx) => {
          const found = existing?.checklist?.find(c => c.text.toLowerCase() === text.toLowerCase());
          return found || {
            id: `cl-${Date.now()}-${idx}`,
            text,
            done: false,
          };
        });

      const updatedTask: Task = {
        id: editingTaskId,
        title,
        clientId,
        assignedEmployeeId,
        category,
        priority,
        startDate,
        deadline,
        status,
        description,
        checklist: splitChecklist,
        fileLink,
        clientApprovalRequired,
        internalApprovalRequired,
        internalApproved: existing?.internalApproved || false,
        clientApproved: existing?.clientApproved || false,
        tags: selectedTags,
      };

      onUpdateTask(updatedTask);
      setEditingTaskId(null);
      setShowAddForm(false);

      // Reset Form
      setTitle("");
      setDescription("");
      setChecklistText("");
      setFileLink("");
      setSelectedTags([]);
      return;
    }

    const splitChecklist = checklistText
      .split(",")
      .map(s => s.trim())
      .filter(Boolean)
      .map((text, idx) => ({
        id: `cl-${Date.now()}-${idx}`,
        text,
        done: false,
      }));

    const newTask: Task = {
      id: `t-${Date.now()}`,
      title,
      clientId,
      assignedEmployeeId,
      category,
      priority,
      startDate,
      deadline,
      status,
      description,
      checklist: splitChecklist,
      fileLink,
      clientApprovalRequired,
      internalApprovalRequired,
      internalApproved: false,
      clientApproved: false,
      tags: selectedTags,
    };

    onAddTask(newTask);
    setShowAddForm(false);

    // Reset Form
    setTitle("");
    setDescription("");
    setChecklistText("");
    setFileLink("");
    setSelectedTags([]);
  };

  const handleToggleChecklist = (task: Task, itemId: string) => {
    const updatedCheck = task.checklist.map(item =>
      item.id === itemId ? { ...item, done: !item.done } : item
    );
    onUpdateTask({ ...task, checklist: updatedCheck });
  };

  const handleStatusChange = (task: Task, newStatus: string) => {
    onUpdateTask({ ...task, status: newStatus });
  };

  const handleApprovalToggle = (task: Task, type: "internal" | "client") => {
    if (type === "internal") {
      onUpdateTask({ ...task, internalApproved: !task.internalApproved });
    } else {
      onUpdateTask({ ...task, clientApproved: !task.clientApproved });
    }
  };

  const filteredTasks = tasks.filter(t => {
    if (filterClient && t.clientId !== filterClient) return false;
    if (filterEmployee && t.assignedEmployeeId !== filterEmployee) return false;
    if (filterTag && !(t.tags || []).includes(filterTag)) return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* OPERATIONS HEADER PANEL */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-cyan-400" /> Operational Task Board
          </h2>
          <p className="text-xs text-slate-400">
            Monitor workloads, evaluate active stages process flow, review assets, and approve drafts.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode("list")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all border ${
              viewMode === "list" ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-white/5 text-slate-300 border-white/10"
            }`}
          >
            Detailed View
          </button>
          <button
            onClick={() => setViewMode("kanban")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all border ${
              viewMode === "kanban" ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-white/5 text-slate-300 border-white/10"
            }`}
          >
            Custom Approval Board
          </button>
          <button
            onClick={() => {
              setShowAddForm(!showAddForm);
            }}
            className="px-4 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Create Task
          </button>
        </div>
      </div>

      {showAddForm && (
        /* TASK CREATION MODAL */
        <form onSubmit={handleCreate} className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4">
          <h3 className="font-bold text-lg text-cyan-400">
            {editingTaskId ? "✏ Edit Operational Task Card" : "Create Operational Task Card"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Task Title</label>
              <input required type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-slate-100" placeholder="e.g. 3 High contrast Jhumka illustrations" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-300">File Reference Link</label>
              <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-slate-100" placeholder="Figma or Frame.io URL" value={fileLink} onChange={(e) => setFileLink(e.target.value)} />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Target Brand Client</label>
              <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-slate-300" value={clientId} onChange={(e) => setClientId(e.target.value)}>
                {clients.map(c => <option key={c.id} value={c.id}>{c.brandName}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Assigned Team Specialist</label>
              <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-slate-300" value={assignedEmployeeId} onChange={(e) => setAssignedEmployeeId(e.target.value)}>
                {employees.map(e => <option key={e.id} value={e.id}>{e.name} ({e.role})</option>)}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Category Type</label>
              <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-slate-300" value={category} onChange={(e) => setCategory(e.target.value)}>
                {customSettings.taskCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Priority Level</label>
              <select className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-slate-300" value={priority} onChange={(e) => setPriority(e.target.value)}>
                {customSettings.priorityLevels.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Start Date</label>
              <input type="date" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-slate-100" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Deadline Target</label>
              <input type="date" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-slate-100" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={internalApprovalRequired} onChange={(e) => setInternalApprovalRequired(e.target.checked)} />
              <label className="text-slate-300 font-bold">Lock Internal Lead Review Stage</label>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" checked={clientApprovalRequired} onChange={(e) => setClientApprovalRequired(e.target.checked)} />
              <label className="text-slate-300 font-bold">Require External Client Sign-Off</label>
            </div>
          </div>

          <div className="space-y-1 text-xs">
            <label className="font-bold text-slate-300">Draft Checklist (comma-separated)</label>
            <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-slate-100 placeholder-slate-400" placeholder="Copy check, Typography margin check, Sync rendering" value={checklistText} onChange={(e) => setChecklistText(e.target.value)} />
          </div>

          <div className="space-y-1 text-xs">
            <label className="font-bold text-slate-300">Brief Description</label>
            <textarea className="w-full bg-slate-900 border border-white/10 rounded-lg p-2 text-xs text-slate-200 outline-none" rows={2} placeholder="Explain specific details, content notes, design aspects..." value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          {/* Custom Tagging Section */}
          <div className="p-4 bg-slate-950/45 rounded-xl border border-white/10 space-y-3.5 text-xs">
            <span className="font-extrabold text-slate-200 flex items-center gap-1.5 font-mono uppercase text-[10px] tracking-widest text-cyan-400">
              <Tag className="w-4 h-4" /> Categorization & Tagging Directory
            </span>
            
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-medium block">Active Selected Tags on Task:</span>
              <div className="flex flex-wrap gap-1.5 min-h-[36px] p-2 bg-slate-900 border border-white/5 rounded-lg">
                {selectedTags.length === 0 ? (
                  <span className="text-[10px] text-slate-500 italic font-medium p-1">No tags assigned yet. Click preset pills or type a custom tag below.</span>
                ) : (
                  selectedTags.map(tag => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wide bg-cyan-400/10 border border-cyan-400/30 text-cyan-300"
                    >
                      #{tag}
                      <button
                        type="button"
                        onClick={() => handleToggleFormTag(tag)}
                        className="text-cyan-500 hover:text-cyan-200 text-xs font-bold leading-none shrink-0"
                      >
                        ×
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-400 font-medium block">Select Project Categories & Priorities Presets:</span>
              <div className="flex flex-wrap gap-1 p-2 bg-white/2 rounded-lg border border-white/5 max-h-[110px] overflow-y-auto">
                {PRESET_TAGS.map(tag => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => handleToggleFormTag(tag)}
                      className={`px-2 py-0.5 rounded-full text-[9px] font-semibold tracking-wide border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-cyan-500 text-slate-950 border-cyan-400 font-black shadow-[0_0_10px_rgba(34,211,238,0.25)]"
                          : "bg-slate-900 border-white/15 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-100 outline-none focus:border-cyan-400"
                placeholder="Type dynamic custom tags... (e.g. CampaignA, Launch-Q2, Draft-3)"
                value={customTagInput}
                onChange={(e) => setCustomTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomTag();
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddCustomTag}
                className="px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 font-bold rounded-lg border border-cyan-500/25 cursor-pointer text-xs"
              >
                Add Tag
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            <button type="submit" className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider">
              {editingTaskId ? "Save task changes" : "Inject Task to Roster"}
            </button>
            {editingTaskId && (
              <button
                type="button"
                onClick={() => {
                  setEditingTaskId(null);
                  setShowAddForm(false);
                  // Reset form
                  setTitle("");
                  setDescription("");
                  setChecklistText("");
                  setFileLink("");
                  setSelectedTags([]);
                }}
                className="px-5 py-3 bg-white/10 hover:bg-white/20 text-slate-300 font-bold rounded-xl text-xs uppercase"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {/* FILTER BAR WITH TAG FILTERING */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-4 p-4 bg-white/5 rounded-xl border border-white/10 text-xs items-center">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">Brand:</span>
            <select className="bg-slate-900 border border-white/5 rounded p-1.5 text-slate-200 outline-none focus:border-cyan-400" value={filterClient} onChange={(e) => setFilterClient(e.target.value)}>
              <option value="">All Brands</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.brandName}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">Staff Assigned:</span>
            <select className="bg-slate-900 border border-white/5 rounded p-1.5 text-slate-200 outline-none focus:border-cyan-400" value={filterEmployee} onChange={(e) => setFilterEmployee(e.target.value)}>
              <option value="">All Employees</option>
              {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-200 font-semibold flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-cyan-400" /> Filter by Tag:
            </span>
            <select className="bg-slate-900 border border-white/10 text-cyan-400 font-bold rounded p-1.5 text-xs outline-none focus:border-cyan-400" value={filterTag} onChange={(e) => setFilterTag(e.target.value)}>
              <option value="">All Tagged Values</option>
              {Array.from(new Set(tasks.flatMap(tk => tk.tags || []))).filter(Boolean).map(tag => (
                <option key={tag} value={tag}>#{tag}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Dynamic Interactive Tag Filter Chips */}
        {tasks.some(tk => tk.tags && tk.tags.length > 0) && (
          <div className="flex flex-wrap gap-1.5 p-3 bg-slate-950/45 rounded-xl border border-white/5 text-xs items-center pl-4 animate-fadeIn">
            <span className="text-slate-400 text-[10px] font-extrabold uppercase tracking-widest mr-1 flex items-center gap-1 pr-1 border-r border-white/10">
              <Tag className="w-3 h-3 text-cyan-400" /> Active Tag Index:
            </span>
            <button
              onClick={() => setFilterTag("")}
              className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase font-black tracking-wider border cursor-pointer transition-all ${
                filterTag === ""
                  ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.2)]"
                  : "bg-transparent border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20"
              }`}
            >
              Show All
            </button>
            {Array.from(new Set(tasks.flatMap(tk => tk.tags || []))).filter(Boolean).map(tag => {
              const isActive = filterTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setFilterTag(isActive ? "" : tag)}
                  className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase font-black tracking-wider border cursor-pointer transition-all ${
                    isActive
                      ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.3)]"
                      : "bg-cyan-500/5 hover:bg-cyan-500/15 border-cyan-500/20 text-cyan-400 hover:text-cyan-200"
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {viewMode === "list" ? (
        /* LIST OPERATIONAL LIFE-CYCLE VIEW */
        <div className="space-y-4 max-h-[700px] overflow-y-auto">
          {filteredTasks.length === 0 ? (
            <p className="text-center p-8 text-xs text-slate-400 bg-white/5 rounded-xl border border-white/10">No tasks filter match found.</p>
          ) : (
            filteredTasks.map(t => (
              <div key={t.id} className="p-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4 hover:border-cyan-500/20 transition-all">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${
                      t.priority === "Urgent" || t.priority === "High" ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" : "bg-cyan-400"
                    }`}></span>
                    <div>
                      <h4 className="font-bold text-sm text-slate-100 flex items-center flex-wrap gap-2">
                        {t.title}
                        {t.tags && t.tags.length > 0 && (
                          <span className="flex flex-wrap gap-1">
                            {t.tags.map(tag => (
                              <span
                                key={tag}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setFilterTag(tag);
                                }}
                                className="px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider bg-cyan-450/10 border border-cyan-400/25 text-cyan-400 cursor-pointer hover:bg-cyan-400 hover:text-slate-950 transition-all font-sans"
                                title={`Filter by tag: #${tag}`}
                              >
                                #{tag}
                              </span>
                            ))}
                          </span>
                        )}
                      </h4>
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 mt-1 font-medium">
                        <span className="font-bold text-cyan-400">{getBrandName(t.clientId)}</span>
                        <span>•</span>
                        <span>Category: {t.category}</span>
                        <span>•</span>
                        <span>Assignee: {getEmployeeName(t.assignedEmployeeId)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-bold">
                    <span className="text-[10px] text-slate-400">STATUS:</span>
                    <select
                      className="bg-slate-950 border border-white/10 text-cyan-300 rounded-lg p-1.5 text-[10px] outline-none"
                      value={t.status}
                      onChange={(e) => handleStatusChange(t, e.target.value)}
                    >
                      {customSettings.workflowStages.map(stage => (
                        <option key={stage} value={stage}>{stage}</option>
                      ))}
                    </select>

                    <div className="flex items-center gap-1.5 font-sans">
                      <button
                        onClick={() => {
                          setEditingTaskId(t.id);
                          setTitle(t.title);
                          setClientId(t.clientId);
                          setAssignedEmployeeId(t.assignedEmployeeId);
                          setCategory(t.category);
                          setPriority(t.priority);
                          setStartDate(t.startDate);
                          setDeadline(t.deadline);
                          setStatus(t.status);
                          setDescription(t.description || "");
                          setChecklistText(t.checklist?.map(c => c.text).join(", ") || "");
                          setFileLink(t.fileLink || "");
                          setInternalApprovalRequired(t.internalApprovalRequired);
                          setClientApprovalRequired(t.clientApprovalRequired);
                          setSelectedTags(t.tags || []);
                          setShowAddForm(true);
                          // Scroll to top where the form exists
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="p-1 hover:bg-cyan-500/15 text-cyan-400 hover:text-cyan-300 rounded cursor-pointer"
                        title="Edit task details even if live/completed"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => onDeleteTask(t.id)} className="p-1 hover:bg-red-500/10 text-red-400 hover:text-red-300 rounded cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-3 border-t border-white/5">
                  {/* description */}
                  <div className="md:col-span-1 text-xs text-slate-300 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-bold text-slate-500 uppercase">Operational brief:</span>
                      <p className="mt-1 leading-snug">{t.description || "No specific detailed brief."}</p>
                    </div>
                    {t.fileLink && (
                      <a href={t.fileLink} className="mt-3 inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-bold hover:underline">
                        Open Project Asset <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {/* checklists */}
                  <div className="md:col-span-1 border-l border-white/5 pl-4">
                    <span className="text-[9px] font-bold text-slate-500 uppercase">Task Checklist Progression:</span>
                    {t.checklist?.length === 0 ? (
                      <p className="text-[11px] text-slate-400 mt-1">No checklist items formulated.</p>
                    ) : (
                      <div className="space-y-1 mt-1.5 text-xs">
                        {t.checklist?.map(c => (
                          <div key={c.id} className="flex items-center gap-2 cursor-pointer" onClick={() => handleToggleChecklist(t, c.id)}>
                            <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                              c.done ? "bg-cyan-500 border-cyan-400 text-slate-950" : "border-white/20"
                            }`}>
                              {c.done && <Check className="w-2.5 h-2.5" />}
                            </div>
                            <span className={c.done ? "line-through text-slate-500" : "text-slate-300"}>{c.text}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* approvals tier check */}
                  <div className="md:col-span-1 border-l border-white/5 pl-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-[9px] font-bold text-slate-500 uppercase block">Required Approval Signoffs:</span>

                      {t.internalApprovalRequired && (
                        <div className="flex items-center justify-between text-[11px] py-1 border-b border-white/5">
                          <span className="text-slate-300">Internal Creative Check:</span>
                          <button
                            onClick={() => handleApprovalToggle(t, "internal")}
                            className={`px-2 py-0.5 rounded text-[10px] font-black uppercase flex items-center gap-1 ${
                              t.internalApproved ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-slate-400"
                            }`}
                          >
                            {t.internalApproved ? "Approved" : "Awaiting check"}
                          </button>
                        </div>
                      )}

                      {t.clientApprovalRequired && (
                        <div className="flex items-center justify-between text-[11px] py-1 border-b border-white/5">
                          <span className="text-slate-300">External Client Verification:</span>
                          <button
                            onClick={() => handleApprovalToggle(t, "client")}
                            className={`px-2 py-0.5 rounded text-[10px] font-black uppercase flex items-center gap-1 ${
                              t.clientApproved ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-slate-400"
                            }`}
                          >
                            {t.clientApproved ? "Approved" : "Awaiting check"}
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500 flex justify-between pt-3">
                      <span>Start: {t.startDate}</span>
                      <span>Target: {t.deadline}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* DYNAMIC STAGES APPROVAL GAME BOARD */
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4 max-h-[750px]">
          {customSettings.workflowStages.map(stage => {
            const stageTasks = filteredTasks.filter(t => t.status === stage);
            return (
              <div key={stage} className="flex-shrink-0 w-64 bg-slate-950/40 border border-white/5 rounded-xl p-4 flex flex-col gap-3 min-h-[500px]">
                <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                  <span className="font-bold text-xs text-slate-200 tracking-wide">{stage}</span>
                  <span className="px-1.5 py-0.5 bg-white/5 text-[9px] text-slate-400 font-bold rounded-lg">{stageTasks.length}</span>
                </div>

                <div className="space-y-3 flex-1 overflow-y-auto">
                  {stageTasks.map(t => (
                    <div
                      key={t.id}
                      className="p-3 bg-white/5 rounded-lg border border-white/10 space-y-2 hover:border-cyan-400/20 transition-all cursor-pointer relative group"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] font-bold text-cyan-400">{getBrandName(t.clientId)}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingTaskId(t.id);
                              setTitle(t.title);
                              setClientId(t.clientId);
                              setAssignedEmployeeId(t.assignedEmployeeId);
                              setCategory(t.category);
                              setPriority(t.priority);
                              setStartDate(t.startDate);
                              setDeadline(t.deadline);
                              setStatus(t.status);
                              setDescription(t.description || "");
                              setChecklistText(t.checklist?.map(c => c.text).join(", ") || "");
                              setFileLink(t.fileLink || "");
                              setInternalApprovalRequired(t.internalApprovalRequired);
                              setClientApprovalRequired(t.clientApprovalRequired);
                              setSelectedTags(t.tags || []);
                              setShowAddForm(true);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="p-1 hover:bg-cyan-500/15 text-cyan-400 hover:text-cyan-300 rounded cursor-pointer"
                            title="Edit task live"
                          >
                            <Edit className="w-3 h-3" />
                          </button>
                          <span className={`w-1.5 h-1.5 rounded-full ${t.priority === "Urgent" ? "bg-red-500 animate-pulse" : "bg-cyan-400"}`}></span>
                        </div>
                      </div>

                      <h5 className="font-medium text-xs text-slate-100 group-hover:text-cyan-300 transition-colors leading-snug">{t.title}</h5>

                      {t.tags && t.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1.5">
                          {t.tags.map(tag => (
                            <span
                              key={tag}
                              onClick={(e) => {
                                e.stopPropagation();
                                setFilterTag(tag);
                              }}
                              className="px-1.5 py-0.5 rounded-full text-[7.5px] font-black uppercase bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 cursor-pointer hover:bg-cyan-400 hover:text-slate-950 transition-all font-sans"
                              title={`Filter by tag: #${tag}`}
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* quick selector to change stage */}
                      <div className="flex justify-between items-center pt-2 mt-2 border-t border-white/5 text-[9px] text-slate-400">
                        <span>Staff: {getEmployeeName(t.assignedEmployeeId).split(" ")[0]}</span>
                        <select
                          className="bg-[#021324] border border-white/10 text-slate-300 rounded text-[8px] p-0.5 max-w-[70px] outline-none"
                          value={t.status}
                          onChange={(e) => handleStatusChange(t, e.target.value)}
                        >
                          {customSettings.workflowStages.map(st => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

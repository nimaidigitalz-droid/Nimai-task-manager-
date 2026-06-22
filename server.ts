import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const DB_FILE = path.join(process.cwd(), "db.json");

// Default initial state matching empty template request with administrative staff
const INITIAL_DB = {
  clients: [],
  employees: [
    {
      id: "e-admin-1",
      name: "Rahul Admin",
      role: "Founder/Admin",
      department: "Executive Management",
      phone: "+91 99990 88880",
      email: "nimaidigitalz@gmail.com",
      skillSet: ["Agency Strategy", "Creative Management"],
      workCapacityPerDay: 10,
      joiningDate: "2026-01-01",
      salary: "₹5,00,000/mo",
      activeStatus: "Active",
      password: "Nimai@123"
    },
    {
      id: "e-admin-2",
      name: "Rahul Sharma",
      role: "Founder/Admin",
      department: "Executive Management",
      phone: "+91 99990 88881",
      email: "rahul@nimaidigitalz.com",
      skillSet: ["Agency Strategy", "Creative Management"],
      workCapacityPerDay: 10,
      joiningDate: "2026-01-01",
      salary: "₹5,00,000/mo",
      activeStatus: "Active",
      password: "Nimai@123"
    },
    {
      id: "e-admin-3",
      name: "KP Admin",
      role: "Founder/Admin",
      department: "Executive Management",
      phone: "+91 99990 88882",
      email: "kp7450643@gmail.com",
      skillSet: ["Agency Strategy", "Creative Management"],
      workCapacityPerDay: 10,
      joiningDate: "2026-01-01",
      salary: "₹5,00,000/mo",
      activeStatus: "Active",
      password: "krimi1234"
    },
    {
      id: "e-admin-4",
      name: "Nimai Corporate",
      role: "Founder/Admin",
      department: "Executive Management",
      phone: "+91 99990 88883",
      email: "admin@nimaidigitalz.com",
      skillSet: ["Agency Strategy", "Creative Management"],
      workCapacityPerDay: 10,
      joiningDate: "2026-01-01",
      salary: "₹5,00,000/mo",
      activeStatus: "Active",
      password: "Nimai@123"
    }
  ],
  tasks: [],
  shoots: [],
  contentCalendar: [],
  customSettings: {
    agencyName: "Nimai Digitalz",
    primaryColor: "#22d3ee",
    brandingNotes: "Premium high-contrast creative agency.",
    invoicePrefix: "NIMAI-INV",
    taxRatePercentage: 18,
    taskCategories: [
      "Static Post",
      "Carousel",
      "Reel Script",
      "Reel Editing",
      "Shoot Planning",
      "Caption",
      "Ads Campaign",
      "Website Work",
      "Client Report",
      "Strategy",
      "Story",
      "Branding"
    ],
    serviceTypes: [
      "Social Media Management",
      "Reel Shoots",
      "Video Editing",
      "Branding & Logo Design",
      "Ads Management",
      "Content Writing",
      "Web Development",
      "YouTube Optimization"
    ],
    employeeRoles: [
      "Graphic Designer",
      "Video Editor",
      "Content Writer",
      "Social Media Manager",
      "Ads Manager",
      "Website Developer",
      "Photographer",
      "Account Manager",
      "Founder/Admin"
    ],
    workflowStages: [
      "Not Started",
      "In Progress",
      "Internal Review",
      "Client Review",
      "Changes Required",
      "Approved",
      "Scheduled",
      "Posted",
      "Completed"
    ],
    priorityLevels: ["Low", "Medium", "High", "Urgent"],
    approvalSteps: ["Draft", "Internal Approved", "Client Approved", "Ready & Scheduled"],
    clientIndustries: [
      "Luxury Jewelry",
      "Electric Brand",
      "Invisible Grill",
      "D2C Brand",
      "Technology Services",
      "Apparel & Fashion",
      "Premium Hospitality"
    ],
    taskTemplates: [
      {
        name: "Standard Creative Workflow",
        steps: [
          "Requirement Brief Analysis",
          "Ideation & Mood Board Formulation",
          "Visual Graphics Draft",
          "Copy/Caption Alignment",
          "Founder Internal Review",
          "Client Direct CRM Approval"
        ]
      }
    ],
    shootChecklists: [
      "Verify camera sensors, SD Cards & lighting kit",
      "Pick up jewellery / brand sample inventory",
      "Coordinate active location set guidelines"
    ],
    reportTemplates: ["Strategic Growth Assessment", "Ad Campaign Outlay and Leads Audit"]
  },
  expenditures: []
};

function readDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_DB, null, 2), "utf-8");
      return INITIAL_DB;
    }
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    
    // Auto-heal missing fields in customSettings
    parsed.customSettings = {
      ...INITIAL_DB.customSettings,
      ...(parsed.customSettings || {})
    };

    // Ensure default administration/executive staff are always present in database
    if (!parsed.employees) {
      parsed.employees = [];
    }
    for (const defaultEmp of INITIAL_DB.employees) {
      const exists = parsed.employees.some((e: any) => e.email && e.email.toLowerCase() === defaultEmp.email.toLowerCase());
      if (!exists) {
        parsed.employees.push(defaultEmp);
      }
    }
    
    // Ensure nested fields are kept if they didn't exist in saved DB
    const keysToCheck = [
      "taskCategories", "serviceTypes", "employeeRoles", "workflowStages",
      "priorityLevels", "approvalSteps", "clientIndustries", "taskTemplates",
      "shootChecklists", "reportTemplates"
    ];
    for (const key of keysToCheck) {
      if (!parsed.customSettings[key]) {
        parsed.customSettings[key] = (INITIAL_DB.customSettings as any)[key];
      }
    }

    return parsed;
  } catch (err) {
    console.error("Error reading database file, using fallback.", err);
    return INITIAL_DB;
  }
}

function writeDb(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing to database file", err);
  }
}

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not defined. Please configure it in the Secrets panel inside Google AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const app = express();
const PORT = 3000;

app.use(express.json());

// API health endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// GET database
app.get("/api/db", (req, res) => {
  const db = readDb();
  res.json(db);
});

// POST update database fields
app.post("/api/db", (req, res) => {
  try {
    const freshData = req.body;
    const currentDb = readDb();
    const updatedDb = {
      ...currentDb,
      ...freshData
    };
    writeDb(updatedDb);
    res.json({ success: true, message: "Database saved in real-time." });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message || "Failed to sync" });
  }
});

// 1. Ask Nimai AI Core System Builder
app.post("/api/gemini/problem-solver", async (req, res) => {
  const { problem } = req.body || {};
  if (!problem) {
    return res.status(400).json({ error: "Problem input is required" });
  }

  try {
    const ai = getAiClient();
    const prompt = `You are the systems architect for Nimai Digitalz OS, a professional digital marketing agency.
Analyze this problem: "${problem}"
Suggest an actionable internal agency system to prevent and solve this problem.
You must respond in solid JSON matching the following schema structure:
{
  "systemName": "A concise, humble, literal name for the system (e.g., 'Carousel Posting Review Workflow')",
  "suggestedWorkflow": ["Step 1", "Step 2", "Step 3", "Step 4"],
  "taskChecklist": ["Checklist Item 1", "Checklist Item 2", "Checklist Item 3"],
  "reminderRule": "A simple automation reminder rule (e.g., 'If overdue by 24 hours, automatically send Slack alert to Founder')",
  "assignedRole": "One of: 'Graphic Designer', 'Video Editor', 'Content Writer', 'Social Media Manager', 'Ads Manager', 'Website Developer', 'Photographer', 'Account Manager', 'Founder/Admin'",
  "approvalProcess": "Steps for review and final check",
  "deadlineStructure": "Timeline policy (e.g., 'Writer submits 2 days before due date, designer finishes 1 day before')"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            systemName: { type: Type.STRING },
            suggestedWorkflow: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            taskChecklist: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            reminderRule: { type: Type.STRING },
            assignedRole: { type: Type.STRING },
            approvalProcess: { type: Type.STRING },
            deadlineStructure: { type: Type.STRING }
          },
          required: ["systemName", "suggestedWorkflow", "taskChecklist", "reminderRule", "assignedRole", "approvalProcess", "deadlineStructure"]
        }
      }
    });

    const resultText = response.text ? response.text.trim() : "{}";
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.warn("Gemini problem-solver rate limited or offline. Serving dynamic fallback:", error.message || error);
    const systemName = problem.toLowerCase().includes("caption") || problem.toLowerCase().includes("writer")
      ? "Content & Caption Approval Rigor Workflow"
      : problem.toLowerCase().includes("shoot") || problem.toLowerCase().includes("location")
      ? "On-Field Studio Shoot Checklists Protocol"
      : "Standard Agency SLA Workflow Guide";
    res.json({
      systemName,
      suggestedWorkflow: [
        "Create explicit task with due date matching client contract guidelines",
        "Assigned specialist submits draft within 48 hours for Peer review",
        "Peer editor inspects graphic fonts and caption contrast tone",
        "Submit to Founder/Admin for final sign-off prior to CRM publishing"
      ],
      taskChecklist: [
        "Verify color contrast and resolution limits of brand materials",
        "Check copy grammar, active voice, and brand hashtags",
        "Secure SLA sign-off from the Client Coordinator"
      ],
      reminderRule: "If task is overdue by 12 hours, trigger automated notifications to assigned role and executive team",
      assignedRole: "Social Media Manager",
      approvalProcess: "Double-check from on-duty Specialist followed by Founder final approval stamp",
      deadlineStructure: "Draft submitted 3 days before post schedule, designer finishes layout 1 day before"
    });
  }
});

// 2. AI Onboarding & Workflow Generator
app.post("/api/gemini/workflow-generator", async (req, res) => {
  const { brief } = req.body || {};
  if (!brief) {
    return res.status(400).json({ error: "Onboarding details/brief are required" });
  }

  try {
    const ai = getAiClient();
    const prompt = `You are the lead agency strategist for Nimai Digitalz OS, a professional digital marketing agency.
A new client has come in: "${brief}"
Generate the onboarding, launch elements, and structural outline in solid JSON matching this schema:
{
  "industryNotes": "Aesthetic style and structural advice",
  "onboardingChecklist": ["Step 1: Welcome call", "Step 2: Collect assets"],
  "first30DaysPlan": [
    { "week": "Week 1", "focus": "Strategy & Brand Moodboard" },
    { "week": "Week 2", "focus": "First batch content design" }
  ],
  "shootRequirements": ["Required kits, locations, props or models suitable for this industry"],
  "teamSuggestions": "Who (e.g., SMM + Designer) should support this client?",
  "recommendedDeliverables": "e.g., '12 static posts, 4 reels, 8 stories weekly'"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            industryNotes: { type: Type.STRING },
            onboardingChecklist: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            first30DaysPlan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  week: { type: Type.STRING },
                  focus: { type: Type.STRING }
                },
                required: ["week", "focus"]
              }
            },
            shootRequirements: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            teamSuggestions: { type: Type.STRING },
            recommendedDeliverables: { type: Type.STRING }
          },
          required: ["industryNotes", "onboardingChecklist", "first30DaysPlan", "shootRequirements", "teamSuggestions", "recommendedDeliverables"]
        }
      }
    });

    const resultText = response.text ? response.text.trim() : "{}";
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.warn("Gemini workflow-generator rate limited or offline. Serving dynamic fallback:", error.message || error);
    res.json({
      industryNotes: `Establish deep premium brand alignment focusing directly on visual elegance, contrast themes, and consistent post frequency related to: ${brief}`,
      onboardingChecklist: [
        "Kickoff Alignment Call & Brand DNA asset collection",
        "Setup internal workspace directory and share brand guidelines link",
        "Establish shooting schedules and initial model slots"
      ],
      first30DaysPlan: [
        { week: "Week 1", focus: "Brand boarding, logo swatches, and primary fonts setup" },
        { week: "Week 2", focus: "Grid aesthetic planning and initial copy drafting" },
        { week: "Week 3", focus: "First studio location shoot and template visual styling" },
        { week: "Week 4", focus: "Continuous content publishing workflow execution" }
      ],
      shootRequirements: ["Premium high-index lighting, model accessories, macro photography lens for detailed shots"],
      teamSuggestions: "Social Media Manager + Senior Graphic Designer",
      recommendedDeliverables: "15 Posts Monthly (including 8 Reels and 7 high-impact Carousel Swatches)"
    });
  }
});

// 3. AI Task Breakdown Engine
app.post("/api/gemini/task-breakdown", async (req, res) => {
  const { taskRequest } = req.body || {};
  if (!taskRequest) {
    return res.status(400).json({ error: "Task request is required" });
  }

  try {
    const ai = getAiClient();
    const prompt = `You are a project manager. Break down this deliverable goal: "${taskRequest}"
into smaller sub-tasks with estimated categories, priority recommendations, and description.
Represent this in solid JSON:
{
  "overallSummary": "Brief project management notes",
  "brokenSubtasks": [
    {
      "title": "Subtask title",
      "category": "One of: Static Post, Carousel, Reel Script, Reel Editing, Shoot Planning, Caption, Ads Campaign, Website Work, Client Report, Strategy, Story, Branding",
      "priority": "One of: Low, Medium, High, Urgent",
      "description": "Specific action to perform",
      "estimatedDays": 2,
      "checklist": ["Step 1", "Step 2"]
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallSummary: { type: Type.STRING },
            brokenSubtasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  category: { type: Type.STRING },
                  priority: { type: Type.STRING },
                  description: { type: Type.STRING },
                  estimatedDays: { type: Type.INTEGER },
                  checklist: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ["title", "category", "priority", "description", "estimatedDays", "checklist"]
              }
            }
          },
          required: ["overallSummary", "brokenSubtasks"]
        }
      }
    });

    const resultText = response.text ? response.text.trim() : "{}";
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.warn("Gemini task-breakdown rate limited or offline. Serving dynamic fallback:", error.message || error);
    res.json({
      overallSummary: `Actionable sub-task division to successfully accomplish: ${taskRequest}`,
      brokenSubtasks: [
        {
          title: "Setup moodboard & caption tone hooks",
          category: "Caption",
          priority: "High",
          description: "Establish initial taglines and written hooks matching the client's tone guidelines.",
          estimatedDays: 1,
          checklist: ["Research competitive handles", "Draft 3 creative headline options"]
        },
        {
          title: "Visual asset draft layout & edits",
          category: "Static Post",
          priority: "Medium",
          description: "Prepare raw designs and arrange fonts matching brand primary guidelines.",
          estimatedDays: 2,
          checklist: ["Export PNG in high ratio", "Verify contrast on dark canvas"]
        }
      ]
    });
  }
});

// 4. AI Strategic Daily Planner Brief
app.post("/api/gemini/daily-planner", async (req, res) => {
  try {
    const { clients, employees, activeTasks, shoots } = req.body;
    const ai = getAiClient();

    const summaryData = {
      clientsCount: clients?.length || 0,
      employeesCount: employees?.length || 0,
      activeTasksCount: activeTasks?.length || 0,
      overdueCount: activeTasks?.filter((t: any) => t.priority === "Urgent" || t.priority === "High")?.length || 0,
      shootsCount: shoots?.length || 0
    };

    const prompt = `You are the ultimate AI executive assistant of Nimai Digitalz OS. 
Prepare a strategic "Morning briefing" to state the most critical aspects of today's agency operation.
Keep comments ultra-tailored, professional, and directly actionable.
Here are the current core agency data highlights for context:
- ${summaryData.clientsCount} Active Clients
- ${summaryData.employeesCount} Dedicated Specialists
- ${summaryData.activeTasksCount} Pending Tasks
- ${summaryData.overdueCount} Critical/Urgent priority issues in queues
- ${summaryData.shootsCount} Upcoming Shoot Productions

Return a solid JSON payload matching this schema:
{
  "tacticalFocus": "Main high-priority recommendation for today",
  "alerts": [
    "Alert 1 (e.g., Rahul is assigned 5 tasks, capacity overloaded!)",
    "Alert 2"
  ],
  "optimalAllocations": [
    "Suggested allocation (e.g., Transfer Cafe Azure design task from Sarthak to Sneha to balance load.)"
  ],
  "motivationQuote": "A energetic literal agency quote (keep it brief and classy, no cheesy slop)"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tacticalFocus: { type: Type.STRING },
            alerts: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            optimalAllocations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            motivationQuote: { type: Type.STRING }
          },
          required: ["tacticalFocus", "alerts", "optimalAllocations", "motivationQuote"]
        }
      }
    });

    const resultText = response.text ? response.text.trim() : "{}";
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.warn("Gemini daily-planner rate limited or offline. Serving dynamic fallback:", error.message || error);
    res.json({
      tacticalFocus: "Align pending visual designs and content schedules for your core active brand client roster.",
      alerts: [
        "Unassigned reels need active captions mapped to SMM specialists.",
        "Check scheduled shooting dates to ensure camera kit readiness."
      ],
      optimalAllocations: [
        "Delegate next caption review to Social Media Manager roles for verification.",
        "Balance designer loads by shifting template review milestones."
      ],
      motivationQuote: "Continuous precision drives premium brand trust. Complete tasks, delight clients!"
    });
  }
});


// 5. AI Campaign Architect
app.post("/api/gemini/campaign-architect", async (req, res) => {
  const { projectDescription, currentDate } = req.body || {};
  if (!projectDescription) {
    return res.status(400).json({ error: "Project description is required" });
  }

  try {
    const ai = getAiClient();
    const prompt = `You are the Principal AI Campaign Architect of Nimai Digitalz OS.
A user wants to establish a comprehensive, structured digital marketing campaign architect plan for the following project:
"${projectDescription}"

The current reference date is: ${currentDate || "2026-06-21"}

Generate a highly structured JSON timeline structure of sub-tasks with precisely calculated deadlines, priority levels, and suggested agency staff roles.
Each task's deadline MUST be a real date calculated based on the reference date, succeeding prior sequential dependencies.
Suggested staff roles must be chosen from key Nimai agency specialists such as:
- 'Graphic Designer'
- 'Video Editor'
- 'Content Writer'
- 'Social Media Manager'
- 'Ads Manager'
- 'Website Developer'
- 'Photographer'
- 'Account Manager'
- 'Founder/Admin'

Please output a solid JSON payload matching this exact schema:
{
  "campaignName": "A polished, specific title for the digital campaign (e.g., 'Winter Collection Premium Launch Campaign')",
  "overallTimelineDesc": "A high-level strategic explanation of the roadmap, duration phases, and sequential dependencies.",
  "phases": [
    {
      "phaseName": "Phase 1: Research & Setup (or similar suitable phase title)",
      "duration": "Estimation of duration (e.g., Week 1 or 3 Days)",
      "tasks": [
        {
          "title": "A concise task description (e.g., 'Draft campaign copy & tone outlines')",
          "description": "More details about the technical deliverables or strategy for this subtask.",
          "priority": "One of: Low, Medium, High, Urgent",
          "suggestedRole": "One of the specialists mentioned above",
          "deadline": "A calculated YYYY-MM-DD date based on sequential flow from the reference date"
        }
      ]
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            campaignName: { type: Type.STRING },
            overallTimelineDesc: { type: Type.STRING },
            phases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phaseName: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  tasks: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        priority: { type: Type.STRING },
                        suggestedRole: { type: Type.STRING },
                        deadline: { type: Type.STRING }
                      },
                      required: ["title", "description", "priority", "suggestedRole", "deadline"]
                    }
                  }
                },
                required: ["phaseName", "duration", "tasks"]
              }
            }
          },
          required: ["campaignName", "overallTimelineDesc", "phases"]
        }
      }
    });

    const resultText = response.text ? response.text.trim() : "{}";
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.warn("Gemini campaign-architect rate limited or offline. Serving dynamic fallback:", error.message || error);
    const dateStr = currentDate || "2026-06-21";
    res.json({
      campaignName: `SMM Campaign Roadmap: ${projectDescription.substring(0, 35)}...`,
      overallTimelineDesc: "A structured, fast-track workflow phase including pre-setup research, design blueprinting, shoot execution, and recurring scheduled postings timeline.",
      phases: [
        {
          phaseName: "Phase 1: Setup & Design Blueprinting",
          duration: "5 Days",
          tasks: [
            {
              title: "Draft campaign templates & primary brand swatches",
              description: "Setup custom visual boards and tone guidelines for the campaign.",
              priority: "High",
              suggestedRole: "Social Media Manager",
              deadline: dateStr
            }
          ]
        },
        {
          phaseName: "Phase 2: Execution & Publishing",
          duration: "10 Days",
          tasks: [
            {
              title: "On-site content publishing & community monitoring",
              description: "Upload approved designs and run daily engagement tracking dashboards.",
              priority: "Medium",
              suggestedRole: "Social Media Manager",
              deadline: dateStr
            }
          ]
        }
      ]
    });
  }
});


// Configure development Vite server or production static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nimai Digitalz OS backend running on http://localhost:${PORT}`);
  });
}

startServer();

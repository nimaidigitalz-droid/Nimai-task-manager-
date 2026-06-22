import { Client, Employee, Task, ShootPlan, ContentCalendarItem, CustomizationSettings } from "../types";

// Clean state default templates as chosen by user. Unwanted mock templates are removed.
export const SEED_CLIENTS: Client[] = [];

export const SEED_EMPLOYEES: Employee[] = [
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
    performanceScore: 100,
    leaveAvailability: "Available",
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
    performanceScore: 100,
    leaveAvailability: "Available",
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
    performanceScore: 100,
    leaveAvailability: "Available",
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
    performanceScore: 100,
    leaveAvailability: "Available",
    password: "Nimai@123"
  }
];

export const SEED_TASKS: Task[] = [];

export const SEED_SHOOTS: ShootPlan[] = [];

export const SEED_CONTENT_CALENDAR: ContentCalendarItem[] = [];

export const DEFAULT_CUSTOMIZATION: CustomizationSettings = {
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
        "Visual Graphics Assets Draft",
        "Copy/Caption Alignment",
        "Founder Internal Review",
        "Client Direct CRM Approval"
      ]
    },
    {
      name: "Premium Shoot & Reel Assembly",
      steps: [
        "Shoot Concept & Directing Layout",
        "Hook and Script Crafting",
        "Product Collection PickUp / Production",
        "Cinematic Recording Assembly",
        "Video Editing & Audio Mastering"
      ]
    }
  ],
  shootChecklists: [
    "Verify camera sensors, SD Cards & lighting kit",
    "Pick up jewellery / brand sample inventory",
    "Coordinate active location set guidelines",
    "Confirm key contact and designer guidelines",
    "Sync visual deliverables with designer briefs"
  ],
  reportTemplates: ["Strategic Growth Assessment", "Ad Campaign Outlay and Leads Audit"]
};

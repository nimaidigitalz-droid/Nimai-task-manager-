export interface Client {
  id: string;
  clientName: string;
  brandName: string;
  industry: string;
  contactPerson: string;
  phoneNumber: string;
  email: string;
  instagramHandle: string;
  website: string;
  servicesSelected: string[];
  monthlyPackage: string;
  monthlyDeliverables: number;
  brandColors: string[]; // hex codes
  brandFonts: string;
  logoUrl?: string;
  contentStyleNotes: string;
  paymentDate: string; // "10th of every month"
  contractStartDate: string;
  contractEndDate: string;
  notes?: string;
  filesLinks?: { name: string; url: string }[];
}

export type EmployeeRole =
  | "Graphic Designer"
  | "Video Editor"
  | "Content Writer"
  | "Social Media Manager"
  | "Ads Manager"
  | "Website Developer"
  | "Photographer"
  | "Account Manager"
  | "Founder/Admin";

export interface Employee {
  id: string;
  name: string;
  role: EmployeeRole | string;
  department: string;
  phone: string;
  email: string;
  skillSet: string[];
  workCapacityPerDay: number; // e.g. 8 hours
  joiningDate: string;
  salary: string;
  activeStatus: "Active" | "Inactive";
  performanceScore?: number; // 0-100 scale
  leaveAvailability?: string; // "Available", "On Leave", "Available Part-time"
  password?: string; // Custom private login key
}

export type TaskCategory =
  | "Static Post"
  | "Carousel"
  | "Reel Script"
  | "Reel Editing"
  | "Shoot Planning"
  | "Caption"
  | "Ads Campaign"
  | "Website Work"
  | "Client Report"
  | "Strategy"
  | "Story"
  | "Branding";

export type TaskStatus =
  | "Not Started"
  | "In Progress"
  | "Internal Review"
  | "Client Review"
  | "Changes Required"
  | "Approved"
  | "Scheduled"
  | "Posted"
  | "Completed";

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface Task {
  id: string;
  title: string;
  clientId: string;
  assignedEmployeeId: string;
  category: TaskCategory | string;
  priority: "Low" | "Medium" | "High" | "Urgent" | string;
  startDate: string;
  deadline: string;
  status: TaskStatus | string;
  description: string;
  checklist: ChecklistItem[];
  fileLink?: string;
  clientApprovalRequired: boolean;
  internalApprovalRequired: boolean;
  internalApproved?: boolean;
  clientApproved?: boolean;
  tags?: string[];
}

export type ShootStatus =
  | "Idea Stage"
  | "Planning"
  | "Client Confirmed"
  | "Team Assigned"
  | "Shot List Ready"
  | "Shoot Completed"
  | "Editing Started"
  | "Delivered";

export interface ShootPlan {
  id: string;
  clientId: string;
  shootDate: string;
  shootTime: string;
  location: string;
  shootType: string;
  teamAssigned: string[]; // employee IDs
  modelsRequired: string;
  productsRequired: string;
  propsRequired: string;
  shotList: string[];
  reelConcepts: string;
  photoConcepts: string;
  outfitNotes: string;
  equipmentRequired: string;
  clientConfirmationStatus: "Pending" | "Confirmed" | "Cancelled";
  finalShootStatus: ShootStatus | string;
}

export type Platform =
  | "Instagram"
  | "Facebook"
  | "LinkedIn"
  | "YouTube"
  | "WhatsApp"
  | "Google My Business";

export interface ContentCalendarItem {
  id: string;
  date: string;
  clientId: string;
  platform: Platform | string;
  contentType: string; // e.g. "Carousel", "Video"
  topic: string;
  captionStatus: "Drafting" | "Completed" | "Approved";
  designStatus: "Not Started" | "In Progress" | "In Review" | "Completed";
  approvalStatus: "Pending" | "Approved";
  postingStatus: "Unscheduled" | "Scheduled" | "Posted";
  assignedPersonId: string;
}

export interface CustomWorkflowTemplate {
  name: string;
  steps: string[];
}

export interface CustomizationSettings {
  taskCategories: string[];
  serviceTypes: string[];
  employeeRoles: string[];
  workflowStages: string[];
  priorityLevels: string[];
  approvalSteps: string[];
  clientIndustries: string[];
  taskTemplates: CustomWorkflowTemplate[];
  shootChecklists: string[];
  reportTemplates: string[];
}

export interface Expenditure {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
}

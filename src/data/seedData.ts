import { Client, Employee, Task, ShootPlan, ContentCalendarItem, CustomizationSettings } from "../types";

export const SEED_CLIENTS: Client[] = [
  {
    id: "c-1",
    clientName: "Lilavati Jewellers",
    brandName: "Lilavati Heritage",
    industry: "Luxury Jewelry",
    contactPerson: "Amara Shah",
    phoneNumber: "+91 98200 12345",
    email: "amara@lilavatiheritage.com",
    instagramHandle: "@lilavati_jewellers",
    website: "www.lilavatiheritage.com",
    servicesSelected: ["Social Media Management", "Reel Shoots", "Branding"],
    monthlyPackage: "₹3,50,000/mo",
    monthlyDeliverables: 16, // 12 posts, 4 reels
    brandColors: ["#D4AF37", "#000000", "#FFFDD0", "#3E2723"], // Gold, Navy/Black, Cream
    brandFonts: "Playfair Display, Inter",
    contentStyleNotes: "High-contrast luxury visual style. Aesthetic close-ups of diamonds, emeralds, and heritage gold pieces. Editorial captions reflecting heritage and class.",
    paymentDate: "5th of every month",
    contractStartDate: "2026-01-01",
    contractEndDate: "2026-12-31",
    notes: "Requires client-side approval on all carousel designs. High-priority brand.",
    filesLinks: [
      { name: "Brand Guidelines PDF", url: "#" },
      { name: "S3 Raw Shoots Folder", url: "#" }
    ]
  },
  {
    id: "c-2",
    clientName: "FitMe Gym Group",
    brandName: "FitMe Gym",
    industry: "Fitness & Wellness",
    contactPerson: "Marcus Vance",
    phoneNumber: "+1 555-019-2834",
    email: "marcus@fitmegym.com",
    instagramHandle: "@fitmegym_global",
    website: "www.fitmegym.com",
    servicesSelected: ["Video Editing", "Ads Management", "Content Writing"],
    monthlyPackage: "₹3,00,000/mo",
    monthlyDeliverables: 20, // 8 static, 12 reels
    brandColors: ["#FF3E3E", "#111111", "#8E8E93", "#FFFFFF"], // Neon Red, Dark Charcoal, Slate
    brandFonts: "Outfit, Space Grotesk",
    contentStyleNotes: "Energetic, fast-paced edits. Motivation reels, trainer highlights, workout tips with bold overlay text. In-your-face modern styling.",
    paymentDate: "10th of every month",
    contractStartDate: "2026-02-15",
    contractEndDate: "2026-11-15",
    notes: "Prefers reels shot on high-fps camera and quick weekly edits.",
    filesLinks: [{ name: "FitMe Logo Vector Set", url: "#" }]
  },
  {
    id: "c-3",
    clientName: "Cafe Azure Culinary",
    brandName: "Cafe Azure",
    industry: "Food & Beverage",
    contactPerson: "Chef Sophia Lin",
    phoneNumber: "+91 94452 77889",
    email: "sophia@cafeazure.com",
    instagramHandle: "@cafeazure_bistro",
    website: "www.cafeazure.com",
    servicesSelected: ["Social Media Management", "Photography", "Strategy"],
    monthlyPackage: "₹2,00,000/mo",
    monthlyDeliverables: 15,
    brandColors: ["#0077BE", "#FFFFFF", "#E5D3B3", "#2C3E50"], // Azure ocean blue, white, warm sand
    brandFonts: "Cormorant Garamond, Inter",
    contentStyleNotes: "Warm, aesthetic bistro vibes. Focus on sourdough bakes, freshly poured lattes, Mediterranean plates. Natural sunlight styling.",
    paymentDate: "1st of every month",
    contractStartDate: "2026-03-01",
    contractEndDate: "2026-09-01",
    notes: "Shoots planned twice a month at Bandra location.",
    filesLinks: [{ name: "Summer Bistro Menu Assets", url: "#" }]
  },
  {
    id: "c-4",
    clientName: "Zenit Properties",
    brandName: "Zenit Real Estate",
    industry: "Luxury Real Estate",
    contactPerson: "Vikram Singhania",
    phoneNumber: "+91 88899 11223",
    email: "vikram@zenitrealestate.in",
    instagramHandle: "@zenit_estates",
    website: "www.zenitestates.in",
    servicesSelected: ["Ads Manager", "Website Work", "Client Report"],
    monthlyPackage: "₹5,00,000/mo",
    monthlyDeliverables: 10, // Walkthroughs
    brandColors: ["#1B365D", "#C5A059", "#FAFAFA", "#222222"], // Rich Indigo, Pale Gold
    brandFonts: "Montserrat, Playfair",
    contentStyleNotes: "Corporate sophistication. Wide architectural drone shots, minimal listing flyers, client success stories, property walkthrough videos.",
    paymentDate: "7th of every month",
    contractStartDate: "2025-10-01",
    contractEndDate: "2026-10-01",
    notes: "Ad campaigns run on meta and google leads.",
    filesLinks: [{ name: "Q2 Property Listing Inventory", url: "#" }]
  },
  {
    id: "c-5",
    clientName: "Velvet Aura Aesthetics",
    brandName: "Velvet Aura Skincare",
    industry: "Skincare & Wellness",
    contactPerson: "Dr. Rachel Green",
    phoneNumber: "+1 415-332-9011",
    email: "dr.rachel@velvetaura.com",
    instagramHandle: "@velvet_aura_skincare",
    website: "www.velvetauraskin.com",
    servicesSelected: ["Social Media Management", "Reel Script", "Branding"],
    monthlyPackage: "₹3,25,000/mo",
    monthlyDeliverables: 22,
    brandColors: ["#F5E6E8", "#D5BDBF", "#4A3E3D", "#FFFFFF"], // Rose gold-tinted cloud pastel
    brandFonts: "Inter, Lora",
    contentStyleNotes: "Clinical yet deeply soothing aesthetic. High-quality informative reels focusing on ingredients (Hyaluron, retinol advice), satisfying clinical treatments.",
    paymentDate: "12th of every month",
    contractStartDate: "2026-04-01",
    contractEndDate: "2027-04-01",
    notes: "All reels require Script review and Clinical verification before design.",
    filesLinks: [{ name: "Ingredients Aesthetic Guideline", url: "#" }]
  },
  {
    id: "c-6",
    clientName: "Organic Harvest D2C",
    brandName: "Organic Harvest",
    industry: "E-Commerce & Retail",
    contactPerson: "Amit Verma",
    phoneNumber: "+91 91234 56789",
    email: "amit.v@organicharvest.co.in",
    instagramHandle: "@organic_harvest_d2c",
    website: "www.organicharvest.co.in",
    servicesSelected: ["Ads Campaign", "Carousel", "Caption"],
    monthlyPackage: "₹2,50,000/mo",
    monthlyDeliverables: 18,
    brandColors: ["#2E7D32", "#FFF8E1", "#8D6E63", "#212121"], // Natural Green, Warm Yellow, Earth Brown
    brandFonts: "Satoshi, Inter",
    contentStyleNotes: "Earthy, organic, eco-friendly. Focuses on transparency, farm-to-table delivery, sustainable jars. User generated content formatting.",
    paymentDate: "20th of every month",
    contractStartDate: "2026-05-01",
    contractEndDate: "2026-11-01",
    notes: "Main platform is Instagram and Facebook Shops.",
    filesLinks: [{ name: "Product Catalog PDF", url: "#" }]
  },
  {
    id: "c-7",
    clientName: "Pixel Craft Tech",
    brandName: "Pixel Craft Studios",
    industry: "Technology & SaaS",
    contactPerson: "Neil Gaiman",
    phoneNumber: "+1 650-889-4455",
    email: "neil@pixelcraft.io",
    instagramHandle: "@pixelcraft_studios",
    website: "www.pixelcraft.io",
    servicesSelected: ["Website Work", "Strategy", "Social Media Management"],
    monthlyPackage: "₹4,00,000/mo",
    monthlyDeliverables: 12,
    brandColors: ["#6200EE", "#03DAC6", "#121212", "#CF6679"], // Tech Violet, Neon Teal, Obsidian
    brandFonts: "Fira Code, DM Sans",
    contentStyleNotes: "Futuristic dark styling, neon micro-interactions, infographics showcasing clean developer metrics, developer workflow memes.",
    paymentDate: "15th of every month",
    contractStartDate: "2026-01-15",
    contractEndDate: "2026-12-15",
    notes: "SaaS brand needing high-quality UX and developer focus.",
    filesLinks: [{ name: "Figma Main Tech UI", url: "#" }]
  },
  {
    id: "c-8",
    clientName: "Stellar Apparel",
    brandName: "Stellar Athleisure",
    industry: "E-Commerce & Retail",
    contactPerson: "Chloe Bennett",
    phoneNumber: "+1 310-776-5544",
    email: "chloe@stellarapparel.com",
    instagramHandle: "@stellar_athleisure",
    website: "www.stellarathleisure.com",
    servicesSelected: ["Social Media Management", "Reel Editing", "Caption"],
    monthlyPackage: "₹3,80,000/mo",
    monthlyDeliverables: 24, // 16 reels, 8 static posts
    brandColors: ["#E91E63", "#00BCD4", "#212121", "#FAFAFA"], // Bold Magenta, Hyper Cyan
    brandFonts: "Synatx, Helvetica Neue",
    contentStyleNotes: "High-octane urban street style. Transition edits, flashing beats, outdoor skateboard lifestyle content. High influencer collaboration volume.",
    paymentDate: "3rd of every month",
    contractStartDate: "2026-02-01",
    contractEndDate: "2027-02-01",
    notes: "Aesthetic is fast fashion focus. Constant story presence.",
    filesLinks: [{ name: "Influencer PR Address List", url: "#" }]
  },
  {
    id: "c-9",
    clientName: "Apex Legal Consultants",
    brandName: "Apex Legal",
    industry: "Professional Services",
    contactPerson: "Rajesh Kothari",
    phoneNumber: "+91 22 2640 1000",
    email: "r.kothari@apexlegal.in",
    instagramHandle: "@apex_legal_briefs",
    website: "www.apexlegal.co.in",
    servicesSelected: ["Content Writing", "Client Report", "Strategy"],
    monthlyPackage: "₹1,50,000/mo",
    monthlyDeliverables: 8,
    brandColors: ["#0C2340", "#85754E", "#F9F9F9", "#111111"], // Deep Navy, Antique Luxury Bronze
    brandFonts: "Cinzel, Garamond",
    contentStyleNotes: "Highly informative, secure visual profile. Supreme-court updates summaries, business regulations walkthroughs, executive quotes templates.",
    paymentDate: "28th of every month",
    contractStartDate: "2026-05-15",
    contractEndDate: "2027-05-15",
    notes: "Strict professional aesthetic. No trendy background music.",
    filesLinks: [{ name: "Consulting License Dossier", url: "#" }]
  },
  {
    id: "c-10",
    clientName: "Bloom & Petals Event",
    brandName: "Bloom & Petals",
    industry: "Floristry & Events",
    contactPerson: "Elena Martinez",
    phoneNumber: "+1 718-490-2345",
    email: "elena@bloomandpetals.com",
    instagramHandle: "@bloomandpetals_nyc",
    website: "www.bloomandpetalsnyc.com",
    servicesSelected: ["Social Media Management", "Photography", "Story"],
    monthlyPackage: "₹2,20,000/mo",
    monthlyDeliverables: 14,
    brandColors: ["#FCE4EC", "#F48FB1", "#880E4F", "#FFFFFF"], // Soft Pink, Berry Red
    brandFonts: "Dancing Script, Inter",
    contentStyleNotes: "Whimsical, intimate, elegant. Time-lapses of bouquet assembly, aesthetic floristry closeups, event behind-the-scenes visuals.",
    paymentDate: "5th of every month",
    contractStartDate: "2026-01-10",
    contractEndDate: "2026-10-10",
    notes: "Requires high output behind-the-scenes story snippets every Saturday.",
    filesLinks: [{ name: "Florist Vendor Guidelines", url: "#" }]
  }
];

export const SEED_EMPLOYEES: Employee[] = [
  {
    id: "e-1",
    name: "Rahul Sharma",
    role: "Founder/Admin",
    department: "Executive Management",
    phone: "+91 99990 88880",
    email: "rahul@nimaidigitalz.com",
    skillSet: ["Agency Strategy", "Product Direction", "Paid Campaign Design", "Client Negotiation"],
    workCapacityPerDay: 10,
    joiningDate: "2024-01-01",
    salary: "₹5,00,000/mo",
    activeStatus: "Active",
    performanceScore: 98,
    leaveAvailability: "Available"
  },
  {
    id: "e-2",
    name: "Priya Nair",
    role: "Account Manager",
    department: "Client Success",
    phone: "+91 98888 77777",
    email: "priya@nimaidigitalz.com",
    skillSet: ["Client Relations", "Project Management", "Feedback Loop", "Onboarding Management"],
    workCapacityPerDay: 8,
    joiningDate: "2024-06-01",
    salary: "₹1,80,000/mo",
    activeStatus: "Active",
    performanceScore: 95,
    leaveAvailability: "Available"
  },
  {
    id: "e-3",
    name: "Sarthak Goel",
    role: "Graphic Designer",
    department: "Creative Design",
    phone: "+91 97777 66666",
    email: "sarthak@nimaidigitalz.com",
    skillSet: ["Figma UI", "Adobe Illustrator", "Luxury Layouts", "Branding Vectors"],
    workCapacityPerDay: 8,
    joiningDate: "2025-02-01",
    salary: "₹1,20,000/mo",
    activeStatus: "Active",
    performanceScore: 82, // A bit of a bottleneck on deadlines sometimes!
    leaveAvailability: "Available"
  },
  {
    id: "e-4",
    name: "Sneha Patil",
    role: "Video Editor",
    department: "Post Production",
    phone: "+91 96666 55555",
    email: "sneha@nimaidigitalz.com",
    skillSet: ["Premiere Pro", "After Effects", "Reel Transitions", "Color Grading"],
    workCapacityPerDay: 8,
    joiningDate: "2024-11-01",
    salary: "₹1,30,000/mo",
    activeStatus: "Active",
    performanceScore: 92,
    leaveAvailability: "Available"
  },
  {
    id: "e-5",
    name: "Akash Deshmukh",
    role: "Content Writer",
    department: "Copywriting",
    phone: "+91 95555 44444",
    email: "akash@nimaidigitalz.com",
    skillSet: ["Aesthetic Copy", "Technical Legal Copy", "Reel Scripting", "Newsletter Crafting"],
    workCapacityPerDay: 8,
    joiningDate: "2025-01-10",
    salary: "₹90,000/mo",
    activeStatus: "Active",
    performanceScore: 89,
    leaveAvailability: "Available"
  },
  {
    id: "e-6",
    name: "Tanya Sen",
    role: "Social Media Manager",
    department: "Content Operations",
    phone: "+91 94444 33333",
    email: "tanya@nimaidigitalz.com",
    skillSet: ["Instagram Metrics", "Caption Schedules", "Community management", "Audience Engagement"],
    workCapacityPerDay: 8,
    joiningDate: "2024-08-15",
    salary: "₹1,10,000/mo",
    activeStatus: "Active",
    performanceScore: 91,
    leaveAvailability: "Available"
  },
  {
    id: "e-7",
    name: "Yash Vardhan",
    role: "Ads Manager",
    department: "Paid Acquisition",
    phone: "+91 93333 22222",
    email: "yash@nimaidigitalz.com",
    skillSet: ["Meta Ad Manager", "Google PPC Leads", "ROI Tracking", "A/B Layout Testing"],
    workCapacityPerDay: 8,
    joiningDate: "2025-03-01",
    salary: "₹1,50,000/mo",
    activeStatus: "Active",
    performanceScore: 94,
    leaveAvailability: "Available"
  },
  {
    id: "e-8",
    name: "Manish Rao",
    role: "Photographer",
    department: "On-field Shooting",
    phone: "+91 92222 11111",
    email: "manish@nimaidigitalz.com",
    skillSet: ["Sony FX3 Camera Operation", "Studio Lighting", "Aesthetic Food Shoots", "Direction"],
    workCapacityPerDay: 8,
    joiningDate: "2024-10-01",
    salary: "₹1,40,000/mo",
    activeStatus: "Active",
    performanceScore: 88,
    leaveAvailability: "Available"
  },
  {
    id: "e-9",
    name: "Divya Iyer",
    role: "Website Developer",
    department: "Web Development",
    phone: "+91 91111 00000",
    email: "divya@nimaidigitalz.com",
    skillSet: ["React & Vite", "NextJS", "Custom Shopify Layouts", "Tailwind styling"],
    workCapacityPerDay: 8,
    joiningDate: "2025-04-15",
    salary: "₹1,75,000/mo",
    activeStatus: "Active",
    performanceScore: 96,
    leaveAvailability: "Available"
  },
  {
    id: "e-10",
    name: "Rohan Mehta",
    role: "Graphic Designer",
    department: "Creative Design",
    phone: "+91 90000 99999",
    email: "rohan@nimaidigitalz.com",
    skillSet: ["Canvas Mockups", "Story layouts", "Basic Video Layout", "Brand assets sizing"],
    workCapacityPerDay: 8,
    joiningDate: "2025-05-20",
    salary: "₹80,000/mo",
activeStatus: "Active",
    performanceScore: 85,
    leaveAvailability: "Available Part-time"
  }
];

export const SEED_TASKS: Task[] = [
  {
    id: "t-1",
    title: "Heritage Jhumka Carousel Design Assets",
    clientId: "c-1", // Lilavati Heritage
    assignedEmployeeId: "e-3", // Sarthak Goel (Designer)
    category: "Carousel",
    priority: "High",
    startDate: "2026-06-20",
    deadline: "2026-06-24",
    status: "In Progress",
    description: "Design 8 elegant slides highlighting heritage handcrafted Jhumka earrings. Focus on extreme jewelry clarity, dark cream backdrop, gold accent font pairings.",
    checklist: [
      { id: "cl-1", text: "Create dark cream backgrounds and layout template", done: true },
      { id: "cl-2", text: "Export ultra-clear diamond earrings shots in png formats", done: true },
      { id: "cl-3", text: "Receive and lay out copy notes from Akash", done: false },
      { id: "cl-4", text: "Verify jewelry shine highlights under 200% scale zoom", done: false }
    ],
    fileLink: "https://figma.com/file/lilavati-carousel-jhumka",
    clientApprovalRequired: true,
    internalApprovalRequired: true,
    internalApproved: false,
    clientApproved: false
  },
  {
    id: "t-2",
    title: "Marcus Cardio Motivation Video Edit",
    clientId: "c-2", // FitMe Gym
    assignedEmployeeId: "e-4", // Sneha Patil (Video Editor)
    category: "Reel Editing",
    priority: "Urgent",
    startDate: "2026-06-21",
    deadline: "2026-06-22",
    status: "Internal Review",
    description: "Compile and sync high-action motivation clip of coach Marcus Vance on cardio workouts. Speed ramping transitions, neon red captions overlaying beats.",
    checklist: [
      { id: "cl-5", text: "Select high action cardio workout files from drive source", done: true },
      { id: "cl-6", text: "Sync neon red typography captions to speech", done: true },
      { id: "cl-7", text: "Add sub-bass transient swell music audio", done: true },
      { id: "cl-8", text: "Submit final 1080p rendering to Priya for review", done: false }
    ],
    fileLink: "https://frame.io/fitme-cardio-motivation",
    clientApprovalRequired: false,
    internalApprovalRequired: true,
    internalApproved: false,
    clientApproved: false
  },
  {
    id: "t-3",
    title: "Bistro Lavender Tea Photography Script",
    clientId: "c-3", // Cafe Azure bistro
    assignedEmployeeId: "e-5", // Akash (Writer)
    category: "Reel Script",
    priority: "Medium",
    startDate: "2026-06-21",
    deadline: "2026-06-25",
    status: "Not Started",
    description: "Write voiceover and aesthetic B-roll instructions for Cafe Azure's newly introduced lavender matcha iced latte.",
    checklist: [
      { id: "cl-9", text: "Interview Sophia on organic lavender syrup procurement", done: false },
      { id: "cl-10", text: "Draft a highly sensory 45s voiceover script", done: false },
      { id: "cl-11", text: "Include shot specifications for SMM photographer", done: false }
    ],
    clientApprovalRequired: true,
    internalApprovalRequired: false,
    internalApproved: false,
    clientApproved: false
  },
  {
    id: "t-4",
    title: "Malabar Hill Penthouse Campaign Setup",
    clientId: "c-4", // Zenit Properties
    assignedEmployeeId: "e-7", // Yash (Ads)
    category: "Ads Campaign",
    priority: "High",
    startDate: "2026-06-19",
    deadline: "2026-06-23",
    status: "Client Review",
    description: "Create and prepare Meta Leads Campaign targeting high-net-worth buyers for the private penthouse in Malabar Hill.",
    checklist: [
      { id: "cl-12", text: "Establish target audience metrics (High value real estates)", done: true },
      { id: "cl-13", text: "Prepare 3 design creatives representing beautiful interior view", done: true },
      { id: "cl-14", text: "Draft lead capture questionnaire forms", done: true },
      { id: "cl-15", text: "Submit ad mockups to Vikram for final confirmation", done: true }
    ],
    fileLink: "https://facebook.com/ads/manager/zenit-penthouse",
    clientApprovalRequired: true,
    internalApprovalRequired: true,
    internalApproved: true,
    clientApproved: false
  }
];

export const SEED_SHOOTS: ShootPlan[] = [
  {
    id: "s-1",
    clientId: "c-1", // Lilavati Jewellers
    shootDate: "2026-06-25",
    shootTime: "11:00 AM",
    location: "Studio 4B, Colaba, Mumbai",
    shootType: "Heritage Editorial Jewelry Production",
    teamAssigned: ["e-8", "e-2"], // Manish (Photographer), Priya (Manager)
    modelsRequired: "Kritika S., Saira J.",
    productsRequired: "Royal Bridal Choker, Emerald Temple Set, Gold Polki Bangles",
    propsRequired: "Vintage royal brass mirror, red velvet cushions, marigold petals garlands, antique wooden platter",
    shotList: [
      "Medium close up of Kritika looking away showing detail of Earring & Choker",
      "Macro close up of Polki bangle engraving on black stone surface",
      "Saira pouring milk teapot showing bangles reflection"
    ],
    reelConcepts: "1. Behind the shine: macro details. 2. The heirlooms: bridal transition reveal of jewelry sets",
    photoConcepts: "High shadow dramatic classical portraits reflecting royal court paintings.",
    outfitNotes: "Deep green and maroon traditional royal silk sarees with narrow gold borders.",
    equipmentRequired: "Sony FX3 camera, 90mm macro lens, Nanlite 300C tubes with softbox, tripods",
    clientConfirmationStatus: "Confirmed",
    finalShootStatus: "Shot List Ready"
  },
  {
    id: "s-2",
    clientId: "c-3", // Cafe Azure bistro
    shootDate: "2026-06-22",
    shootTime: "08:30 AM",
    location: "Cafe Azure Khar branch, Mumbai",
    shootType: "Bistro morning atmosphere and beverage pour videos",
    teamAssigned: ["e-8", "e-6"], // Manish (Photographer), Tanya (SMM)
    modelsRequired: "None (Barista Rohan will act as hands model)",
    productsRequired: "Lavender Sourdough Toast, Cold Espresso Tonic, Citrus pancakes",
    propsRequired: "Sunlight refractors, small flower pots",
    shotList: [
      "Espresso shot pulling in slow motion",
      "Fresh syrup dripping over syrup slice on wooden table",
      "First bite aesthetic slice from sourdough"
    ],
    reelConcepts: "10 seconds of pure serotonin coffee morning ASMR loop.",
    photoConcepts: "Bright, airy, minimalist cafe style with strong natural overhead daylight.",
    outfitNotes: "Cafe apron over white linen shirt.",
    equipmentRequired: "A7SIII camera with 24-70mm lens, small stabilizer, microphone for ASMR",
    clientConfirmationStatus: "Confirmed",
    finalShootStatus: "Planning"
  }
];

export const SEED_CONTENT_CALENDAR: ContentCalendarItem[] = [
  {
    id: "cc-1",
    date: "2026-06-22",
    clientId: "c-1",
    platform: "Instagram",
    contentType: "Carousel",
    topic: "History of Polki Diamonds: An Heirloom Secret",
    captionStatus: "Approved",
    designStatus: "In Progress",
    approvalStatus: "Pending",
    postingStatus: "Unscheduled",
    assignedPersonId: "e-3" // Sarthak
  },
  {
    id: "cc-2",
    date: "2026-06-22",
    clientId: "c-2",
    platform: "Instagram",
    contentType: "Reel",
    topic: "Marcus Extreme HIIT Speed Workout Routine",
    captionStatus: "Completed",
    designStatus: "Completed",
    approvalStatus: "Approved",
    postingStatus: "Scheduled",
    assignedPersonId: "e-4" // Sneha
  },
  {
    id: "cc-3",
    date: "2026-06-23",
    clientId: "c-3",
    platform: "Facebook",
    contentType: "Static Post",
    topic: "Why we source our lavender directly from clean orchards",
    captionStatus: "Drafting",
    designStatus: "Not Started",
    approvalStatus: "Pending",
    postingStatus: "Unscheduled",
    assignedPersonId: "e-5" // Akash
  },
  {
    id: "cc-4",
    date: "2026-06-24",
    clientId: "c-4",
    platform: "LinkedIn",
    contentType: "Static Post",
    topic: "Market Analysis: Why Malabar Hill remains Mumbai's premier luxury hub",
    captionStatus: "Completed",
    designStatus: "In Progress",
    approvalStatus: "Pending",
    postingStatus: "Unscheduled",
    assignedPersonId: "e-7" // Yash
  }
];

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
    "Performance Marketing",
    "Reel Shoots",
    "Corporate Website Work",
    "Ad-Hoc Design Packages",
    "Brand DNA consultation"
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
  approvalSteps: ["Internal Creative Check", "Account Lead Clearance", "External Client Verification"],
  clientIndustries: ["Luxury Projects", "Fitness & Wellness", "Bistros / Restaurants", "SaaS / Tech", "D2C Brands", "Professional Services"],
  taskTemplates: [
    {
      name: "3 Slide Infographic Bundle",
      steps: [
        "SMM draft research brief",
        "Writer designs messaging punchlines",
        "Designer implements clean drafts on light grid",
        "Internal review clearance",
        "Client review submission"
      ]
    },
    {
      name: "High Energy Reel Workflow",
      steps: [
        "Competitor research trend check",
        "Raw audio music clip selection",
        "Narrative scripting",
        "Photographer location shoots",
        "Video Editor Rampey sync overlay text"
      ]
    }
  ],
  shootChecklists: [
    "Verify secondary battery chargings",
    "Check main Sony camera storage slot count",
    "Coordinate prop purchase list invoice clearance",
    "Share model coordinate pins to SMM lead"
  ],
  reportTemplates: [
    "Monthly Deliverables Completion Score PDF",
    "Weekly Campaign Meta Ad ROI Spreadsheet",
    "Employee Bandwidth Battery Overview Log"
  ]
};

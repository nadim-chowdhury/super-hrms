export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  status: "active" | "inactive" | "prospect";
  source: string;
  lastContactDate: string;
  tags: string[];
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  source: "website" | "referral" | "social" | "cold-call" | "event" | "advertising";
  status: "new" | "contacted" | "qualified" | "proposal" | "negotiation" | "won" | "lost";
  score: number;
  assignedTo: string;
  value: number;
  createdDate: string;
  lastActivity: string;
}

export interface Deal {
  id: string;
  title: string;
  company: string;
  contactName: string;
  value: number;
  stage: "discovery" | "proposal" | "negotiation" | "contract" | "closed-won" | "closed-lost";
  probability: number;
  assignedTo: string;
  expectedCloseDate: string;
  createdDate: string;
  description: string;
}

export interface Account {
  id: string;
  name: string;
  industry: string;
  website: string;
  phone: string;
  revenue: number;
  employees: number;
  status: "active" | "inactive" | "prospect";
  healthScore: number;
  ownerName: string;
  location: string;
  createdDate: string;
}

export interface CrmTask {
  id: string;
  title: string;
  description: string;
  type: "call" | "email" | "meeting" | "follow-up" | "demo";
  status: "pending" | "in-progress" | "completed" | "cancelled";
  priority: "low" | "medium" | "high" | "urgent";
  assignedTo: string;
  relatedTo: string;
  dueDate: string;
  completedDate: string | null;
}

export interface Quotation {
  id: string;
  number: string;
  clientName: string;
  clientEmail: string;
  dealId: string | null;
  items: { description: string; quantity: number; unitPrice: number; total: number }[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: "draft" | "sent" | "accepted" | "rejected" | "expired";
  validUntil: string;
  createdDate: string;
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(99);

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

function between(min: number, max: number): number {
  return Math.floor(rand() * (max - min + 1)) + min;
}

function dateStr(start: string, end: string): string {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  return new Date(s + rand() * (e - s)).toISOString().split("T")[0];
}

const companyNames = [
  "TechNova Solutions", "Meridian Dynamics", "Apex Cloud Systems", "BlueShift Analytics",
  "Quantum Edge Labs", "Prism Digital", "Stratos Innovations", "ClearPath Software",
  "Nimbus Platform", "Ironclad Security", "Vertex AI", "Polaris Data",
  "Catalyst Ventures", "Horizon Enterprise", "Zenith Corp", "Atlas Global",
  "Forge Industries", "Pinnacle Systems", "Elevate Corp", "Mosaic Technologies",
];

const industries = [
  "Technology", "Healthcare", "Finance", "Manufacturing", "Retail",
  "Education", "Real Estate", "Consulting", "Media", "Energy",
];

const salesReps = [
  "Alex Morgan", "Jordan Chen", "Casey Patel", "Morgan Santos",
  "Taylor Kim", "Blake Mueller", "Riley Larsson", "Quinn Dubois",
];

const contactPositions = [
  "CEO", "CTO", "VP of Engineering", "Head of Product",
  "Director of Marketing", "Senior Manager", "Procurement Lead",
  "IT Director", "CFO", "Operations Manager",
];

const sources = ["website", "referral", "social", "cold-call", "event", "advertising"] as const;
const tags = ["enterprise", "startup", "smb", "high-value", "renewal", "upsell", "new-business"];

const contacts: Contact[] = Array.from({ length: 30 }, (_, i) => {
  const company = companyNames[i % companyNames.length];
  const fNames = ["Sophia", "Liam", "Olivia", "Noah", "Emma", "Ethan", "Ava", "Mason", "Isabella", "James", "Mia", "Lucas", "Charlotte", "Benjamin", "Amelia", "Henry", "Harper", "Alexander", "Evelyn", "Daniel", "Abigail", "Matthew", "Emily", "Sebastian", "Elizabeth", "Jack", "Sofia", "Owen", "Ella", "Samuel"];
  const lNames = ["Rivera", "Cooper", "Howard", "Ward", "Brooks", "Kelly", "Sanders", "Price", "Bennett", "Wood", "Barnes", "Ross", "Henderson", "Coleman", "Jenkins", "Perry", "Powell", "Long", "Patterson", "Hughes", "Flores", "Washington", "Butler", "Simmons", "Foster", "Bryant", "Alexander", "Russell", "Griffin", "Diaz"];

  return {
    id: `contact-${i + 1}`,
    firstName: fNames[i],
    lastName: lNames[i],
    email: `${fNames[i].toLowerCase()}.${lNames[i].toLowerCase()}@${company.toLowerCase().replace(/\s+/g, "")}.com`,
    phone: `+1 (${between(200, 999)}) ${between(100, 999)}-${between(1000, 9999)}`,
    company,
    position: pick(contactPositions),
    status: pick(["active", "active", "inactive", "prospect"] as const),
    source: pick(sources),
    lastContactDate: dateStr("2025-11-01", "2026-03-19"),
    tags: [pick(tags), pick(tags)].filter((v, i, a) => a.indexOf(v) === i),
  };
});

const leadStatuses: Lead["status"][] = ["new", "contacted", "qualified", "proposal", "negotiation", "won", "lost"];

const leads: Lead[] = Array.from({ length: 25 }, (_, i) => {
  const contact = contacts[i % contacts.length];
  return {
    id: `lead-${i + 1}`,
    name: `${contact.firstName} ${contact.lastName}`,
    email: contact.email,
    company: contact.company,
    phone: contact.phone,
    source: pick(sources),
    status: pick(leadStatuses),
    score: between(20, 100),
    assignedTo: pick(salesReps),
    value: between(5, 200) * 1000,
    createdDate: dateStr("2025-10-01", "2026-03-15"),
    lastActivity: dateStr("2026-02-01", "2026-03-19"),
  };
});

const dealStages: Deal["stage"][] = ["discovery", "proposal", "negotiation", "contract", "closed-won", "closed-lost"];

const deals: Deal[] = [
  { id: "deal-1", title: "Enterprise Suite License", company: "TechNova Solutions", contactName: "Sophia Rivera", value: 125000, stage: "negotiation", probability: 70, assignedTo: "Alex Morgan", expectedCloseDate: "2026-04-15", createdDate: "2026-01-20", description: "Annual enterprise license for full platform access" },
  { id: "deal-2", title: "Cloud Migration Project", company: "Meridian Dynamics", contactName: "Liam Cooper", value: 85000, stage: "proposal", probability: 50, assignedTo: "Jordan Chen", expectedCloseDate: "2026-05-01", createdDate: "2026-02-10", description: "Migrate legacy infra to cloud" },
  { id: "deal-3", title: "Analytics Platform Deal", company: "BlueShift Analytics", contactName: "Noah Ward", value: 200000, stage: "contract", probability: 90, assignedTo: "Casey Patel", expectedCloseDate: "2026-03-30", createdDate: "2025-12-01", description: "Advanced analytics and BI platform" },
  { id: "deal-4", title: "Security Audit Package", company: "Ironclad Security", contactName: "Emma Brooks", value: 45000, stage: "discovery", probability: 25, assignedTo: "Morgan Santos", expectedCloseDate: "2026-06-15", createdDate: "2026-03-05", description: "Comprehensive security audit and compliance" },
  { id: "deal-5", title: "AI Integration Service", company: "Vertex AI", contactName: "Ethan Kelly", value: 175000, stage: "negotiation", probability: 65, assignedTo: "Taylor Kim", expectedCloseDate: "2026-04-30", createdDate: "2026-01-15", description: "AI model integration and fine-tuning" },
  { id: "deal-6", title: "Data Platform Renewal", company: "Polaris Data", contactName: "Ava Sanders", value: 95000, stage: "closed-won", probability: 100, assignedTo: "Blake Mueller", expectedCloseDate: "2026-02-28", createdDate: "2025-11-20", description: "Annual renewal with feature upgrade" },
  { id: "deal-7", title: "Startup Growth Package", company: "Catalyst Ventures", contactName: "Mason Price", value: 35000, stage: "proposal", probability: 40, assignedTo: "Riley Larsson", expectedCloseDate: "2026-05-15", createdDate: "2026-02-25", description: "Growth tier for scaling startups" },
  { id: "deal-8", title: "Manufacturing ERP", company: "Forge Industries", contactName: "Isabella Bennett", value: 310000, stage: "discovery", probability: 20, assignedTo: "Quinn Dubois", expectedCloseDate: "2026-07-01", createdDate: "2026-03-10", description: "End-to-end ERP for manufacturing" },
  { id: "deal-9", title: "Digital Transformation", company: "Horizon Enterprise", contactName: "James Wood", value: 150000, stage: "closed-won", probability: 100, assignedTo: "Alex Morgan", expectedCloseDate: "2026-01-31", createdDate: "2025-10-15", description: "Complete digital transformation" },
  { id: "deal-10", title: "Marketing Automation", company: "Prism Digital", contactName: "Mia Barnes", value: 68000, stage: "closed-lost", probability: 0, assignedTo: "Jordan Chen", expectedCloseDate: "2026-03-01", createdDate: "2025-12-10", description: "Marketing automation platform" },
];

const accounts: Account[] = companyNames.map((name, i) => ({
  id: `account-${i + 1}`,
  name,
  industry: pick(industries),
  website: `https://${name.toLowerCase().replace(/\s+/g, "")}.com`,
  phone: `+1 (${between(200, 999)}) ${between(100, 999)}-${between(1000, 9999)}`,
  revenue: between(1, 50) * 1000000,
  employees: between(50, 5000),
  status: pick(["active", "active", "inactive", "prospect"] as const),
  healthScore: between(40, 100),
  ownerName: pick(salesReps),
  location: pick(["San Francisco, CA", "New York, NY", "London, UK", "Berlin, DE", "Austin, TX", "Toronto, CA", "Seattle, WA", "Chicago, IL"]),
  createdDate: dateStr("2024-01-01", "2026-03-01"),
}));

const taskTypes: CrmTask["type"][] = ["call", "email", "meeting", "follow-up", "demo"];
const priorities: CrmTask["priority"][] = ["low", "medium", "medium", "high", "urgent"];

const crmTasks: CrmTask[] = Array.from({ length: 20 }, (_, i) => {
  const status = pick(["pending", "in-progress", "completed", "cancelled"] as const);
  return {
    id: `task-${i + 1}`,
    title: pick([
      "Follow up on proposal", "Schedule demo call", "Send pricing doc",
      "Review contract draft", "Quarterly business review", "Onboarding call",
      "Upsell discussion", "Support escalation meeting", "Product feedback session",
      "Reference check call", "Partnership alignment", "Renewal negotiation",
    ]),
    description: "Task description placeholder",
    type: pick(taskTypes),
    status,
    priority: pick(priorities),
    assignedTo: pick(salesReps),
    relatedTo: pick(companyNames),
    dueDate: dateStr("2026-03-15", "2026-05-30"),
    completedDate: status === "completed" ? dateStr("2026-03-01", "2026-03-19") : null,
  };
});

const quotations: Quotation[] = Array.from({ length: 8 }, (_, i) => {
  const items = Array.from({ length: between(2, 5) }, () => {
    const qty = between(1, 20);
    const price = between(500, 15000);
    return {
      description: pick(["Platform License", "Support Package", "Custom Integration", "Training Sessions", "API Access", "Data Migration", "Consulting Hours"]),
      quantity: qty,
      unitPrice: price,
      total: qty * price,
    };
  });
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const tax = Math.round(subtotal * 0.1);
  const discount = Math.round(subtotal * (between(0, 15) / 100));

  return {
    id: `quote-${i + 1}`,
    number: `QT-2026-${String(i + 1).padStart(4, "0")}`,
    clientName: pick(companyNames),
    clientEmail: `billing@${pick(companyNames).toLowerCase().replace(/\s+/g, "")}.com`,
    dealId: i < deals.length ? deals[i].id : null,
    items,
    subtotal,
    tax,
    discount,
    total: subtotal + tax - discount,
    status: pick(["draft", "sent", "accepted", "rejected", "expired"] as const),
    validUntil: dateStr("2026-04-01", "2026-06-30"),
    createdDate: dateStr("2026-02-01", "2026-03-19"),
  };
});

export const crmDemoData = {
  contacts,
  leads,
  deals,
  accounts,
  crmTasks,
  quotations,
};

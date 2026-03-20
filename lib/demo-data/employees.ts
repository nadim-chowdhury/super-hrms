export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  status: "active" | "on-leave" | "probation" | "terminated";
  joinDate: string;
  salary: number;
  managerId: string | null;
  avatar: string | null;
  location: string;
  employmentType: "full-time" | "part-time" | "contract" | "intern";
}

export interface Department {
  id: string;
  name: string;
  managerId: string;
  budget: number;
  headCount: number;
  description: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: "annual" | "sick" | "personal" | "maternity" | "unpaid";
  startDate: string;
  endDate: string;
  status: "pending" | "approved" | "rejected";
  reason: string;
  days: number;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  clockIn: string | null;
  clockOut: string | null;
  status: "present" | "absent" | "late" | "half-day" | "remote";
  hours: number;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  tax: number;
  netPay: number;
  status: "processed" | "pending" | "draft";
}

export interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "full-time" | "part-time" | "contract" | "remote";
  applicants: number;
  status: "open" | "closed" | "draft";
  postedDate: string;
  closingDate: string;
}

export interface Applicant {
  id: string;
  name: string;
  email: string;
  jobId: string;
  stage: "applied" | "screening" | "interview" | "offer" | "hired" | "rejected";
  appliedDate: string;
  rating: number;
  resume: string;
}

export interface PerformanceReview {
  id: string;
  employeeId: string;
  employeeName: string;
  reviewerId: string;
  reviewerName: string;
  period: string;
  overallRating: number;
  status: "completed" | "in-progress" | "pending";
  goals: { title: string; progress: number; status: "on-track" | "at-risk" | "completed" }[];
}

const departments: Department[] = [
  { id: "dept-1", name: "Engineering", managerId: "emp-1", budget: 850000, headCount: 28, description: "Software development and infrastructure" },
  { id: "dept-2", name: "Product", managerId: "emp-5", budget: 420000, headCount: 12, description: "Product management and strategy" },
  { id: "dept-3", name: "Design", managerId: "emp-8", budget: 320000, headCount: 8, description: "UI/UX design and brand" },
  { id: "dept-4", name: "Marketing", managerId: "emp-12", budget: 550000, headCount: 15, description: "Growth, content, and demand gen" },
  { id: "dept-5", name: "Sales", managerId: "emp-15", budget: 680000, headCount: 20, description: "Revenue and partnership development" },
  { id: "dept-6", name: "Human Resources", managerId: "emp-20", budget: 280000, headCount: 6, description: "People operations and culture" },
  { id: "dept-7", name: "Finance", managerId: "emp-25", budget: 350000, headCount: 9, description: "Financial planning and accounting" },
  { id: "dept-8", name: "Customer Success", managerId: "emp-30", budget: 400000, headCount: 14, description: "Client retention and support" },
];

const firstNames = [
  "Alex", "Jordan", "Morgan", "Casey", "Cameron", "Riley", "Taylor", "Quinn",
  "Avery", "Blake", "Drew", "Emery", "Finley", "Harper", "Jules", "Kai",
  "Lane", "Marlow", "Noel", "Parker", "Reese", "Sage", "Toby", "Val",
  "Wren", "Zara", "Ellis", "Eden", "Phoenix", "River", "Sloane", "Tatum",
  "Hayden", "Jamie", "Kendall", "Logan", "Micah", "Nico", "Oakley", "Peyton",
  "Remy", "Skyler", "Devon", "Emerson", "Frankie", "Gray", "Holiday", "Indigo",
];

const lastNames = [
  "Chen", "Patel", "Nakamura", "Santos", "Kim", "Okonkwo", "Mueller",
  "Larsson", "Dubois", "Rossi", "Tanaka", "Garcia", "Williams", "Schmidt",
  "Johansson", "Park", "Silva", "O'Brien", "Kowalski", "Nguyen", "Ahmed",
  "Krishnamurthy", "Thompson", "Herrera", "Volkov", "Ferreira", "Lindberg",
  "Moreau", "Watanabe", "Ali", "Jensen", "Bianchi", "Torres", "Ivanov",
  "Yamamoto", "Andersen", "Costa", "Novak", "Franklin", "Bergström",
  "Reyes", "Sato", "Petrov", "Eriksson", "Mori", "Fischer", "Hansen", "Lee",
];

const designations = [
  "Software Engineer", "Senior Software Engineer", "Staff Engineer",
  "Engineering Manager", "Product Manager", "Senior Product Manager",
  "UI/UX Designer", "Senior Designer", "Design Lead",
  "Marketing Specialist", "Marketing Manager", "Content Strategist",
  "Account Executive", "Sales Manager", "Sales Director",
  "HR Specialist", "HR Manager", "Recruiter",
  "Financial Analyst", "Finance Manager", "Controller",
  "Customer Success Manager", "Support Engineer", "CS Lead",
  "Data Analyst", "DevOps Engineer", "QA Engineer",
];

const locations = [
  "San Francisco, CA", "New York, NY", "Austin, TX", "Seattle, WA",
  "London, UK", "Berlin, DE", "Toronto, CA", "Remote",
];

function generateId(prefix: string, index: number): string {
  return `${prefix}-${index + 1}`;
}

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDate(start: string, end: string): string {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  const d = new Date(s + Math.random() * (e - s));
  return d.toISOString().split("T")[0];
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(42);

function seededPick<T>(arr: readonly T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

function seededBetween(min: number, max: number): number {
  return Math.floor(rand() * (max - min + 1)) + min;
}

function seededDate(start: string, end: string): string {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  const d = new Date(s + rand() * (e - s));
  return d.toISOString().split("T")[0];
}

const deptNames = departments.map((d) => d.name);

const employees: Employee[] = Array.from({ length: 48 }, (_, i) => {
  const firstName = firstNames[i];
  const lastName = lastNames[i];
  const dept = deptNames[i % deptNames.length];
  const statuses: Employee["status"][] = ["active", "active", "active", "active", "on-leave", "probation"];
  const empTypes: Employee["employmentType"][] = ["full-time", "full-time", "full-time", "part-time", "contract", "intern"];

  return {
    id: generateId("emp", i),
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@superhrms.com`,
    phone: `+1 (${seededBetween(200, 999)}) ${seededBetween(100, 999)}-${seededBetween(1000, 9999)}`,
    department: dept,
    designation: seededPick(designations),
    status: seededPick(statuses),
    joinDate: seededDate("2020-01-15", "2025-12-01"),
    salary: seededBetween(55, 180) * 1000,
    managerId: i < 8 ? null : generateId("emp", i % 8),
    avatar: null,
    location: seededPick(locations),
    employmentType: seededPick(empTypes),
  };
});

const leaveTypes: LeaveRequest["type"][] = ["annual", "sick", "personal", "maternity", "unpaid"];
const leaveStatuses: LeaveRequest["status"][] = ["pending", "approved", "approved", "approved", "rejected"];

const leaveRequests: LeaveRequest[] = Array.from({ length: 25 }, (_, i) => {
  const emp = employees[i % employees.length];
  const start = seededDate("2026-01-01", "2026-06-30");
  const days = seededBetween(1, 10);
  const endDate = new Date(start);
  endDate.setDate(endDate.getDate() + days);

  return {
    id: generateId("leave", i),
    employeeId: emp.id,
    employeeName: `${emp.firstName} ${emp.lastName}`,
    type: seededPick(leaveTypes),
    startDate: start,
    endDate: endDate.toISOString().split("T")[0],
    status: seededPick(leaveStatuses),
    reason: seededPick([
      "Family vacation planned",
      "Medical appointment",
      "Personal matters",
      "Feeling unwell",
      "Child's school event",
      "Home renovations",
      "Wedding attendance",
      "Recovery after surgery",
    ]),
    days,
  };
});

const attendanceStatuses: AttendanceRecord["status"][] = ["present", "present", "present", "present", "late", "half-day", "remote", "absent"];

function generateMonthAttendance(empId: string, year: number, month: number): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const daysInMonth = new Date(year, month, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month - 1, day);
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;

    const status = seededPick(attendanceStatuses);
    const clockInHour = status === "late" ? seededBetween(10, 11) : seededBetween(8, 9);
    const clockInMin = seededBetween(0, 59);
    const workHours = status === "half-day" ? seededBetween(3, 5) : seededBetween(7, 9);

    records.push({
      id: `att-${empId}-${year}${String(month).padStart(2, "0")}${String(day).padStart(2, "0")}`,
      employeeId: empId,
      date: date.toISOString().split("T")[0],
      clockIn: status === "absent" ? null : `${String(clockInHour).padStart(2, "0")}:${String(clockInMin).padStart(2, "0")}`,
      clockOut: status === "absent" ? null : `${String(clockInHour + workHours).padStart(2, "0")}:${String(seededBetween(0, 59)).padStart(2, "0")}`,
      status,
      hours: status === "absent" ? 0 : workHours,
    });
  }

  return records;
}

const payrollRecords: PayrollRecord[] = employees.slice(0, 30).map((emp, i) => {
  const basic = emp.salary / 12;
  const allowances = basic * 0.15;
  const deductions = basic * 0.05;
  const tax = basic * 0.22;
  const statuses: PayrollRecord["status"][] = ["processed", "processed", "pending", "draft"];

  return {
    id: generateId("pay", i),
    employeeId: emp.id,
    employeeName: `${emp.firstName} ${emp.lastName}`,
    month: "2026-03",
    basicSalary: Math.round(basic),
    allowances: Math.round(allowances),
    deductions: Math.round(deductions),
    tax: Math.round(tax),
    netPay: Math.round(basic + allowances - deductions - tax),
    status: seededPick(statuses),
  };
});

const jobPostings: JobPosting[] = [
  { id: "job-1", title: "Senior Frontend Engineer", department: "Engineering", location: "Remote", type: "full-time", applicants: 47, status: "open", postedDate: "2026-02-15", closingDate: "2026-04-15" },
  { id: "job-2", title: "Product Designer", department: "Design", location: "San Francisco, CA", type: "full-time", applicants: 32, status: "open", postedDate: "2026-02-20", closingDate: "2026-04-20" },
  { id: "job-3", title: "Marketing Manager", department: "Marketing", location: "New York, NY", type: "full-time", applicants: 28, status: "open", postedDate: "2026-03-01", closingDate: "2026-04-30" },
  { id: "job-4", title: "DevOps Engineer", department: "Engineering", location: "Austin, TX", type: "full-time", applicants: 19, status: "open", postedDate: "2026-03-05", closingDate: "2026-05-05" },
  { id: "job-5", title: "Data Analyst Intern", department: "Engineering", location: "Remote", type: "contract", applicants: 64, status: "open", postedDate: "2026-03-10", closingDate: "2026-04-10" },
  { id: "job-6", title: "Account Executive", department: "Sales", location: "London, UK", type: "full-time", applicants: 22, status: "closed", postedDate: "2026-01-10", closingDate: "2026-03-10" },
];

const applicantNames = [
  "Avery Mitchell", "Jordan Castillo", "Dakota Quinn", "Riley Brooks",
  "Cameron Hayes", "Morgan Foster", "Taylor Reid", "Quinn Sullivan",
  "Emerson Ward", "Phoenix Cole", "Sage Rivera", "Blake Perry",
  "Lane Crawford", "Harper Ellis", "Drew Barnes", "Kai Bennett",
];

const stages: Applicant["stage"][] = ["applied", "screening", "interview", "offer", "hired", "rejected"];

const applicants: Applicant[] = applicantNames.map((name, i) => ({
  id: generateId("app", i),
  name,
  email: `${name.toLowerCase().replace(" ", ".")}@email.com`,
  jobId: jobPostings[i % jobPostings.length].id,
  stage: seededPick(stages),
  appliedDate: seededDate("2026-02-01", "2026-03-18"),
  rating: seededBetween(3, 5),
  resume: "#",
}));

const performanceReviews: PerformanceReview[] = employees.slice(0, 15).map((emp, i) => ({
  id: generateId("perf", i),
  employeeId: emp.id,
  employeeName: `${emp.firstName} ${emp.lastName}`,
  reviewerId: emp.managerId || "emp-1",
  reviewerName: emp.managerId
    ? `${employees.find((e) => e.id === emp.managerId)?.firstName || "Alex"} ${employees.find((e) => e.id === emp.managerId)?.lastName || "Chen"}`
    : "Alex Chen",
  period: "Q1 2026",
  overallRating: seededBetween(3, 5),
  status: seededPick(["completed", "in-progress", "pending"] as const),
  goals: [
    { title: "Complete project deliverables on time", progress: seededBetween(40, 100), status: seededPick(["on-track", "at-risk", "completed"] as const) },
    { title: "Improve team collaboration metrics", progress: seededBetween(30, 90), status: seededPick(["on-track", "at-risk", "completed"] as const) },
    { title: "Professional development training", progress: seededBetween(20, 100), status: seededPick(["on-track", "at-risk", "completed"] as const) },
  ],
}));

export const demoData = {
  employees,
  departments,
  leaveRequests,
  generateMonthAttendance,
  payrollRecords,
  jobPostings,
  applicants,
  performanceReviews,
};



export const currentUser = {
  name: "Amelia Chen",
  role: "Product Manager",
  email: "amelia.chen@taskmate.io",
  initials: "AC",
  department: "Product",
};

export const stats = [
  { label: "Tasks Completed", value: "42", change: "+12%", trend: "up" as const },
  { label: "Focus Hours", value: "18.5h", change: "+8%", trend: "up" as const },
  { label: "Meetings", value: "11", change: "-5%", trend: "down" as const },
  { label: "Productivity Score", value: "87", change: "+4%", trend: "up" as const },
];

export const upcomingMeetings = [
  { id: 1, title: "Sprint Planning", time: "10:00 AM", attendees: 8, location: "Zoom" },
  { id: 2, title: "Design Review", time: "1:30 PM", attendees: 5, location: "Conf Room A" },
  { id: 3, title: "1:1 with Marcus", time: "3:00 PM", attendees: 2, location: "Google Meet" },
  { id: 4, title: "Q4 Retro", time: "4:30 PM", attendees: 12, location: "Zoom" },
];

export const leaveRequests = [
  { id: 1, name: "James Wilson", type: "Annual Leave", dates: "Dec 22 – Jan 2", status: "Approved" },
  { id: 2, name: "Priya Patel", type: "Sick Leave", dates: "Today", status: "Approved" },
  { id: 3, name: "Sofia Rodriguez", type: "WFH", dates: "Tomorrow", status: "Pending" },
  { id: 4, name: "Ken Tanaka", type: "Half Day (AM)", dates: "Dec 19", status: "Pending" },
];

export const announcements = [
  { id: 1, title: "Q4 All-Hands Meeting", body: "Join us Friday at 3 PM for the quarterly review.", tag: "Company" },
  { id: 2, title: "Office closed Dec 25–26", body: "Holiday closure. Plan accordingly.", tag: "HR" },
  { id: 3, title: "New wellness benefit", body: "Free mental health support now available.", tag: "Benefits" },
];

export const recentActivity = [
  { id: 1, action: "Generated email to client", tool: "Email Generator", time: "12 min ago" },
  { id: 2, action: "Summarized Q4 planning notes", tool: "Notes Summarizer", time: "1 hr ago" },
  { id: 3, action: "Researched AI market trends", tool: "Research Assistant", time: "3 hr ago" },
  { id: 4, action: "Created weekly schedule", tool: "Task Planner", time: "Yesterday" },
];

export const team = [
  { name: "James Wilson", role: "Engineering", status: "On Leave", initials: "JW", color: "var(--success)" },
  { name: "Priya Patel", role: "Design", status: "Out Sick", initials: "PP", color: "var(--warning)" },
  { name: "Sofia Rodriguez", role: "Marketing", status: "WFH", initials: "SR", color: "var(--info)" },
  { name: "Marcus Lee", role: "Engineering", status: "Available", initials: "ML", color: "var(--success)" },
  { name: "Ken Tanaka", role: "Data", status: "In Meeting", initials: "KT", color: "var(--info)" },
  { name: "Hannah Brooks", role: "Product", status: "Available", initials: "HB", color: "var(--success)" },
];

export const notifications = [
  { id: 1, title: "Leave request approved", body: "Your Dec 22 – Jan 2 annual leave is approved.", time: "5 min ago", unread: true },
  { id: 2, title: "Meeting in 15 minutes", body: "Sprint Planning with Engineering team.", time: "10 min ago", unread: true },
  { id: 3, title: "AI summary ready", body: "Q4 planning notes have been summarized.", time: "1 hr ago", unread: true },
  { id: 4, title: "Deadline approaching", body: "Roadmap draft due tomorrow at 5 PM.", time: "2 hr ago", unread: false },
  { id: 5, title: "Sofia requested WFH", body: "WFH request awaits your approval.", time: "Yesterday", unread: false },
];

export const calendarEvents = [
  { id: 1, title: "Sprint Planning", date: 18, type: "meeting" },
  { id: 2, title: "James on Leave", date: 22, type: "leave-approved", span: 11 },
  { id: 3, title: "Company All-Hands", date: 19, type: "event" },
  { id: 4, title: "Sofia WFH", date: 19, type: "leave-pending" },
  { id: 5, title: "Half Day – Ken", date: 19, type: "half-day" },
  { id: 6, title: "Christmas Day", date: 25, type: "holiday" },
  { id: 7, title: "Design Review", date: 18, type: "meeting" },
  { id: 8, title: "Training: AI Tools", date: 20, type: "event" },
];

export const suggestedPrompts = [
  "Draft an email to the engineering team",
  "Summarize my meeting notes",
  "Create a work schedule for this week",
  "Research the AI productivity market",
  "Prioritize my tasks for today",
];

export const knowledgeCategories = [
  { name: "HR Policies", count: 24, icon: "Users" },
  { name: "Employee Benefits", count: 18, icon: "Heart" },
  { name: "Training & Learning", count: 32, icon: "GraduationCap" },
  { name: "Operations & SOPs", count: 47, icon: "Settings" },
  { name: "Company Information", count: 15, icon: "Building2" },
  { name: "Compliance", count: 12, icon: "ShieldCheck" },
];

export const popularQuestions = [
  "What is the company's annual leave policy?",
  "How do I submit an expense report?",
  "What benefits am I entitled to?",
  "How do I apply for maternity leave?",
  "Where can I find the onboarding checklist?",
  "What is the disciplinary process?",
];

export const documents = [
  { name: "Employee Handbook 2025", type: "PDF", dept: "HR", updated: "2 days ago", size: "2.4 MB" },
  { name: "Annual Leave Policy", type: "DOCX", dept: "HR", updated: "1 week ago", size: "180 KB" },
  { name: "Q4 Sales Report", type: "XLSX", dept: "Sales", updated: "3 days ago", size: "1.1 MB" },
  { name: "Onboarding Checklist", type: "PDF", dept: "HR", updated: "5 days ago", size: "340 KB" },
  { name: "Customer Service SOP", type: "PDF", dept: "Operations", updated: "Yesterday", size: "890 KB" },
  { name: "Brand Guidelines 2025", type: "PPTX", dept: "Marketing", updated: "1 month ago", size: "12.4 MB" },
];

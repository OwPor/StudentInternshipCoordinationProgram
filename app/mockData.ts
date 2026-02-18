// ─── Types ────────────────────────────────────────────────────
export type UserRole = "Student" | "Admin" | "Company" | "Faculty";

export interface Student {
    id: string;
    name: string;
    department: string;
    company: string;
    documentStatus: "Complete" | "Pending" | "Late";
    progress: number;
    dueDate: string;
}

export interface Approval {
    id: string;
    studentName: string;
    type: string;
    submittedAt: string;
    urgency: "Low" | "Medium" | "High";
}

export interface TimelineEvent {
    id: string;
    title: string;
    description: string;
    date: string;
    status: "completed" | "current" | "upcoming";
    icon: string;
}

export interface Notification {
    id: string;
    sender: string;
    message: string;
    time: string;
    read: boolean;
    avatar: string;
}

export interface Handbook {
    id: string;
    title: string;
    category: string;
    version: string;
    lastUpdated: string;
    description: string;
    pages: number;
}

export interface DepartmentChart {
    department: string;
    completed: number;
    pending: number;
    late: number;
}

export interface Message {
    id: string;
    sender: string;
    role: string;
    content: string;
    time: string;
    avatar: string;
}

export interface BottleneckAlert {
    id: string;
    title: string;
    count: number;
    severity: "critical" | "warning" | "info";
    description: string;
    icon: string;
}

// ─── Mock Data ────────────────────────────────────────────────

export const students: Student[] = [
    { id: "STU-001", name: "Maria Santos", department: "Computer Science", company: "Accenture PH", documentStatus: "Complete", progress: 100, dueDate: "2026-01-15" },
    { id: "STU-002", name: "Juan Dela Cruz", department: "Information Technology", company: "Globe Telecom", documentStatus: "Late", progress: 45, dueDate: "2026-01-20" },
    { id: "STU-003", name: "Angela Reyes", department: "Engineering", company: "Samsung PH", documentStatus: "Pending", progress: 72, dueDate: "2026-02-01" },
    { id: "STU-004", name: "Carlos Garcia", department: "Computer Science", company: "Canva", documentStatus: "Complete", progress: 100, dueDate: "2026-01-18" },
    { id: "STU-005", name: "Patricia Lim", department: "Business Admin", company: "Deloitte PH", documentStatus: "Late", progress: 30, dueDate: "2026-01-10" },
    { id: "STU-006", name: "Rafael Cruz", department: "Information Technology", company: "IBM PH", documentStatus: "Pending", progress: 60, dueDate: "2026-02-05" },
    { id: "STU-007", name: "Sophia Tan", department: "Engineering", company: "Intel PH", documentStatus: "Complete", progress: 100, dueDate: "2026-01-25" },
    { id: "STU-008", name: "Miguel Fernandez", department: "Computer Science", company: "Microsoft PH", documentStatus: "Late", progress: 20, dueDate: "2026-01-08" },
];

export const approvals: Approval[] = [
    { id: "APR-001", studentName: "Juan Dela Cruz", type: "MOA Extension", submittedAt: "2 hours ago", urgency: "High" },
    { id: "APR-002", studentName: "Angela Reyes", type: "Company Transfer", submittedAt: "5 hours ago", urgency: "Medium" },
    { id: "APR-003", studentName: "Patricia Lim", type: "Document Resubmission", submittedAt: "1 day ago", urgency: "High" },
    { id: "APR-004", studentName: "Rafael Cruz", type: "Schedule Change", submittedAt: "2 days ago", urgency: "Low" },
    { id: "APR-005", studentName: "Miguel Fernandez", type: "Early Termination", submittedAt: "3 hours ago", urgency: "High" },
];

export const timelineEvents: TimelineEvent[] = [
    { id: "TL-001", title: "Application Submitted", description: "Internship application form submitted to OJT coordinator.", date: "Jan 5, 2026", status: "completed", icon: "FileText" },
    { id: "TL-002", title: "Company Endorsement", description: "Endorsed to Accenture PH for Software Engineering role.", date: "Jan 12, 2026", status: "completed", icon: "Building2" },
    { id: "TL-003", title: "MOA Signed", description: "Memorandum of Agreement signed by all parties.", date: "Jan 20, 2026", status: "completed", icon: "PenTool" },
    { id: "TL-004", title: "Internship In Progress", description: "Currently completing 486/600 required hours.", date: "Ongoing", status: "current", icon: "Clock" },
    { id: "TL-005", title: "Final Report Due", description: "Submit comprehensive internship report and evaluation.", date: "Mar 15, 2026", status: "upcoming", icon: "FileCheck" },
    { id: "TL-006", title: "Exit Interview", description: "Schedule exit interview with OJT coordinator.", date: "Mar 20, 2026", status: "upcoming", icon: "Users" },
];

export const notifications: Notification[] = [
    { id: "NTF-001", sender: "Dr. Elena Marcelo", message: "Please upload your weekly journal entry ASAP. It's already 3 days overdue.", time: "10 min ago", read: false, avatar: "EM" },
    { id: "NTF-002", sender: "OJT Office", message: "Reminder: Mid-term evaluation forms due this Friday.", time: "1 hour ago", read: false, avatar: "OO" },
    { id: "NTF-003", sender: "Accenture HR", message: "Your performance review has been submitted. Great work!", time: "3 hours ago", read: true, avatar: "AH" },
    { id: "NTF-004", sender: "System", message: "Document 'Insurance Waiver' has been approved.", time: "Yesterday", read: true, avatar: "SY" },
    { id: "NTF-005", sender: "Prof. Mark Reyes", message: "I've updated the grading rubric. Please review the changes.", time: "Yesterday", read: true, avatar: "MR" },
    { id: "NTF-006", sender: "OJT Office", message: "New handbook v2.3 uploaded to the document library.", time: "2 days ago", read: true, avatar: "OO" },
];

export const handbooks: Handbook[] = [
    { id: "HB-001", title: "Official OJT Guidelines & Procedures", category: "General", version: "v3.1", lastUpdated: "Jan 2026", description: "Complete guide to internship procedures, requirements, and evaluation criteria.", pages: 45 },
    { id: "HB-002", title: "Student Document Checklist", category: "Documents", version: "v2.4", lastUpdated: "Dec 2025", description: "Master checklist of all required documents with submission deadlines.", pages: 12 },
    { id: "HB-003", title: "Company Partner Handbook", category: "Partners", version: "v1.8", lastUpdated: "Nov 2025", description: "Guidelines for company supervisors and HR coordinators.", pages: 28 },
    { id: "HB-004", title: "Grading Rubric & Evaluation Form", category: "Evaluation", version: "v2.0", lastUpdated: "Jan 2026", description: "Standardized evaluation criteria used across all departments.", pages: 8 },
    { id: "HB-005", title: "Insurance & Liability Waiver Guide", category: "Legal", version: "v1.5", lastUpdated: "Oct 2025", description: "Step-by-step instructions for insurance enrollment and liability waivers.", pages: 15 },
    { id: "HB-006", title: "Weekly Journal Template & Samples", category: "Documents", version: "v2.2", lastUpdated: "Dec 2025", description: "Official journal format with sample entries for reference.", pages: 10 },
    { id: "HB-007", title: "Faculty Coordinator Manual", category: "Faculty", version: "v1.3", lastUpdated: "Sep 2025", description: "Role responsibilities and procedures for faculty OJT coordinators.", pages: 20 },
];

export const departmentChartData: DepartmentChart[] = [
    { department: "Computer Science", completed: 85, pending: 10, late: 5 },
    { department: "Info Technology", completed: 60, pending: 25, late: 15 },
    { department: "Engineering", completed: 75, pending: 15, late: 10 },
    { department: "Business Admin", completed: 50, pending: 30, late: 20 },
    { department: "Education", completed: 90, pending: 8, late: 2 },
];

export const messages: Message[] = [
    { id: "MSG-001", sender: "Dr. Elena Marcelo", role: "Faculty Coordinator", content: "Hi Maria, I've reviewed your latest journal entry. The technical details are good but please add more reflection on soft skills development. Also, your DTR for last week is missing—please upload it by Friday.", time: "10:30 AM", avatar: "EM" },
    { id: "MSG-002", sender: "You", role: "Student", content: "Good morning, Ma'am! Thank you for the feedback. I'll revise the journal entry today and upload the DTR tonight. Should I also include the project documentation?", time: "10:45 AM", avatar: "YO" },
    { id: "MSG-003", sender: "Dr. Elena Marcelo", role: "Faculty Coordinator", content: "Yes, please include the project docs. Also, I wanted to let you know that your mid-term evaluation will be next week. Make sure all your documents are up to date before then.", time: "11:00 AM", avatar: "EM" },
    { id: "MSG-004", sender: "Mr. James Ong", role: "Company Supervisor", content: "Maria, great presentation yesterday. The team was impressed with your work on the API integration. I've submitted my supervisor evaluation to your school.", time: "2:15 PM", avatar: "JO" },
    { id: "MSG-005", sender: "You", role: "Student", content: "Thank you so much, Sir James! I learned a lot from the project. I'll continue working on the documentation as discussed.", time: "2:30 PM", avatar: "YO" },
];

export const bottleneckAlerts: BottleneckAlert[] = [
    { id: "BA-001", title: "Late Document Submissions", count: 12, severity: "critical", description: "Students with overdue document submissions exceeding 7 days", icon: "AlertTriangle" },
    { id: "BA-002", title: "Pending Approvals", count: 8, severity: "warning", description: "MOA and endorsement requests awaiting coordinator review", icon: "Clock" },
    { id: "BA-003", title: "Unanswered Messages", count: 5, severity: "info", description: "Student inquiries pending response for over 48 hours", icon: "MessageSquare" },
];

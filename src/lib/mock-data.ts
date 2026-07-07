import type { JobApplication, Resume } from "@/lib/types";

export const applications: JobApplication[] = [
  {
    id: "app-1",
    companyName: "Northstar Labs",
    jobTitle: "Frontend Engineer",
    jobUrl: "https://example.com/jobs/frontend-engineer",
    location: "Remote",
    workMode: "REMOTE",
    salaryMin: 110000,
    salaryMax: 145000,
    source: "LINKEDIN",
    status: "INTERVIEWING",
    appliedAt: "2026-06-25",
    responseAt: "2026-06-29",
    interviewAt: "2026-07-10",
    followUpAt: "2026-07-12",
    notes: "Strong match for React, accessibility, and dashboard experience."
  },
  {
    id: "app-2",
    companyName: "Beacon AI",
    jobTitle: "Full Stack Developer",
    location: "New York, NY",
    workMode: "HYBRID",
    salaryMin: 125000,
    salaryMax: 165000,
    source: "REFERRAL",
    status: "APPLIED",
    appliedAt: "2026-07-01",
    followUpAt: "2026-07-08",
    notes: "Referral from Mina. Emphasize Prisma and product analytics."
  },
  {
    id: "app-3",
    companyName: "Cloud Harbor",
    jobTitle: "Product Engineer",
    location: "Austin, TX",
    workMode: "ONSITE",
    source: "COMPANY_SITE",
    status: "REJECTED",
    appliedAt: "2026-06-12",
    responseAt: "2026-06-21",
    notes: "Good role, but onsite requirement was strict."
  },
  {
    id: "app-4",
    companyName: "SignalWorks",
    jobTitle: "React Developer",
    location: "Remote",
    workMode: "REMOTE",
    source: "RECRUITER",
    status: "SCREENING",
    appliedAt: "2026-07-03",
    responseAt: "2026-07-05",
    notes: "Recruiter screen completed. Waiting for technical round."
  }
];

export const resumes: Resume[] = [
  {
    id: "resume-1",
    name: "Full Stack Resume",
    fileType: "PDF",
    isDefault: true,
    createdAt: "2026-06-15"
  },
  {
    id: "resume-2",
    name: "Frontend-Focused Resume",
    fileType: "PDF",
    isDefault: false,
    createdAt: "2026-06-28"
  }
];

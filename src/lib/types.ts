export type ApplicationStatus =
  | "SAVED"
  | "APPLIED"
  | "SCREENING"
  | "INTERVIEWING"
  | "OFFER"
  | "REJECTED"
  | "WITHDRAWN"
  | "GHOSTED";

export type WorkMode = "REMOTE" | "HYBRID" | "ONSITE" | "UNKNOWN";

export type ApplicationSource =
  | "LINKEDIN"
  | "INDEED"
  | "COMPANY_SITE"
  | "REFERRAL"
  | "RECRUITER"
  | "OTHER";

export type JobApplication = {
  id: string;
  companyName: string;
  jobTitle: string;
  jobUrl?: string;
  location?: string;
  workMode: WorkMode;
  salaryMin?: number;
  salaryMax?: number;
  source: ApplicationSource;
  status: ApplicationStatus;
  appliedAt?: string;
  responseAt?: string;
  interviewAt?: string;
  followUpAt?: string;
  notes?: string;
};

export type Resume = {
  id: string;
  name: string;
  fileType: string;
  isDefault: boolean;
  createdAt: string;
};

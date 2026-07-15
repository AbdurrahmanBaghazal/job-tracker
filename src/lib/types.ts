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
  currency?: string;
  source: ApplicationSource;
  status: ApplicationStatus;
  appliedAt?: string;
  responseAt?: string;
  interviewAt?: string;
  followUpAt?: string;
  jobDescription?: string;
  notes?: string;
  contactName?: string;
  contactEmail?: string;
};

export type Resume = {
  id: string;
  name: string;
  fileType: string;
  isDefault: boolean;
  createdAt: string;
};

export type SavedCoverLetter = {
  id: string;
  companyName: string;
  jobTitle: string;
  tone: string;
  coverLetter: string;
  emailVersion?: string;
  strengths: string[];
  missingKeywords: string[];
  suggestedResumeTweaks: string[];
  model?: string;
  responseId?: string;
  createdAt: string;
};

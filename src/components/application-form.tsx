"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { createApplicationId, upsertApplication } from "@/lib/application-store";
import type { ApplicationSource, ApplicationStatus, JobApplication, WorkMode } from "@/lib/types";

const schema = z.object({
  companyName: z.string().min(1),
  jobTitle: z.string().min(1),
  jobUrl: z.string().url().optional().or(z.literal("")),
  location: z.string().optional(),
  status: z.string(),
  source: z.string(),
  workMode: z.string(),
  salaryMin: z.preprocess((value) => (value === "" ? undefined : value), z.coerce.number().optional()),
  salaryMax: z.preprocess((value) => (value === "" ? undefined : value), z.coerce.number().optional()),
  appliedAt: z.string().optional(),
  responseAt: z.string().optional(),
  interviewAt: z.string().optional(),
  followUpAt: z.string().optional(),
  contactName: z.string().optional(),
  contactEmail: z.string().email().optional().or(z.literal("")),
  jobDescription: z.string().optional(),
  notes: z.string().optional()
});

export function ApplicationForm({ application }: { application?: JobApplication }) {
  const router = useRouter();
  const [message, setMessage] = useState("");

  function handleSubmit(formData: FormData) {
    const payload = Object.fromEntries(formData.entries());
    const parsed = schema.safeParse(payload);

    if (!parsed.success) {
      setMessage("Please add a company, job title, and valid contact email if provided.");
      return;
    }

    const savedApplication: JobApplication = {
      id: application?.id ?? createApplicationId(),
      companyName: parsed.data.companyName,
      jobTitle: parsed.data.jobTitle,
      jobUrl: emptyToUndefined(parsed.data.jobUrl),
      location: emptyToUndefined(parsed.data.location),
      workMode: parsed.data.workMode as WorkMode,
      salaryMin: numberOrUndefined(parsed.data.salaryMin),
      salaryMax: numberOrUndefined(parsed.data.salaryMax),
      currency: application?.currency ?? "USD",
      source: parsed.data.source as ApplicationSource,
      status: parsed.data.status as ApplicationStatus,
      appliedAt: emptyToUndefined(parsed.data.appliedAt),
      responseAt: emptyToUndefined(parsed.data.responseAt),
      interviewAt: emptyToUndefined(parsed.data.interviewAt),
      followUpAt: emptyToUndefined(parsed.data.followUpAt),
      contactName: emptyToUndefined(parsed.data.contactName),
      contactEmail: emptyToUndefined(parsed.data.contactEmail),
      jobDescription: emptyToUndefined(parsed.data.jobDescription),
      notes: emptyToUndefined(parsed.data.notes)
    };

    upsertApplication(savedApplication);
    setMessage("Application saved locally.");
    router.push(`/applications/${savedApplication.id}`);
    router.refresh();
  }

  return (
    <form action={handleSubmit} className="space-y-5 rounded-lg border bg-card p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Company
          <input name="companyName" defaultValue={application?.companyName} className="w-full rounded-md border bg-background px-3 py-2" placeholder="Acme Inc." />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Job Title
          <input name="jobTitle" defaultValue={application?.jobTitle} className="w-full rounded-md border bg-background px-3 py-2" placeholder="Full Stack Engineer" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Job URL
          <input name="jobUrl" defaultValue={application?.jobUrl} className="w-full rounded-md border bg-background px-3 py-2" placeholder="https://..." />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Location
          <input name="location" defaultValue={application?.location} className="w-full rounded-md border bg-background px-3 py-2" placeholder="Remote, London, Istanbul..." />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="space-y-2 text-sm font-medium">
          Status
          <select name="status" defaultValue={application?.status ?? "SAVED"} className="w-full rounded-md border bg-background px-3 py-2">
            {["SAVED", "APPLIED", "SCREENING", "INTERVIEWING", "OFFER", "REJECTED", "WITHDRAWN", "GHOSTED"].map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium">
          Source
          <select name="source" defaultValue={application?.source ?? "OTHER"} className="w-full rounded-md border bg-background px-3 py-2">
            {["LINKEDIN", "INDEED", "COMPANY_SITE", "REFERRAL", "RECRUITER", "OTHER"].map((source) => (
              <option key={source}>{source}</option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium">
          Work Mode
          <select name="workMode" defaultValue={application?.workMode ?? "UNKNOWN"} className="w-full rounded-md border bg-background px-3 py-2">
            {["REMOTE", "HYBRID", "ONSITE", "UNKNOWN"].map((mode) => (
              <option key={mode}>{mode}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Salary Min
          <input name="salaryMin" type="number" defaultValue={application?.salaryMin} className="w-full rounded-md border bg-background px-3 py-2" placeholder="90000" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Salary Max
          <input name="salaryMax" type="number" defaultValue={application?.salaryMax} className="w-full rounded-md border bg-background px-3 py-2" placeholder="130000" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-4">
        <label className="space-y-2 text-sm font-medium">
          Applied
          <input name="appliedAt" type="date" defaultValue={application?.appliedAt} className="w-full rounded-md border bg-background px-3 py-2" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Response
          <input name="responseAt" type="date" defaultValue={application?.responseAt} className="w-full rounded-md border bg-background px-3 py-2" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Interview
          <input name="interviewAt" type="date" defaultValue={application?.interviewAt} className="w-full rounded-md border bg-background px-3 py-2" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Follow-up
          <input name="followUpAt" type="date" defaultValue={application?.followUpAt} className="w-full rounded-md border bg-background px-3 py-2" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Contact Name
          <input name="contactName" defaultValue={application?.contactName} className="w-full rounded-md border bg-background px-3 py-2" placeholder="Recruiter or hiring manager" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Contact Email
          <input name="contactEmail" type="email" defaultValue={application?.contactEmail} className="w-full rounded-md border bg-background px-3 py-2" placeholder="name@company.com" />
        </label>
      </div>
      <label className="space-y-2 text-sm font-medium">
        Job Description
        <textarea name="jobDescription" rows={6} defaultValue={application?.jobDescription} className="w-full rounded-md border bg-background px-3 py-2" placeholder="Paste the role description, keywords, and requirements..." />
      </label>
      <label className="space-y-2 text-sm font-medium">
        Notes
        <textarea name="notes" rows={5} defaultValue={application?.notes} className="w-full rounded-md border bg-background px-3 py-2" placeholder="Recruiter name, keywords, next steps..." />
      </label>
      <div className="flex items-center gap-3">
        <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          {application ? "Update Application" : "Save Application"}
        </button>
        {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
      </div>
    </form>
  );
}

function emptyToUndefined(value?: string) {
  return value?.trim() ? value.trim() : undefined;
}

function numberOrUndefined(value: number | undefined) {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

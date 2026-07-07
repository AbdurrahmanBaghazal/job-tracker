"use client";

import { useState } from "react";
import { z } from "zod";

const schema = z.object({
  companyName: z.string().min(1),
  jobTitle: z.string().min(1),
  jobUrl: z.string().url().optional().or(z.literal("")),
  location: z.string().optional(),
  status: z.string(),
  source: z.string(),
  notes: z.string().optional()
});

export function ApplicationForm() {
  const [message, setMessage] = useState("");

  async function handleSubmit(formData: FormData) {
    const payload = Object.fromEntries(formData.entries());
    const parsed = schema.safeParse(payload);

    if (!parsed.success) {
      setMessage("Please add at least a company and job title.");
      return;
    }

    const response = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data)
    });

    setMessage(response.ok ? "Application saved. Database persistence is ready to enable after Postgres is configured." : "Could not save application.");
  }

  return (
    <form action={handleSubmit} className="space-y-5 rounded-lg border bg-card p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Company
          <input name="companyName" className="w-full rounded-md border bg-background px-3 py-2" placeholder="Acme Inc." />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Job Title
          <input name="jobTitle" className="w-full rounded-md border bg-background px-3 py-2" placeholder="Full Stack Engineer" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Job URL
          <input name="jobUrl" className="w-full rounded-md border bg-background px-3 py-2" placeholder="https://..." />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Location
          <input name="location" className="w-full rounded-md border bg-background px-3 py-2" placeholder="Remote, London, Istanbul..." />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Status
          <select name="status" className="w-full rounded-md border bg-background px-3 py-2">
            {["SAVED", "APPLIED", "SCREENING", "INTERVIEWING", "OFFER", "REJECTED", "WITHDRAWN", "GHOSTED"].map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium">
          Source
          <select name="source" className="w-full rounded-md border bg-background px-3 py-2">
            {["LINKEDIN", "INDEED", "COMPANY_SITE", "REFERRAL", "RECRUITER", "OTHER"].map((source) => (
              <option key={source}>{source}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="space-y-2 text-sm font-medium">
        Notes
        <textarea name="notes" rows={5} className="w-full rounded-md border bg-background px-3 py-2" placeholder="Recruiter name, keywords, next steps..." />
      </label>
      <div className="flex items-center gap-3">
        <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Save Application
        </button>
        {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
      </div>
    </form>
  );
}

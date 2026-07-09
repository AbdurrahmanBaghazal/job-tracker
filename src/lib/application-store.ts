"use client";

import { applications as seedApplications } from "@/lib/mock-data";
import type { ApplicationStatus, JobApplication } from "@/lib/types";

const storageKey = "jobpilot.applications.v1";

export const applicationStatuses: ApplicationStatus[] = [
  "SAVED",
  "APPLIED",
  "SCREENING",
  "INTERVIEWING",
  "OFFER",
  "REJECTED",
  "WITHDRAWN",
  "GHOSTED"
];

export function loadApplications() {
  if (typeof window === "undefined") {
    return seedApplications;
  }

  const stored = window.localStorage.getItem(storageKey);

  if (!stored) {
    saveApplications(seedApplications);
    return seedApplications;
  }

  try {
    return JSON.parse(stored) as JobApplication[];
  } catch {
    saveApplications(seedApplications);
    return seedApplications;
  }
}

export function saveApplications(applications: JobApplication[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(applications));
}

export function upsertApplication(application: JobApplication) {
  const applications = loadApplications();
  const exists = applications.some((item) => item.id === application.id);
  const next = exists
    ? applications.map((item) => (item.id === application.id ? application : item))
    : [application, ...applications];

  saveApplications(next);
  window.dispatchEvent(new Event("applications:changed"));
  return application;
}

export function deleteApplication(id: string) {
  const next = loadApplications().filter((application) => application.id !== id);
  saveApplications(next);
  window.dispatchEvent(new Event("applications:changed"));
}

export function createApplicationId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `app-${Date.now()}`;
}

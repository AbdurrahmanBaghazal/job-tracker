import type { ApplicationStatus, JobApplication } from "@/lib/types";

const responseStatuses: ApplicationStatus[] = [
  "SCREENING",
  "INTERVIEWING",
  "OFFER",
  "REJECTED"
];

export function calculateAnalytics(applications: JobApplication[]) {
  const total = applications.length;
  const responded = applications.filter((app) => app.responseAt || responseStatuses.includes(app.status)).length;
  const interviews = applications.filter((app) => app.status === "INTERVIEWING" || app.status === "OFFER").length;
  const offers = applications.filter((app) => app.status === "OFFER").length;
  const responseRate = total === 0 ? 0 : Math.round((responded / total) * 100);
  const interviewRate = total === 0 ? 0 : Math.round((interviews / total) * 100);
  const offerRate = total === 0 ? 0 : Math.round((offers / total) * 100);

  const statusCounts = applications.reduce<Record<string, number>>((acc, app) => {
    acc[app.status] = (acc[app.status] ?? 0) + 1;
    return acc;
  }, {});

  const sourceCounts = applications.reduce<Record<string, number>>((acc, app) => {
    acc[app.source] = (acc[app.source] ?? 0) + 1;
    return acc;
  }, {});

  return {
    total,
    responded,
    interviews,
    offers,
    responseRate,
    interviewRate,
    offerRate,
    statusData: Object.entries(statusCounts).map(([name, value]) => ({ name, value })),
    sourceData: Object.entries(sourceCounts).map(([name, value]) => ({ name, value }))
  };
}

"use client";

import { BriefcaseBusiness, MailCheck, Target, Timer, Trophy } from "lucide-react";
import { AnalyticsCharts } from "@/components/analytics-charts";
import { StatCard } from "@/components/stat-card";
import { useApplications } from "@/components/use-applications";
import { calculateAnalytics } from "@/lib/analytics";

export function AnalyticsClient() {
  const applications = useApplications();
  const analytics = calculateAnalytics(applications);
  const averageResponseDays = calculateAverageResponseDays(applications);

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">Understand which sources, statuses, and workflows are producing interviews.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Tracked" value={analytics.total} helper="Applications in pipeline" icon={BriefcaseBusiness} />
        <StatCard title="Responses" value={analytics.responded} helper={`${analytics.responseRate}% response rate`} icon={MailCheck} />
        <StatCard title="Interviews" value={analytics.interviews} helper={`${analytics.interviewRate}% interview rate`} icon={Target} />
        <StatCard title="Offers" value={analytics.offers} helper={`${analytics.offerRate}% offer rate`} icon={Trophy} />
        <StatCard title="Avg Response" value={averageResponseDays === null ? "N/A" : `${averageResponseDays}d`} helper="Applied to first response" icon={Timer} />
      </div>
      <AnalyticsCharts statusData={analytics.statusData} sourceData={analytics.sourceData} />
    </div>
  );
}

function calculateAverageResponseDays(applications: ReturnType<typeof useApplications>) {
  const responseDurations = applications
    .filter((application) => application.appliedAt && application.responseAt)
    .map((application) => {
      const applied = new Date(application.appliedAt as string).getTime();
      const response = new Date(application.responseAt as string).getTime();
      return Math.max(0, Math.round((response - applied) / 86400000));
    });

  if (responseDurations.length === 0) {
    return null;
  }

  return Math.round(responseDurations.reduce((sum, days) => sum + days, 0) / responseDurations.length);
}

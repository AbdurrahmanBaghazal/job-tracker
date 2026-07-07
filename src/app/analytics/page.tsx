import { AnalyticsCharts } from "@/components/analytics-charts";
import { StatCard } from "@/components/stat-card";
import { applications } from "@/lib/mock-data";
import { calculateAnalytics } from "@/lib/analytics";
import { BriefcaseBusiness, MailCheck, Target, Trophy } from "lucide-react";

export default function AnalyticsPage() {
  const analytics = calculateAnalytics(applications);

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">Understand which sources, statuses, and workflows are producing interviews.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Tracked" value={analytics.total} helper="Applications in pipeline" icon={BriefcaseBusiness} />
        <StatCard title="Responses" value={analytics.responded} helper={`${analytics.responseRate}% response rate`} icon={MailCheck} />
        <StatCard title="Interviews" value={analytics.interviews} helper={`${analytics.interviewRate}% interview rate`} icon={Target} />
        <StatCard title="Offers" value={analytics.offers} helper={`${analytics.offerRate}% offer rate`} icon={Trophy} />
      </div>
      <AnalyticsCharts statusData={analytics.statusData} sourceData={analytics.sourceData} />
    </div>
  );
}

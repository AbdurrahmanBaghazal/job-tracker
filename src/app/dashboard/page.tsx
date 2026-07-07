import Link from "next/link";
import { BriefcaseBusiness, CalendarClock, MailCheck, Trophy } from "lucide-react";
import { AnalyticsCharts } from "@/components/analytics-charts";
import { ApplicationsTable } from "@/components/applications-table";
import { StatCard } from "@/components/stat-card";
import { calculateAnalytics } from "@/lib/analytics";
import { applications } from "@/lib/mock-data";

export default function DashboardPage() {
  const analytics = calculateAnalytics(applications);

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Job Search Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">Track applications, responses, resumes, and AI-generated materials.</p>
        </div>
        <Link
          href="/applications/new"
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          Add Application
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Applications" value={analytics.total} helper="Total tracked roles" icon={BriefcaseBusiness} />
        <StatCard title="Response Rate" value={`${analytics.responseRate}%`} helper={`${analytics.responded} roles responded`} icon={MailCheck} />
        <StatCard title="Interview Rate" value={`${analytics.interviewRate}%`} helper={`${analytics.interviews} active interviews`} icon={CalendarClock} />
        <StatCard title="Offer Rate" value={`${analytics.offerRate}%`} helper={`${analytics.offers} offers recorded`} icon={Trophy} />
      </div>

      <AnalyticsCharts statusData={analytics.statusData} sourceData={analytics.sourceData} />

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Applications</h2>
          <Link href="/applications" className="text-sm font-medium text-primary">
            View all
          </Link>
        </div>
        <ApplicationsTable applications={applications.slice(0, 4)} />
      </section>
    </div>
  );
}

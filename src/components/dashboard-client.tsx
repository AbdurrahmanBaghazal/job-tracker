"use client";

import Link from "next/link";
import { BriefcaseBusiness, CalendarClock, MailCheck, Target, Trophy } from "lucide-react";
import { AnalyticsCharts } from "@/components/analytics-charts";
import { ApplicationsTable } from "@/components/applications-table";
import { StatCard } from "@/components/stat-card";
import { useApplications } from "@/components/use-applications";
import { calculateAnalytics } from "@/lib/analytics";

export function DashboardClient() {
  const applications = useApplications();
  const analytics = calculateAnalytics(applications);
  const followUpsDue = applications.filter((application) => application.followUpAt && application.status !== "OFFER" && application.status !== "REJECTED").length;
  const upcomingInterviews = applications.filter((application) => application.interviewAt && application.status === "INTERVIEWING").length;
  const recentApplications = [...applications].sort((a, b) => (b.appliedAt ?? "").localeCompare(a.appliedAt ?? "")).slice(0, 5);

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

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Applications" value={analytics.total} helper="Total tracked roles" icon={BriefcaseBusiness} />
        <StatCard title="Response Rate" value={`${analytics.responseRate}%`} helper={`${analytics.responded} roles responded`} icon={MailCheck} />
        <StatCard title="Interview Rate" value={`${analytics.interviewRate}%`} helper={`${analytics.interviews} active interviews`} icon={CalendarClock} />
        <StatCard title="Offer Rate" value={`${analytics.offerRate}%`} helper={`${analytics.offers} offers recorded`} icon={Trophy} />
        <StatCard title="Follow-ups" value={followUpsDue} helper={`${upcomingInterviews} interviews scheduled`} icon={Target} />
      </div>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <AnalyticsCharts statusData={analytics.statusData} sourceData={analytics.sourceData} />
        <div className="space-y-4 rounded-lg border bg-card p-5">
          <h2 className="text-base font-semibold">Next Actions</h2>
          <ActionItem title="Follow up with active applications" value={followUpsDue} href="/applications" />
          <ActionItem title="Prepare for upcoming interviews" value={upcomingInterviews} href="/applications" />
          <ActionItem title="Generate tailored cover letters" value={applications.filter((application) => !application.notes?.toLowerCase().includes("cover letter")).length} href="/cover-letters/generate" />
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Applications</h2>
          <Link href="/applications" className="text-sm font-medium text-primary">
            View all
          </Link>
        </div>
        <ApplicationsTable applications={recentApplications} />
      </section>
    </div>
  );
}

function ActionItem({ title, value, href }: { title: string; value: number; href: string }) {
  return (
    <Link href={href} className="flex items-center justify-between rounded-md border bg-background p-4 hover:border-primary">
      <span className="text-sm font-medium">{title}</span>
      <span className="rounded-full bg-muted px-2.5 py-1 text-sm font-semibold">{value}</span>
    </Link>
  );
}

import Link from "next/link";
import { ApplicationsWorkspace } from "@/components/applications-workspace";

export default function ApplicationsPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Applications</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage every job opportunity from saved post to offer decision.</p>
        </div>
        <Link
          href="/applications/new"
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          New Application
        </Link>
      </div>

      <ApplicationsWorkspace />
    </div>
  );
}

"use client";

import Link from "next/link";
import { LayoutGrid, ListFilter, Search } from "lucide-react";
import { ApplicationsTable } from "@/components/applications-table";
import { StatusBadge } from "@/components/status-badge";
import { useApplications } from "@/components/use-applications";
import { applicationStatuses } from "@/lib/application-store";
import type { ApplicationStatus, JobApplication } from "@/lib/types";
import { titleCase } from "@/lib/utils";
import { useMemo, useState } from "react";

type ViewMode = "table" | "board";

export function ApplicationsWorkspace() {
  const applications = useApplications();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ApplicationStatus | "ALL">("ALL");
  const [view, setView] = useState<ViewMode>("table");

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const haystack = [
        application.companyName,
        application.jobTitle,
        application.location,
        application.source,
        application.notes,
        application.jobDescription
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchesQuery = haystack.includes(query.toLowerCase());
      const matchesStatus = status === "ALL" || application.status === status;

      return matchesQuery && matchesStatus;
    });
  }, [applications, query, status]);

  return (
    <div className="space-y-5">
      <section className="grid gap-3 rounded-lg border bg-card p-4 lg:grid-cols-[1fr_auto_auto]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm"
            placeholder="Search company, role, notes, or job description"
          />
        </label>
        <label className="relative block">
          <ListFilter className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as ApplicationStatus | "ALL")}
            className="w-full rounded-md border bg-background py-2 pl-9 pr-8 text-sm lg:w-52"
          >
            <option value="ALL">All statuses</option>
            {applicationStatuses.map((item) => (
              <option key={item} value={item}>
                {titleCase(item)}
              </option>
            ))}
          </select>
        </label>
        <div className="inline-flex rounded-md border bg-background p-1">
          {(["table", "board"] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setView(mode)}
              className={`inline-flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium ${view === mode ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              {mode === "board" ? <LayoutGrid className="size-4" /> : null}
              {titleCase(mode)}
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {["ALL", "APPLIED", "INTERVIEWING", "OFFER"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setStatus(item as ApplicationStatus | "ALL")}
            className={`rounded-md border bg-card px-4 py-3 text-left text-sm font-medium hover:bg-muted ${status === item ? "border-primary" : ""}`}
          >
            <span className="block text-muted-foreground">{item === "ALL" ? "All applications" : titleCase(item)}</span>
            <span className="mt-1 block text-2xl font-semibold">
              {item === "ALL" ? applications.length : applications.filter((application) => application.status === item).length}
            </span>
          </button>
        ))}
      </div>

      {view === "table" ? <ApplicationsTable applications={filteredApplications} /> : <ApplicationsBoard applications={filteredApplications} />}
    </div>
  );
}

function ApplicationsBoard({ applications }: { applications: JobApplication[] }) {
  return (
    <div className="grid gap-4 overflow-x-auto pb-2 xl:grid-cols-4">
      {applicationStatuses.map((status) => {
        const columnApplications = applications.filter((application) => application.status === status);

        return (
          <section key={status} className="min-h-48 rounded-lg border bg-card p-3">
            <div className="mb-3 flex items-center justify-between">
              <StatusBadge status={status} />
              <span className="text-sm font-semibold text-muted-foreground">{columnApplications.length}</span>
            </div>
            <div className="space-y-3">
              {columnApplications.map((application) => (
                <Link key={application.id} href={`/applications/${application.id}`} className="block rounded-md border bg-background p-3 hover:border-primary">
                  <p className="font-medium">{application.companyName}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{application.jobTitle}</p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {application.appliedAt ? `Applied ${application.appliedAt}` : "Not applied yet"}
                  </p>
                </Link>
              ))}
              {columnApplications.length === 0 ? <p className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">No roles here.</p> : null}
            </div>
          </section>
        );
      })}
    </div>
  );
}

import Link from "next/link";
import { ExternalLink, Pencil } from "lucide-react";
import type { JobApplication } from "@/lib/types";
import { titleCase } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";

export function ApplicationsTable({ applications }: { applications: JobApplication[] }) {
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <thead className="bg-muted text-xs uppercase text-muted-foreground">
          <tr>
            <th className="px-4 py-3">Company</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Source</th>
            <th className="px-4 py-3">Applied</th>
            <th className="px-4 py-3">Follow-up</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {applications.map((app) => (
            <tr key={app.id} className="hover:bg-muted/50">
              <td className="px-4 py-4 font-medium">
                <Link href={`/applications/${app.id}`} className="hover:text-primary">
                  {app.companyName}
                </Link>
              </td>
              <td className="px-4 py-4">
                <div className="flex items-center gap-2">
                  {app.jobTitle}
                  {app.jobUrl ? (
                    <a href={app.jobUrl} aria-label="Open job post" target="_blank" rel="noreferrer">
                      <ExternalLink className="size-3.5 text-muted-foreground" />
                    </a>
                  ) : null}
                </div>
              </td>
              <td className="px-4 py-4">
                <StatusBadge status={app.status} />
              </td>
              <td className="px-4 py-4 text-muted-foreground">{titleCase(app.source)}</td>
              <td className="px-4 py-4 text-muted-foreground">{app.appliedAt ?? "Not yet"}</td>
              <td className="px-4 py-4 text-muted-foreground">{app.followUpAt ?? "None"}</td>
              <td className="px-4 py-4">
                <Link href={`/applications/${app.id}/edit`} className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  <Pencil className="size-3.5" />
                  Edit
                </Link>
              </td>
            </tr>
          ))}
          {applications.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center text-muted-foreground">
                No applications match these filters.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}

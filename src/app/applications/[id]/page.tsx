import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/status-badge";
import { applications } from "@/lib/mock-data";
import { titleCase } from "@/lib/utils";

export default async function ApplicationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const application = applications.find((app) => app.id === id);

  if (!application) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="rounded-lg border bg-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{application.jobTitle}</h1>
            <p className="mt-1 text-muted-foreground">{application.companyName}</p>
          </div>
          <StatusBadge status={application.status} />
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Location</dt>
            <dd className="mt-1">{application.location ?? "Not specified"}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Work Mode</dt>
            <dd className="mt-1">{titleCase(application.workMode)}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Source</dt>
            <dd className="mt-1">{titleCase(application.source)}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Applied</dt>
            <dd className="mt-1">{application.appliedAt ?? "Not yet"}</dd>
          </div>
        </dl>
      </div>

      <section className="rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold">Notes</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{application.notes ?? "No notes yet."}</p>
      </section>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ExternalLink, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { useApplications } from "@/components/use-applications";
import { deleteApplication } from "@/lib/application-store";
import { titleCase } from "@/lib/utils";

export function ApplicationDetail({ id }: { id: string }) {
  const router = useRouter();
  const applications = useApplications();
  const application = applications.find((item) => item.id === id);

  if (!application) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 p-4 sm:p-6 lg:p-8">
        <Link href="/applications" className="inline-flex items-center gap-2 text-sm font-medium text-primary">
          <ArrowLeft className="size-4" />
          Back to applications
        </Link>
        <section className="rounded-lg border bg-card p-8 text-center">
          <h1 className="text-xl font-semibold">Application not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">It may have been deleted or your local browser data was reset.</p>
        </section>
      </div>
    );
  }

  function handleDelete() {
    deleteApplication(id);
    router.push("/applications");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6 lg:p-8">
      <Link href="/applications" className="inline-flex items-center gap-2 text-sm font-medium text-primary">
        <ArrowLeft className="size-4" />
        Back to applications
      </Link>

      <div className="rounded-lg border bg-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{application.jobTitle}</h1>
            <p className="mt-1 text-muted-foreground">{application.companyName}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={application.status} />
            <Link href={`/applications/${application.id}/edit`} className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium">
              <Pencil className="size-4" />
              Edit
            </Link>
            <button onClick={handleDelete} className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium text-destructive">
              <Trash2 className="size-4" />
              Delete
            </button>
          </div>
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Info label="Location" value={application.location ?? "Not specified"} />
          <Info label="Work Mode" value={titleCase(application.workMode)} />
          <Info label="Source" value={titleCase(application.source)} />
          <Info label="Applied" value={application.appliedAt ?? "Not yet"} />
          <Info label="Response" value={application.responseAt ?? "None"} />
          <Info label="Interview" value={application.interviewAt ?? "None"} />
          <Info label="Follow-up" value={application.followUpAt ?? "None"} />
          <Info
            label="Salary"
            value={application.salaryMin || application.salaryMax ? `${application.currency ?? "USD"} ${application.salaryMin ?? "?"} - ${application.salaryMax ?? "?"}` : "Not specified"}
          />
        </dl>
        {application.jobUrl ? (
          <a href={application.jobUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">
            Open job post
            <ExternalLink className="size-4" />
          </a>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <section className="rounded-lg border bg-card p-6">
          <h2 className="text-lg font-semibold">Notes</h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">{application.notes ?? "No notes yet."}</p>
        </section>
        <section className="rounded-lg border bg-card p-6">
          <h2 className="text-lg font-semibold">Contact</h2>
          <dl className="mt-3 space-y-3 text-sm">
            <Info label="Name" value={application.contactName ?? "None"} />
            <Info label="Email" value={application.contactEmail ?? "None"} />
          </dl>
        </section>
      </div>

      <section className="rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold">Job Description</h2>
        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">{application.jobDescription ?? "No job description saved yet."}</p>
      </section>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-1">{value}</dd>
    </div>
  );
}

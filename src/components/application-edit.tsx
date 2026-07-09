"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ApplicationForm } from "@/components/application-form";
import { useApplications } from "@/components/use-applications";

export function ApplicationEdit({ id }: { id: string }) {
  const application = useApplications().find((item) => item.id === id);

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6 lg:p-8">
      <Link href={`/applications/${id}`} className="inline-flex items-center gap-2 text-sm font-medium text-primary">
        <ArrowLeft className="size-4" />
        Back to application
      </Link>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Edit Application</h1>
        <p className="mt-1 text-sm text-muted-foreground">Update the details that power your dashboard and analytics.</p>
      </div>
      {application ? (
        <ApplicationForm application={application} />
      ) : (
        <section className="rounded-lg border bg-card p-8 text-center">
          <h2 className="text-lg font-semibold">Application not found</h2>
          <p className="mt-2 text-sm text-muted-foreground">Return to the applications list and choose another role.</p>
        </section>
      )}
    </div>
  );
}

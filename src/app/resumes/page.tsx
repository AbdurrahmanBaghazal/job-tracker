import { FileText, Upload } from "lucide-react";
import { resumes } from "@/lib/mock-data";

export default function ResumesPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Resumes</h1>
          <p className="mt-1 text-sm text-muted-foreground">Upload resume versions and use them to generate tailored cover letters.</p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          <Upload className="size-4" />
          Upload Resume
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {resumes.map((resume) => (
          <section key={resume.id} className="rounded-lg border bg-card p-5">
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-md bg-muted p-2 text-primary">
                <FileText className="size-5" />
              </span>
              {resume.isDefault ? <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">Default</span> : null}
            </div>
            <h2 className="mt-4 font-semibold">{resume.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {resume.fileType} uploaded {resume.createdAt}
            </p>
            <div className="mt-5 flex gap-2">
              <button className="rounded-md border px-3 py-2 text-sm font-medium">Preview</button>
              <button className="rounded-md border px-3 py-2 text-sm font-medium">Set Default</button>
            </div>
          </section>
        ))}
      </div>

      <section className="rounded-lg border border-dashed bg-card p-8 text-center">
        <h2 className="text-lg font-semibold">Upload pipeline</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
          The schema supports private object storage, file keys, extracted text, defaults, and resume-to-application tracking. Connect S3/R2/Supabase Storage to turn this placeholder into live uploads.
        </p>
      </section>
    </div>
  );
}

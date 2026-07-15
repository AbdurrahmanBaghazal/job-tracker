import Link from "next/link";
import { PenLine } from "lucide-react";
import { CoverLettersLibrary } from "@/components/cover-letters-library";

export default function CoverLettersPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Cover Letters</h1>
          <p className="mt-1 text-sm text-muted-foreground">Generate role-specific letters from your resume and job description.</p>
        </div>
        <Link
          href="/cover-letters/generate"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          <PenLine className="size-4" />
          Generate
        </Link>
      </div>

      <CoverLettersLibrary />
    </div>
  );
}

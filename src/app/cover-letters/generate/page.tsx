import { CoverLetterGenerator } from "@/components/cover-letter-generator";

export default function GenerateCoverLetterPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Generate Cover Letter</h1>
        <p className="mt-1 text-sm text-muted-foreground">Use truthful resume facts and a job description to draft tailored application material.</p>
      </div>
      <CoverLetterGenerator />
    </div>
  );
}

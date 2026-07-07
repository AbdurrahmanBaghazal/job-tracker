import { ApplicationForm } from "@/components/application-form";

export default function NewApplicationPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Add Application</h1>
        <p className="mt-1 text-sm text-muted-foreground">Capture the role, source, dates, and notes so analytics stay useful.</p>
      </div>
      <ApplicationForm />
    </div>
  );
}

import type { ApplicationStatus } from "@/lib/types";
import { cn, titleCase } from "@/lib/utils";

const styles: Record<ApplicationStatus, string> = {
  SAVED: "bg-slate-100 text-slate-700",
  APPLIED: "bg-blue-100 text-blue-700",
  SCREENING: "bg-cyan-100 text-cyan-700",
  INTERVIEWING: "bg-amber-100 text-amber-800",
  OFFER: "bg-emerald-100 text-emerald-700",
  REJECTED: "bg-red-100 text-red-700",
  WITHDRAWN: "bg-zinc-100 text-zinc-700",
  GHOSTED: "bg-neutral-200 text-neutral-700"
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", styles[status])}>
      {titleCase(status)}
    </span>
  );
}

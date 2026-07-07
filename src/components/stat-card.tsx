import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string | number;
  helper: string;
  icon: LucideIcon;
};

export function StatCard({ title, value, helper, icon: Icon }: StatCardProps) {
  return (
    <section className="rounded-lg border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
        </div>
        <span className="rounded-md bg-muted p-2 text-primary">
          <Icon className="size-5" />
        </span>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{helper}</p>
    </section>
  );
}

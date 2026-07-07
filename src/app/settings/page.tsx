export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Configure profile, AI limits, default resume, and integrations.</p>
      </div>
      <section className="space-y-4 rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold">Product Configuration</h2>
        <div className="grid gap-4">
          <label className="space-y-2 text-sm font-medium">
            Default cover letter tone
            <select className="w-full rounded-md border bg-background px-3 py-2">
              <option>Professional</option>
              <option>Warm</option>
              <option>Confident</option>
              <option>Concise</option>
            </select>
          </label>
          <label className="flex items-center gap-3 text-sm font-medium">
            <input type="checkbox" className="size-4" defaultChecked />
            Suggest follow-up reminders seven days after applying
          </label>
          <label className="flex items-center gap-3 text-sm font-medium">
            <input type="checkbox" className="size-4" defaultChecked />
            Track OpenAI token usage per generated letter
          </label>
        </div>
      </section>
    </div>
  );
}

"use client";

import { useState } from "react";

export function CoverLetterGenerator() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setResult("");

    const response = await fetch("/api/cover-letters/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    });

    const data = await response.json();
    setResult(data.coverLetter ?? data.message ?? "No response returned.");
    setLoading(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <form action={handleSubmit} className="space-y-4 rounded-lg border bg-card p-6">
        <label className="space-y-2 text-sm font-medium">
          Company
          <input name="companyName" className="w-full rounded-md border bg-background px-3 py-2" placeholder="Company name" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Job Title
          <input name="jobTitle" className="w-full rounded-md border bg-background px-3 py-2" placeholder="Role title" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Resume Summary
          <textarea name="resumeText" rows={7} className="w-full rounded-md border bg-background px-3 py-2" placeholder="Paste relevant resume text..." />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Job Description
          <textarea name="jobDescription" rows={7} className="w-full rounded-md border bg-background px-3 py-2" placeholder="Paste the job description..." />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Tone
          <select name="tone" className="w-full rounded-md border bg-background px-3 py-2">
            <option value="professional">Professional</option>
            <option value="warm">Warm</option>
            <option value="confident">Confident</option>
            <option value="concise">Concise</option>
          </select>
        </label>
        <button disabled={loading} className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60">
          {loading ? "Generating..." : "Generate Letter"}
        </button>
      </form>

      <section className="rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold">Draft</h2>
        <div className="mt-4 whitespace-pre-wrap rounded-md bg-muted p-4 text-sm leading-6 text-muted-foreground">
          {result || "Your AI-generated cover letter will appear here. Add OPENAI_API_KEY to enable live generation."}
        </div>
      </section>
    </div>
  );
}

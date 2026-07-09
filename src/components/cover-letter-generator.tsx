"use client";

import { useState } from "react";

type GeneratorResult = {
  coverLetter?: string;
  emailVersion?: string;
  strengths?: string[];
  missingKeywords?: string[];
  suggestedResumeTweaks?: string[];
  message?: string;
};

export function CoverLetterGenerator() {
  const [result, setResult] = useState<GeneratorResult>({});
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setResult({});

    const response = await fetch("/api/cover-letters/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    });

    const data = await response.json();
    setResult(data);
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
          {result.coverLetter || "Your AI-generated cover letter will appear here. Add OPENAI_API_KEY to enable live generation."}
        </div>
        {result.emailVersion ? (
          <div className="mt-4">
            <h3 className="text-sm font-semibold">Short Email Version</h3>
            <p className="mt-2 whitespace-pre-wrap rounded-md border bg-background p-3 text-sm leading-6 text-muted-foreground">{result.emailVersion}</p>
          </div>
        ) : null}
        <InsightList title="Strengths to Emphasize" items={result.strengths} />
        <InsightList title="Missing Keywords" items={result.missingKeywords} />
        <InsightList title="Suggested Resume Tweaks" items={result.suggestedResumeTweaks} />
        {result.message ? <p className="mt-4 text-xs text-muted-foreground">{result.message}</p> : null}
      </section>
    </div>
  );
}

function InsightList({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) {
    return null;
  }

  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="rounded-md border bg-background px-3 py-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

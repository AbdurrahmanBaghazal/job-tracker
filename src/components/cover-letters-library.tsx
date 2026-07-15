"use client";

import Link from "next/link";
import { Copy, PenLine, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useCoverLetters } from "@/components/use-cover-letters";
import { deleteCoverLetter } from "@/lib/cover-letter-store";
import type { SavedCoverLetter } from "@/lib/types";
import { titleCase } from "@/lib/utils";

export function CoverLettersLibrary() {
  const coverLetters = useCoverLetters();
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");

  const filteredLetters = useMemo(() => {
    return coverLetters.filter((letter) => {
      const haystack = [
        letter.companyName,
        letter.jobTitle,
        letter.tone,
        letter.coverLetter,
        letter.emailVersion,
        ...letter.strengths,
        ...letter.missingKeywords
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query.toLowerCase());
    });
  }, [coverLetters, query]);

  async function handleCopy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(`${label} copied.`);
    } catch {
      setMessage("Clipboard access is unavailable in this browser.");
    }
  }

  function handleDelete(id: string) {
    deleteCoverLetter(id);
    setMessage("Draft deleted.");
  }

  if (coverLetters.length === 0) {
    return (
      <section className="rounded-lg border bg-card p-8 text-center">
        <h2 className="text-lg font-semibold">No saved letters yet</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
          Generate a tailored draft, then save it here so you can reuse, copy, and compare versions.
        </p>
        <Link
          href="/cover-letters/generate"
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          <PenLine className="size-4" />
          Generate First Draft
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      <section className="rounded-lg border bg-card p-4">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm"
            placeholder="Search company, role, tone, strengths, or letter content"
          />
        </label>
        {message ? <p className="mt-3 text-sm text-muted-foreground">{message}</p> : null}
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        {filteredLetters.map((letter) => (
          <CoverLetterCard key={letter.id} letter={letter} onCopy={handleCopy} onDelete={handleDelete} />
        ))}
      </div>

      {filteredLetters.length === 0 ? (
        <section className="rounded-lg border border-dashed bg-card p-8 text-center">
          <h2 className="text-lg font-semibold">No matching drafts</h2>
          <p className="mt-2 text-sm text-muted-foreground">Try a different company, role, tone, or keyword.</p>
        </section>
      ) : null}
    </div>
  );
}

function CoverLetterCard({
  letter,
  onCopy,
  onDelete
}: {
  letter: SavedCoverLetter;
  onCopy: (text: string, label: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <article className="rounded-lg border bg-card p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">{letter.jobTitle}</h2>
          <p className="text-sm text-muted-foreground">{letter.companyName}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {titleCase(letter.tone)} tone - Saved {new Date(letter.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => onCopy(letter.coverLetter, "Cover letter")} className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium">
            <Copy className="size-4" />
            Letter
          </button>
          {letter.emailVersion ? (
            <button onClick={() => onCopy(letter.emailVersion as string, "Email version")} className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium">
              <Copy className="size-4" />
              Email
            </button>
          ) : null}
          <button onClick={() => onDelete(letter.id)} className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium text-destructive">
            <Trash2 className="size-4" />
            Delete
          </button>
        </div>
      </div>

      <p className="mt-4 line-clamp-6 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">{letter.coverLetter}</p>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <MiniList title="Strengths" items={letter.strengths} />
        <MiniList title="Keywords" items={letter.missingKeywords} />
        <MiniList title="Tweaks" items={letter.suggestedResumeTweaks} />
      </div>
    </article>
  );
}

function MiniList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-md bg-muted p-3">
      <h3 className="text-xs font-semibold uppercase text-muted-foreground">{title}</h3>
      <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
        {(items.length ? items : ["None yet"]).slice(0, 3).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

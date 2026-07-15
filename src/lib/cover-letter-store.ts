"use client";

import type { SavedCoverLetter } from "@/lib/types";

const storageKey = "jobpilot.coverLetters.v1";

export function loadCoverLetters() {
  if (typeof window === "undefined") {
    return [];
  }

  const stored = window.localStorage.getItem(storageKey);

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored) as SavedCoverLetter[];
  } catch {
    saveCoverLetters([]);
    return [];
  }
}

export function saveCoverLetters(coverLetters: SavedCoverLetter[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(coverLetters));
}

export function saveCoverLetter(coverLetter: SavedCoverLetter) {
  const next = [coverLetter, ...loadCoverLetters().filter((item) => item.id !== coverLetter.id)];
  saveCoverLetters(next);
  window.dispatchEvent(new Event("coverLetters:changed"));
  return coverLetter;
}

export function deleteCoverLetter(id: string) {
  const next = loadCoverLetters().filter((coverLetter) => coverLetter.id !== id);
  saveCoverLetters(next);
  window.dispatchEvent(new Event("coverLetters:changed"));
}

export function createCoverLetterId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `letter-${Date.now()}`;
}

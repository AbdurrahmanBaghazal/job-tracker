"use client";

import { useEffect, useState } from "react";
import { loadCoverLetters } from "@/lib/cover-letter-store";
import type { SavedCoverLetter } from "@/lib/types";

export function useCoverLetters() {
  const [coverLetters, setCoverLetters] = useState<SavedCoverLetter[]>([]);

  useEffect(() => {
    function syncCoverLetters() {
      setCoverLetters(loadCoverLetters());
    }

    syncCoverLetters();
    window.addEventListener("storage", syncCoverLetters);
    window.addEventListener("coverLetters:changed", syncCoverLetters);

    return () => {
      window.removeEventListener("storage", syncCoverLetters);
      window.removeEventListener("coverLetters:changed", syncCoverLetters);
    };
  }, []);

  return coverLetters;
}

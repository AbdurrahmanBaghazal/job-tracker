"use client";

import { useEffect, useState } from "react";
import { loadApplications } from "@/lib/application-store";
import type { JobApplication } from "@/lib/types";

export function useApplications() {
  const [applications, setApplications] = useState<JobApplication[]>([]);

  useEffect(() => {
    function syncApplications() {
      setApplications(loadApplications());
    }

    syncApplications();
    window.addEventListener("storage", syncApplications);
    window.addEventListener("applications:changed", syncApplications);

    return () => {
      window.removeEventListener("storage", syncApplications);
      window.removeEventListener("applications:changed", syncApplications);
    };
  }, []);

  return applications;
}

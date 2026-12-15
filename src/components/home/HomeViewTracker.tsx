"use client";

import { useEffect } from "react";
import { trackPageView } from "@/utils/analytics";

export function HomeViewTracker() {
  useEffect(() => {
    trackPageView("home_landing_page");
  }, []);

  return null;
}

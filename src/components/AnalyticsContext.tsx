"use client";

import { useEffect } from "react";
import { setBrand, track } from "@/lib/analytics";

/** Marks the page as a brand page: all events carry `brand`, and one brand_page_view fires. */
export function AnalyticsContext({ brand }: { brand: string }) {
  useEffect(() => {
    setBrand(brand);
    track("brand_page_view");
    return () => setBrand(undefined);
  }, [brand]);
  return null;
}

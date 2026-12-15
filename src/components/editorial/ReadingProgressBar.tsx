"use client";

import React, { useEffect, useState } from "react";

export const ReadingProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const body = document.querySelector<HTMLElement>('[data-article-body="true"]');
      if (!body) return;
      const rect = body.getBoundingClientRect();
      const scrollTop = window.scrollY;
      const bodyTop = rect.top + scrollTop;
      const bodyHeight = body.offsetHeight;
      const viewportHeight = window.innerHeight;
      const maxScrollable = Math.max(1, bodyHeight - viewportHeight * 0.45);
      const passed = scrollTop - bodyTop + viewportHeight * 0.2;
      const pct = Math.max(0, Math.min(100, (passed / maxScrollable) * 100));
      setProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-40 pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-[#059669] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

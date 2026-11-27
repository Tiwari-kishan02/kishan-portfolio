"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export default function ScrollProgress() {
  const [scaleX, setScaleX] = useState(0);

  useEffect(() => {
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const scrollable = scrollHeight - clientHeight;
      setScaleX(scrollable > 0 ? scrollTop / scrollable : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      className="scroll-progress-bar"
      style={{ width: "100%", transform: `scaleX(${scaleX})` }}
      aria-hidden="true"
    />
  );
}

"use client";

import { useEffect } from "react";

export default function CursorGlow() {
  useEffect(() => {
    const handler = (event) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return <div className="cursor-glow" aria-hidden="true" />;
}

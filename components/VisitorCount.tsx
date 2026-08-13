"use client";

import { useEffect, useRef, useState } from "react";

function getSessionId() {
  if (typeof window === "undefined") return "";
  let id = sessionStorage.getItem("_vid");
  if (!id) {
    id = Math.random().toString(36).slice(2);
    sessionStorage.setItem("_vid", id);
  }
  return id;
}

export default function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const sessionId = useRef("");

  useEffect(() => {
    sessionId.current = getSessionId();

    async function ping() {
      try {
        const res = await fetch("/api/visitors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId: sessionId.current }),
        });
        const data = await res.json();
        setCount(data.count);
      } catch {
        // silently fail — don't break the page
      }
    }

    ping();
    const interval = setInterval(ping, 20_000);
    return () => clearInterval(interval);
  }, []);

  if (count === null) return null;

  return (
    <div
      className="relative flex items-center gap-2 cursor-pointer select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Green presence dot */}
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>

      {/* Hover label */}
      <span
        className={`text-[12px] text-ink-muted transition-all duration-300 ${
          hovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1 pointer-events-none"
        }`}
      >
        {count} {count === 1 ? "visitor" : "visitors"}
      </span>
    </div>
  );
}

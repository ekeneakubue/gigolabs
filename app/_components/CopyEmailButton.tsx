"use client";

import { useMemo, useState } from "react";

export function CopyEmailButton({
  email,
  className,
  style,
}: {
  email: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const label = useMemo(() => {
    if (status === "copied") return "Copied";
    if (status === "failed") return "Copy failed";
    return "Copy email";
  }, [status]);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 1200);
    } catch {
      setStatus("failed");
      window.setTimeout(() => setStatus("idle"), 1600);
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className={className}
      style={style}
      aria-label={label}
    >
      <span className="font-mono text-sm">{email}</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
        <path
          d="M9 9h10v10H9V9Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}


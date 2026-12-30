"use client";
import { useEffect, useState } from "react";

// Copies `text`, and its icon turns into a check for a moment. For an email address, since a mailto link does
// nothing for someone without a mail app.
export function Copy({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(0);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(0), 2000);
    return () => clearTimeout(id);
  }, [copied]);
  return (
    <button
      type="button"
      className="copy"
      aria-label={label}
      title={label}
      data-copied={copied > 0 || undefined}
      onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied((n) => n + 1), () => {})}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M5.5 5.5h8v8h-8zM10.5 5.5v-3h-8v8h3" />
      </svg>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8.5 6.5 12 13 4.5" />
      </svg>
      <span className="srOnly" role="status">
        {copied > 0 && done}
      </span>
    </button>
  );
}

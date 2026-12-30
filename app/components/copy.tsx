"use client";
import { useEffect, useState } from "react";

// Copies `text`, and its icon turns into a check for a moment, or a cross if the browser won't allow it. For an email address, since a mailto link does
// nothing for someone without a mail app.
export function Copy({ text, label, done, failed }: { text: string; label: string; done: string; failed: string }) {
  // a new object each time, so pressing it again starts the moment over
  const [result, setResult] = useState<{ ok: boolean } | null>(null);
  useEffect(() => {
    if (!result) return;
    const id = setTimeout(() => setResult(null), 2000);
    return () => clearTimeout(id);
  }, [result]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setResult({ ok: true });
    } catch {
      setResult({ ok: false });
    }
  };
  return (
    <button
      type="button"
      className="copy"
      aria-label={label}
      title={label}
      data-copied={result ? result.ok : undefined}
      onClick={copy}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M5.5 5.5h8v8h-8zM10.5 5.5v-3h-8v8h3" />
      </svg>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d={result && !result.ok ? "M4 4l8 8M12 4l-8 8" : "M3 8.5 6.5 12 13 4.5"} />
      </svg>
      <span className="srOnly" role="status">
        {result && (result.ok ? done : failed)}
      </span>
    </button>
  );
}

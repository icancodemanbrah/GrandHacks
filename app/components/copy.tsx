"use client";
import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon, XIcon } from "./icons";

export function Copy({
  text,
  label,
  done,
  failed,
  className = "",
}: {
  text: string;
  label: string;
  done: string;
  failed: string;
  className?: string;
}) {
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
      aria-label={label}
      title={result ? (result.ok ? done : failed) : label}
      onClick={copy}
      className={`pressable inline-grid size-8 shrink-0 place-items-center rounded-full border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`.trim()}
    >
      {result ? (
        result.ok ? (
          <CheckIcon className="size-3.5 text-highlight" />
        ) : (
          <XIcon className="size-3.5 text-[var(--danger)]" />
        )
      ) : (
        <CopyIcon className="size-3.5" />
      )}
      <span className="sr-only" role="status">
        {result && (result.ok ? done : failed)}
      </span>
    </button>
  );
}

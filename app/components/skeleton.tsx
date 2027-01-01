// Subtle placeholder bars standing in for details the organizers haven't settled yet.
export function Skeleton({ lines = 2, className = "" }: { lines?: number; className?: string }) {
  return (
    <span className={`mt-2 flex flex-col gap-1.5 ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <span
          key={i}
          className="block h-2.5 rounded-full bg-border/80"
          style={{ width: i === lines - 1 && lines > 1 ? "64%" : "100%" }}
        />
      ))}
    </span>
  );
}

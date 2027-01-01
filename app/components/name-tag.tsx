"use client";
import { cleanName, tag, type Story, type Tell } from "../content";
import { Mark } from "./mark";

let ruler: CanvasRenderingContext2D | null | undefined;

function fit(name: string) {
  if (!name) return 1;
  ruler ??= document.createElement("canvas").getContext("2d");
  if (!ruler) return 1;
  ruler.font = "500 36px Geist, -apple-system, BlinkMacSystemFont, sans-serif";
  return Math.min(1, 210 / Math.max(1, ruler.measureText(name).width));
}

export function NameTag({ id, story, tell }: { id: string; story: Story; tell: Tell }) {
  const scale = fit(story.name);
  return (
    <div className="w-[17.5rem] overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      {/* Lanyard slot + Overnight Horizon brand header */}
      <div className="relative flex items-center justify-between px-4 pt-5 pb-3.5" aria-hidden="true">
        <span className="absolute top-2.5 left-1/2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-border" />
        <div className="flex items-center gap-2">
          <Mark className="size-6 rounded-[0.35rem]" />
          <span className="text-xs font-medium tracking-tight text-foreground">GrandHacks</span>
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">SF ’27</span>
      </div>

      {/* Luminous Overnight Horizon rim divider */}
      <div className="horizon-rim" aria-hidden="true" />

      {/* Interactive attendee name field */}
      <div className="px-5 pt-6 pb-5">
        <label className="sr-only" htmlFor={id}>
          {tag.label}
        </label>
        <input
          id={id}
          value={story.name}
          onChange={(e) => tell({ name: cleanName(e.target.value) })}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          style={{ fontSize: `${Math.max(1.25, 2 * scale).toFixed(3)}rem` }}
          placeholder={tag.placeholder}
          maxLength={14}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="words"
          spellCheck={false}
          enterKeyHint="done"
          data-1p-ignore
          data-lpignore="true"
          className="w-full border-b border-transparent bg-transparent pb-1 font-medium tracking-tight text-foreground placeholder:text-muted-foreground/45 focus:border-highlight focus:outline-none"
        />
        <p className="mt-2 text-sm font-medium text-foreground/85">{tag.role}</p>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
          <span>{tag.when}</span>
          <span>{tag.where}</span>
        </div>
      </div>

      <p className="border-t border-border bg-muted px-5 py-2.5 text-[11px] text-muted-foreground">
        {tag.notTicket}
      </p>
    </div>
  );
}

import type { Metadata } from "next";
import { Mark } from "./components/mark";

export const metadata: Metadata = { title: "Page not found | GrandHacks" };

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-background px-6 py-16 text-foreground">
      <div className="flex max-w-md flex-col items-center text-center">
        <Mark className="size-12 rounded-xl" />
        <p className="mt-6 font-mono text-sm text-muted-foreground">404</p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          This page doesn’t exist.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          The link may be old, or the address may have a typo.
        </p>
        <a
          href="/"
          className="pressable mt-7 inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Back to GrandHacks
        </a>
      </div>
    </main>
  );
}

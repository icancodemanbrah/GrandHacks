import type { Metadata } from "next";
import Event from "../event";
import type { Look } from "../sections/team";

export const metadata: Metadata = {
  title: "About us | GrandHacks",
  description:
    "The people organizing GrandHacks, a free overnight hackathon for middle and high school students in San Francisco, and how to reach them.",
  alternates: { canonical: "/about/" },
};

// PREVIEW ONLY: /about/?option=1, 2 or 3 picks a design. Once one is chosen, this and the switcher go.
const looks: [Look, string][] = [["spans", "Two spans"], ["walk", "Walk"], ["fog", "Fog"]];

export default async function AboutPage({ searchParams }: { searchParams: Promise<{ option?: string }> }) {
  const at = Math.max(0, ["1", "2", "3"].indexOf((await searchParams).option ?? "1"));
  return (
    <>
      <Event page="team" look={looks[at][0]} />
      <nav className="teamSwitch" aria-label="Design options">
        {looks.map(([look, name], i) => (
          <a key={look} href={`/about/?option=${i + 1}`} aria-current={i === at ? "page" : undefined}>
            {i + 1}. {name}
          </a>
        ))}
      </nav>
    </>
  );
}

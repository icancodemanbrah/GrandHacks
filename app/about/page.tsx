import type { Metadata } from "next";
import Event from "../event";

export const metadata: Metadata = {
  title: "About us | GrandHacks",
  description:
    "The people organizing GrandHacks, a free overnight hackathon for middle and high school students in San Francisco, and how to reach them.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return <Event page="team" />;
}

import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { siteUrl } from "./lib/site";
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "GrandHacks | Free Overnight Student Hackathon in San Francisco",
  description:
    "A free overnight hackathon for middle and high school students in San Francisco, June 12–13, 2027. 200+ hackers, teams of 1–5, seven awards.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* Counts visits and where they came from, without cookies. Shown in Vercel under Analytics. */}
        <Analytics />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Event from "./event";
import { links } from "./content";
import { siteUrl } from "./lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines what GrandHacks is, when and where, in a form they read directly.
// Once the venue is confirmed, put its name and street address in `location`.
const event = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "GrandHacks Overnight",
  description:
    "A free overnight hackathon for middle and high school students in San Francisco. 200+ hackers, teams of 1–5, six awards. No experience needed.",
  startDate: "2027-06-12T08:30:00-07:00",
  endDate: "2027-06-13T13:00:00-07:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: "San Francisco",
    address: { "@type": "PostalAddress", addressLocality: "San Francisco", addressRegion: "CA", addressCountry: "US" },
  },
  image: new URL("/opengraph-image.jpg", siteUrl).toString(),
  url: siteUrl.toString(),
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD", availability: "https://schema.org/InStock", url: links.register || siteUrl.toString() },
  audience: { "@type": "EducationalAudience", educationalRole: "student", audienceType: "Middle and high school students" },
  organizer: { "@type": "Organization", name: "GrandHacks", url: siteUrl.toString() },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(event).replace(/</g, "\\u003c") }}
      />
      <Event />
    </>
  );
}

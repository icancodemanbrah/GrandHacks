import type { Metadata } from "next";
import Event from "./event";
import { email, links, venue } from "./content";
import { siteUrl } from "./lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines what GrandHacks is, when and where, in a form they read directly. The venue
// comes from `venue` in content.ts.
const home = siteUrl.toString();
const organizer = {
  "@type": "Organization",
  "@id": home + "#organization",
  name: "GrandHacks",
  url: home,
  logo: new URL("/icon.svg", siteUrl).toString(),
  email,
};
const event = {
  "@type": "Event",
  "@id": home + "#event",
  name: "GrandHacks Overnight",
  description:
    "A free overnight hackathon for middle and high school students in San Francisco. 200+ hackers, teams of 1–5, seven awards. No experience needed.",
  startDate: "2027-06-12T08:30:00-07:00",
  endDate: "2027-06-13T13:00:00-07:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: venue.name || "San Francisco",
    address: {
      "@type": "PostalAddress",
      streetAddress: venue.street || undefined,
      postalCode: venue.zip || undefined,
      addressLocality: "San Francisco",
      addressRegion: "CA",
      addressCountry: "US",
    },
  },
  image: new URL("/opengraph-image.jpg", siteUrl).toString(),
  url: home,
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: 0,
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    validFrom: "2026-12-03T00:00:00-08:00", // when registration opened on Luma
    url: links.register || home,
  },
  audience: { "@type": "EducationalAudience", educationalRole: "student", audienceType: "Middle and high school students" },
  organizer,
  // GrandHacks runs the ceremonies and workshops itself. Name speakers here once they're confirmed.
  performer: organizer,
};
// `WebSite` is where Google takes the site's name in results from.
const data = {
  "@context": "https://schema.org",
  "@graph": [{ "@type": "WebSite", name: "GrandHacks", url: home }, event],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      />
      <Event />
    </>
  );
}

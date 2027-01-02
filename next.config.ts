import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  // Next only trusts "localhost" in development. Opened at 127.0.0.1 instead, the page would show but
  // none of its scripts would start, so no button would work.
  allowedDevOrigins: ["127.0.0.1"],
  trailingSlash: true,
  // Fonts and pictures are kept between visits instead of being asked for again on every page. A picture
  // replaced under the same name can take a day to reach someone who has already seen the old one.
  // The organizers' portal can't be shown inside another site's frame, so its buttons can't be
  // clicked through a disguise, and it asks search engines to leave it out.
  async headers() {
    return [
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/portal/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};
export default config;

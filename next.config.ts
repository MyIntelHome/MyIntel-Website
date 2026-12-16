import type { NextConfig } from "next";
import { showPackages } from "./src/lib/flags";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 80, 85],
  },
  // Retired pages. Permanent redirects pass their search ranking on to /solutions.
  async redirects() {
    return [
      { source: "/how-it-works", destination: "/solutions", permanent: true },
      { source: "/visual-review", destination: "/solutions", permanent: true },
      // Packages are hidden for now (src/lib/flags.ts). Temporary, so it can come back.
      ...(showPackages ? [] : [{ source: "/solutions", destination: "/", permanent: false }]),
      // Short link for mailers and QR codes: opens the free call pop-up and tags the visit.
      { source: "/start", destination: "/?call=1&utm_source=mailer&utm_medium=print", permanent: false },
    ];
  },
};

export default nextConfig;

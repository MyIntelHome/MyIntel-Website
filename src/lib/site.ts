export const site = {
  name: "MyIntel",
  legalName: "MyIntel Co.",
  tagline: "Stay in the home you love",
  description:
    "MyIntel helps older adults in the Denver area stay safely at home. We check homes for fall risks, take care of fixes like grab bars, non-slip surfaces and night lighting, and set up fall sensors that alert the family members or caregivers you choose.",
  url: "https://www.myintelhome.com",
  phone: "(720) 989-1123",
  phoneHref: "tel:+17209891123",
  email: "info@myintelhome.com",
  emailHref: "mailto:info@myintelhome.com",
  homeCheckUrl: "https://homecheck.myintelhome.com",
  // Google Calendar booking page: 30 minutes, Google Meet.
  bookingUrl: "https://calendar.app.google/q9hKR4TB6rDQNyPP9",
  // Build-time public URL. Configure Preview first. Production needs Austin's approval.
  websiteInquiryUrl: process.env.NEXT_PUBLIC_WEBSITE_INQUIRY_URL || "",
  facebookUrl: "https://www.facebook.com/profile.php?id=61572203865392",
  serviceArea: "the Denver metro area",
  // Discount line for the pop-up and the fall sensors page. Empty means no offer is shown.
  // Turned off Dec 29, 2026. Was: 25% off setup, sensors and monthly service (fall sensors only).
  offer: "",
  referralHref: "mailto:info@myintelhome.com?subject=MyIntel%20for%20care%20companies",
};

import { showPackages } from "@/lib/flags";

export const nav = [
  { label: "Services", href: "/services" },
  { label: "For families", href: "/families" },
  { label: "For care companies", href: "/partners" },
  ...(showPackages ? [{ label: "Packages", href: "/solutions" }] : []),
  { label: "About", href: "/about" },
  { label: "Questions", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  ...nav,
  { label: "Guides", href: "/guides" },
  { label: "Where we work", href: "/service-area" },
];

// Claims we can stand behind. Keep every line true: they appear on several pages.
export const trust = [
  { key: "monitoring", title: "Alerts go to people you choose", body: "If a fall sensor detects a fall, the family members or caregivers you set up get an alert on their phone." },
  { key: "ots", title: "Licensed, insured OTs", body: "Home safety visits are done by licensed, insured occupational therapists with CAPS certification." },
  { key: "cameras", title: "No cameras inside", body: "Sensors notice movement, not faces. Nobody can see into the home." },
  { key: "installers", title: "Insured professionals", body: "The work in your home is done by insured professionals who show you how everything works. We check back after." },
];

// Public figures with their sources. Only add numbers from a named, checkable source.
export const fallStats = [
  { stat: "1 in 4", label: "adults 65 and older falls each year", source: "CDC" },
  { stat: "Every 11 seconds", label: "an older adult is treated in an emergency room for a fall", source: "NCOA" },
  { stat: "No. 1", label: "cause of injury death for adults 65 and older is a fall", source: "CDC" },
];

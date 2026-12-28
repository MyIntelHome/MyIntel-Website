"use client";

import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { Calendar, Phone } from "@/components/icons";

/** Call and visit buttons that stay at the bottom of the screen on phones. Hidden on the contact page, where the form is. */
export function MobileCallBar() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  const partner = pathname === "/partners";
  return <div className="call-bar" role="region" aria-label="Contact MyIntel">
    <a href={site.phoneHref} className="btn-light"><Phone className="h-5 w-5" aria-hidden="true" />Call us</a>
    <a href={partner ? "#partnership-contact" : "/contact"} className="btn-accent"><Calendar className="h-5 w-5" aria-hidden="true" />{partner ? "Talk to us" : "Request a visit"}</a>
  </div>;
}

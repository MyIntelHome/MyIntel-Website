import Link from "next/link";
import { services } from "@/lib/services";
import { ArrowRight } from "@/components/icons";

/** Cards that start with a worry and lead to what gets better. Pass `skip` to leave out the page someone is already on. */
export function ServiceGrid({ skip }: { skip?: string }) {
  return <ul className="service-grid mt-10">{services.filter(s => s.slug !== skip).map(s => <li key={s.slug}>
    <Link href={s.href} className={`service-card ${s.slug === "home-safety-visits" ? "service-card-start" : ""}`}>
      <span className="service-icon" aria-hidden="true"><s.icon className="h-7 w-7" /></span>
      <span className="service-worry">&ldquo;{s.worry}&rdquo;</span>
      <span className="service-name">{s.outcome}</span>
      <span className="service-short">{s.short}</span>
      <span className="service-more">See how we help <ArrowRight className="h-5 w-5" aria-hidden="true" /></span>
    </Link>
  </li>)}</ul>;
}

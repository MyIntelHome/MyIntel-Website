import Link from "next/link";
import { comingSoon } from "@/lib/services";
import { ArrowRight } from "@/components/icons";

/** The bigger system we are getting ready. Always labeled "coming soon". */
export function ComingSoon() {
  return <section className="story-section" aria-labelledby="soon-title"><div className="container-x"><div className="soon-card">
    <div><p className="soon-tag">Coming soon</p><h2 id="soon-title" className="story-title mt-4 !text-cream">{comingSoon.name}.</h2><p className="mt-4 text-xl leading-relaxed text-cream/90">{comingSoon.body}</p><Link href="/contact" className="btn-light mt-7">Tell me when it is ready <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link></div>
    <ul>{comingSoon.points.map(p => <li key={p.title}><h3>{p.title}</h3><p>{p.body}</p></li>)}</ul>
  </div></div></section>;
}

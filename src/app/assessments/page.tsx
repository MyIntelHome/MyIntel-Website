import type { Metadata } from "next";
import { pageMeta, serviceLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { GuideLinks } from "@/components/GuideLinks";
import { EditorialImage } from "@/components/EditorialImage";
import { site } from "@/lib/site";
import { ArrowRight, Phone } from "@/components/icons";

export const metadata: Metadata = pageMeta({ path: "/assessments", title: "Home Safety Assessment for Seniors in Denver", description: "Find fall risks at home before they cause a fall. Start with our free online home check, or book a home safety visit from a licensed, insured occupational therapist in the Denver area." });
export default function AssessmentsPage(){
 return <>
  <JsonLd data={serviceLd({ name: "Home safety assessment", path: "/assessments", serviceType: "Home safety assessment for older adults", description: "A licensed, insured occupational therapist with CAPS certification walks the home and points out fall risks, then gives a plan for the home. A free online home check is also available." })} />
  <PageHero eyebrow="Home safety checks" title="Find the fall risks before they find you." body="Start with our free online home check, or have a licensed occupational therapist walk through the home with you." />
  <section className="container-x pb-16 lg:pb-24"><div className="story-heading"><div><p className="eyebrow">Free home check</p><h2 className="story-title mt-4">Your rooms. Your pace.</h2><p className="story-lead mt-5">Pick the rooms you use. Answer yes, no, or not sure. See what may need a closer look.</p><p className="story-lead mt-5">It is free to see your results. You do not need an account. Your answers give you a place to start.</p><a href={site.homeCheckUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7">Start a free home check</a></div><figure className="m-0"><EditorialImage src="/photos/editorial/homecheck-rooms.png" alt="Simple cutaway view of rooms in a home." fit="contain" className="aspect-[3/2] rounded-[2rem]" /><figcaption className="story-caption">A home check looks at the rooms you use.</figcaption></figure></div></section>
  <section id="professional-assessment" className="story-section story-tint scroll-mt-28"><div className="container-x story-split"><figure className="m-0"><EditorialImage src="/photos/home-assessment.jpg" alt="Home safety visit with an older adult." className="aspect-[4/3] rounded-[2rem]" /><figcaption className="story-caption">Example of a home visit.</figcaption></figure><div><p className="eyebrow">A visit in your home</p><h2 className="story-title mt-4">A fresh pair of eyes.</h2><p className="story-lead mt-5">A licensed, insured occupational therapist with CAPS certification walks through the home with you. You talk about what is hard and what you want to keep doing.</p><p className="story-lead mt-5">They look at things like lighting, stairs, rugs, the shower and where grab bars would help. You get a written plan for your home, in plain language.</p><p className="story-lead mt-5">Home changes, like installing grab bars, are quoted separately.</p><Link href="/contact" className="story-link mt-6">Ask for a home safety visit <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link></div></div></section>
  <section className="story-section container-x"><div className="story-heading"><div><p className="eyebrow">Where we visit</p><h2 className="story-title mt-4">Help close to home.</h2></div><div><p className="story-lead">We visit homes in {site.serviceArea}, from Boulder to Castle Rock.</p><Link href="/service-area" className="story-link mt-5">See the cities we serve <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link><p className="story-lead mt-5">Not nearby? The free online home check works wherever you live.</p><a href={site.phoneHref} className="btn-primary mt-7"><Phone className="h-5 w-5" />Call {site.phone}</a></div></div></section>
  <GuideLinks tint slugs={["home-safety-assessment", "medicare-home-safety-colorado", "signs-parent-needs-help-at-home"]} />
 </>;
}

import type { Metadata } from "next";
import { pageMeta, faqLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { EditorialHero } from "@/components/EditorialHero";
import { EditorialImage } from "@/components/EditorialImage";
import { CtaBand } from "@/components/CtaBand";
import { GuideLinks } from "@/components/GuideLinks";
import { Steps, TrustRow } from "@/components/Proof";
import { site } from "@/lib/site";
import { ArrowRight, Phone } from "@/components/icons";

export const metadata: Metadata = pageMeta({ path: "/families", title: "Help a Parent Stay Safely at Home in Denver", description: "Help a parent stay safely in the home they love. A home safety visit, fall sensors with no cameras and nothing to wear, and alerts to the family members you choose." });
const moments=[
 {time:"7:30 am",title:"Mom is up and moving.",body:"You get a simple morning update that she is up and about, so you do not have to call to check."},
 {time:"2:00 pm",title:"A fall in the living room.",body:"The fall sensor notices, and you and anyone else you chose get an alert on your phone, even if Dad cannot reach his."},
 {time:"10:00 pm",title:"Settled in for the night.",body:"The sensors notice when she goes to bed. Nothing to wear, nothing to charge and no cameras."},
];
const questions=[
 {q:"Does my parent have to wear something?",a:"No. The fall sensors sit in the room and work on their own, with nothing to wear or charge. A help button to wear, answered 24/7, is coming soon for those who want one."},
 {q:"Who gets updates?",a:"You and your parent choose together. Most families pick one or two people. You can change it any time."},
 {q:"Are there cameras?",a:"No. Room sensors notice movement, not faces. Nobody is watching on video."},
 {q:"What if they live far from me?",a:"That is who this is for. You get updates wherever you live. We take care of setup and visits in the Denver area."},
];
export default function FamiliesPage(){
 return <>
  <JsonLd data={faqLd(questions)} />
  <EditorialHero eyebrow="For families" title="Know they're okay, without calling five times a day." body="Your parent wants to stay in their own home. You want to know they are safe. MyIntel checks the home for fall risks and sets up fall sensors with no cameras. If they fall, you get an alert on your phone." image="/photos/stories/family-time.webp" alt="Father and daughter sharing tea and a laugh on a porch.">
   <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap"><a href="/contact#free-call" className="btn-primary">Get a free call <ArrowRight className="h-5 w-5" /></a><a href={site.phoneHref} className="btn-outline"><Phone className="h-5 w-5" />{site.phone}</a></div><p className="mt-5 text-lg text-clay">Tell us what your family needs. No online home check required.</p>
  </EditorialHero>
  <section className="story-section story-tint" aria-labelledby="day-title"><div className="container-x"><p className="eyebrow">A day with MyIntel</p><h2 id="day-title" className="story-title mt-4 max-w-3xl">Quiet most days. There when it counts.</h2>
   <ol className="step-grid step-grid-3 mt-10">{moments.map(m=><li key={m.time}><p className="text-base font-extrabold uppercase tracking-wider text-blue">{m.time}</p><h3>{m.title}</h3><p>{m.body}</p></li>)}</ol>
   <p className="story-caption">Fall sensors go in the rooms where falls are most likely.</p>
  </div></section>
  <section className="story-section container-x"><div className="story-split"><figure className="m-0"><EditorialImage src="/photos/packages/family-dashboard.webp" alt="Mother and daughter looking at an example MyIntel screen together." fit="contain" className="aspect-[4/3] rounded-[2rem]" /><figcaption className="story-caption">An example screen. What you see depends on the sensors in the home.</figcaption></figure><div><p className="eyebrow">Their home. Their say.</p><h2 className="story-title mt-4">Help that respects their independence.</h2><div className="story-lead mt-5 space-y-5"><p>Ask what matters to your parent. What do they want to keep doing? Where would a little help feel good?</p><p>Then choose the help together. Your parent decides who gets updates, and there are no cameras anywhere.</p></div><Link href="/contact" className="story-link mt-6">Talk with us about their home <ArrowRight aria-hidden="true" className="h-5 w-5" /></Link></div></div></section>
  <Steps tint eyebrow="Getting started" title="You don't have to figure this out alone." />
  <TrustRow />
  <section className="story-section story-tint"><div className="container-x story-faq-layout"><div><p className="eyebrow">A few answers</p><h2 className="story-title mt-4">What families ask.</h2><Link href="/faq" className="story-link mt-6">More questions <ArrowRight aria-hidden="true" className="h-5 w-5" /></Link></div><div className="simple-faq">{questions.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></div></section>
  <GuideLinks title="Plain answers for families." slugs={["help-aging-parent-live-alone", "signs-parent-needs-help-at-home", "medical-alert-vs-fall-sensors"]} />
  <CtaBand title="Start with one small check." body="Our free home check gives you and your parent a place to start. You choose what comes next." />
 </>;
}

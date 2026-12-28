import type { Metadata } from "next";
import { pageMeta, faqLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({ path: "/faq", title: "Questions About Home Safety for Seniors", description: "Straight answers about MyIntel: cost, insurance, fall sensors and alerts, privacy and cameras, and home safety visits in the Denver area." });
const groups=[
 {name:"Getting started",items:[
  {q:"What does MyIntel do?",a:"We help older adults stay safely at home. We offer home safety visits, fall sensors, grab bars, non-slip and other safety-proofing, motion and night lighting, and smart home setup across metro Denver. You can choose one thing or have us look at the whole home. A help button answered 24/7 is coming soon."},
  {q:"Where do I start?",a:"Try the free home check online, or call us. It takes a few minutes and shows what may need a closer look."},
  {q:"Where do you work?",a:`We set up homes and do home safety visits in ${site.serviceArea}, including Denver, Aurora, Lakewood, Arvada, Westminster, Thornton, Centennial, Littleton, Highlands Ranch, Parker, Castle Rock, Broomfield and Boulder. The online home check works anywhere.`},
 ]},
 {name:"Cost",items:[
  {q:"How much does it cost?",a:"We quote each home, so you see a price before any work starts. Fall sensors also have a monthly service."},
  {q:"Does insurance or Medicare pay for it?",a:"We do not bill insurance or Medicare right now. Call us and we will talk through your options."},
  {q:"Are grab bars and other home changes included?",a:"They are separate services, so each one is quoted on its own. We go over the work and the cost with you first."},
 ]},
 {name:"Help and safety",items:[
  {q:"How do the fall sensors work?",a:"Small sensors in the rooms that matter most notice movement, rest and falls. There are no cameras and nothing to wear. If a fall is detected, the family members or caregivers you choose get an alert. Family can also get a simple morning update that their person is up and about."},
  {q:"Who gets the alert if they fall?",a:"The family members or caregivers you set up. They get an alert on their phone and can call or go over. A help button answered 24/7 by a trained response center is coming soon."},
  {q:"Who does the home safety visit?",a:"A licensed, insured occupational therapist with CAPS (Certified Aging-in-Place Specialist) certification. Call us to set one up."},
  {q:"Will every fall be found?",a:"No system can promise that. Fall sensors work in the rooms where we set them up, so we place them where falls are most likely. That is one reason the home safety visit matters."},
  {q:"Does this replace care or 911?",a:"No. MyIntel adds safety at home. It does not diagnose anything or replace care, visits or emergency services."},
 ]},
 {name:"Privacy and family",items:[
  {q:"Are there cameras?",a:"Not inside the home. Room sensors notice movement, not faces. If you want a video doorbell, it only sees outside. If a home has a voice unit, its microphone is used only for help calls."},
  {q:"Who gets updates?",a:"You choose. Most people pick one or two family members. A care team can be added too, with your OK. You can change it any time."},
  {q:"Do I have to wear something?",a:"No. The fall sensors sit in the room and work on their own, with nothing to wear or charge."},
  {q:"Can the plan change over time?",a:"Yes. As needs change, we can add sensors or move to a bigger plan. We go over any cost first."},
 ]},
];
export default function FaqPage(){
 return <>
  <JsonLd data={faqLd(groups.flatMap((g) => g.items))} />
  <PageHero eyebrow="Common questions" title="Straight answers." body="What MyIntel does, what it costs and who gets an alert if something happens." />
  <section className="container-x pb-16 lg:pb-24"><div className="faq-index">{groups.map(g=><a key={g.name} href={"#"+g.name.toLowerCase().replaceAll(" ","-")}>{g.name}</a>)}</div><div className="mt-10 space-y-16">{groups.map(g=><section key={g.name} id={g.name.toLowerCase().replaceAll(" ","-")} className="story-faq-layout scroll-mt-28"><h2 className="text-3xl font-bold text-navy">{g.name}</h2><div className="simple-faq">{g.items.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section>)}</div><p className="story-lead mt-12">Still have a question? <a href={site.phoneHref} className="font-bold text-navy underline underline-offset-4">Call {site.phone}</a> or <Link href="/contact" className="font-bold text-navy underline underline-offset-4">send us a note</Link>.</p></section>
  <CtaBand title="Take a look at your home." body="Our free home check gives you a place to start." />
 </>;
}

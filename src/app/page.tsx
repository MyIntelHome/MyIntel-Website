import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import type { ComponentType, SVGProps } from "react";
import { site } from "@/lib/site";
import { showPackages } from "@/lib/flags";
import { serviceSteps } from "@/lib/serviceSteps";
import { EditorialHero } from "@/components/EditorialHero";
import { EditorialImage } from "@/components/EditorialImage";
import { CtaBand } from "@/components/CtaBand";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ComingSoon } from "@/components/ComingSoon";
import { VideoSection } from "@/components/VideoSection";
import { Steps } from "@/components/Proof";
import { Activity, ArrowRight, Bell, Check, ClipboardCheck, DoorOpen, Home, Moon, Phone, PersonStanding, Sparkles, Wrench } from "@/components/icons";

/**
 * Homepage for a local service business: what we do, where, how to reach us, who we are.
 * Written mostly for adult children of older adults. Care companies get one band and their own page.
 */
export const metadata: Metadata = pageMeta({ path: "/", absoluteTitle: true, title: "Aging-in-Place Services in Denver | MyIntel", description: "Help an older adult stay safe in the home they love. Local aging-in-place services for metro Denver: home safety visits, fall sensors, grab bars, safety-proofing and night lighting." });

const promises = ["Licensed, insured occupational therapists", "Insured professionals for work in the home", "A clear price before any work starts"];
const cities = ["Denver", "Aurora", "Lakewood", "Arvada", "Westminster", "Thornton", "Centennial", "Littleton", "Highlands Ranch", "Parker", "Castle Rock", "Broomfield", "Boulder", "Longmont"];

type Feature = { icon: ComponentType<SVGProps<SVGSVGElement>>; text: string };
const plans: { id: string; name: string; tag: string; bestFor: string; base?: string; features: Feature[]; devices: number }[] = [
  { id: "homeaware", name: "HomeAware", tag: "Start here", bestFor: "Someone who is doing well and wants a simple safety net.", devices: 3, features: [
    { icon: Bell, text: "Help button answered 24/7" },
    { icon: Activity, text: "Morning routine check in one key room" },
    { icon: Wrench, text: "Free professional setup and check-ins" },
  ] },
  { id: "homeprotect", name: "HomeProtect", tag: "More help through the day", bestFor: "Someone who lives alone or has had a fall or a close call.", base: "Everything in HomeAware, plus", devices: 12, features: [
    { icon: Sparkles, text: "Notices changes in the daily routine" },
    { icon: DoorOpen, text: "Door sensors on key doors" },
    { icon: PersonStanding, text: "Fall sensing in one key room" },
    { icon: Phone, text: "Voice help, no button needed" },
    { icon: ClipboardCheck, text: "Home safety visit by a licensed OT" },
  ] },
  { id: "homecomplete", name: "HomeComplete", tag: "Day and night", bestFor: "Someone with more care needs, or restless nights.", base: "Everything in HomeProtect, plus", devices: 14, features: [
    { icon: PersonStanding, text: "Fall sensing in a second room" },
    { icon: Moon, text: "Bed sensor for sleep and night routines" },
    { icon: Home, text: "The fullest picture of the day" },
  ] },
];

export default function HomePage() {
  return <>
    <EditorialHero eyebrow="Aging-in-place help in metro Denver" title={<span className="text-balance">Stay safe in the <span className="text-blue">home you love.</span></span>} body="Worried about a parent, or planning ahead for yourself? You do not need to know what to buy or fix. Tell us what worries you, and we will take it from there." image="/photos/editorial/home-visit.png" alt="A woman going over a home safety plan with an older adult at the kitchen table.">
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
        <Link href="/contact" className="btn-primary">Request a visit <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        <a href={site.homeCheckUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">Start a free home check</a>
      </div>
      <ul className="mt-7 space-y-2">{promises.map(p => <li key={p} className="flex gap-3 text-lg font-bold text-navy"><Check className="mt-1 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />{p}</li>)}</ul>
    </EditorialHero>

    <section className="story-section story-tint" aria-labelledby="services-title"><div className="container-x">
      <p className="eyebrow">Start with the worry</p><h2 id="services-title" className="story-title mt-4 max-w-3xl">What is on your mind?</h2><p className="story-lead mt-5 max-w-3xl">Pick the one that sounds like your family. We will work out the right fix together.</p>
      <ServiceGrid />
    </div></section>

    <Steps eyebrow="How it works" title="Three steps, no surprises." steps={serviceSteps} />

    <section className="story-section story-tint" aria-labelledby="austin-title"><div className="container-x founder-row">
      <EditorialImage src="/photos/austin-gough.jpg" alt="Austin Gough, founder of MyIntel." className="founder-photo" sizes="(min-width: 768px) 320px, 100vw" />
      <div><p className="eyebrow">Your local team</p><h2 id="austin-title" className="story-title mt-4">Hi, I&apos;m Austin.</h2>
        <p className="story-lead mt-5">&ldquo;I built these solutions for my own family. My grandparents are a huge part of my life, and I care about them deeply.&rdquo;</p>
        <p className="story-lead mt-4">Austin started MyIntel here in Denver and is your main point of contact, from your first call through setup and beyond.</p>
        <Link href="/about" className="story-link mt-5">More about us <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link></div>
    </div></section>

    <VideoSection />

    {showPackages && <section className="story-section container-x" aria-labelledby="home-plans">
      <div className="story-heading"><div><p className="eyebrow">Three plans</p><h2 id="home-plans" className="story-title mt-4">Start simple. Add help as needs grow.</h2></div><p className="story-lead">Every plan includes a help button answered 24/7 and free professional setup. Each step up covers more of the home.</p></div>
      <ol className="plan-ladder mt-10">{plans.map((p, i) => <li key={p.id} className={`plan-step plan-step-${i + 1}`}>
        <div className="plan-step-head"><p className="plan-tag">{p.tag}</p><h3>{p.name}</h3><p className="plan-best">{p.bestFor}</p></div>
        <div className="plan-step-body">{p.base && <p className="plan-base">{p.base}</p>}
          <ul>{p.features.map(f => <li key={f.text}><f.icon className="h-5 w-5 shrink-0" aria-hidden="true" /><span>{f.text}</span></li>)}</ul>
          <Link href={`/solutions#${p.id}`} className="plan-more">See all {p.devices} devices <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </li>)}</ol>
      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><p className="text-lg text-navy">Prices are being finalized. Call <a href={site.phoneHref} className="font-bold underline underline-offset-4">{site.phone}</a> for a quote for your home.</p><Link href="/solutions" className="story-link">Compare plans in detail <ArrowRight aria-hidden="true" className="h-5 w-5" /></Link></div>
    </section>}

    <section className="story-section story-tint" aria-labelledby="area-title"><div className="container-x">
      <div className="story-heading"><div><p className="eyebrow">Where we work</p><h2 id="area-title" className="story-title mt-4">Your neighbors in metro Denver.</h2></div>
        <figure className="local-quote"><blockquote>&ldquo;The system has given us so much peace of mind.&rdquo;</blockquote><figcaption>Alice Koehn, MyIntel client</figcaption></figure></div>
      <ul className="city-list mt-10">{cities.map(c => <li key={c}>{c}</li>)}</ul>
      <Link href="/service-area" className="story-link mt-6">See every city we serve <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
    </div></section>

    <ComingSoon />

    <section className="care-band" aria-labelledby="care-title"><div className="container-x flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div><h2 id="care-title" className="text-2xl font-extrabold text-navy sm:text-3xl">Run a home care company?</h2><p className="mt-2 max-w-2xl text-lg leading-relaxed text-clay">Your team can hear about a fall between visits, not at the next one. We supply the sensors and train your staff.</p></div>
      <Link href="/partners" className="btn-outline shrink-0">MyIntel for care companies <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
    </div></section>

    <CtaBand primary="contact" title="Let's make their home safer." body="Tell us what worries you. We will talk it through and help you decide what to do first." />
  </>;
}

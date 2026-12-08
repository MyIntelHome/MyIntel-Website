import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import type { ComponentType, SVGProps } from "react";
import { site } from "@/lib/site";
import { showPackages } from "@/lib/flags";
import { EditorialHero } from "@/components/EditorialHero";
import { EditorialImage } from "@/components/EditorialImage";
import { CtaBand } from "@/components/CtaBand";
import { DayWithMyIntel } from "@/components/DayWithMyIntel";
import { TrustRow } from "@/components/Proof";
import { Activity, ArrowRight, Bell, Check, ClipboardCheck, DoorOpen, Home, Moon, Phone, PersonStanding, Sparkles, Wrench } from "@/components/icons";

/**
 * Homepage, kept deliberately short. Written for two readers: adult children of older adults,
 * and home care companies. Each gets one panel and one link to its own page.
 */
export const metadata: Metadata = pageMeta({ path: "/", absoluteTitle: true, title: "MyIntel | Help Seniors Stay Safely at Home in Denver", description: "MyIntel helps older adults in the Denver area stay safely at home and keeps family in the loop. Free online home check, home safety visits by licensed occupational therapists, and tools for home care companies." });

const audiences = [
  { label: "For families", title: "Know they are okay, from wherever you are.", image: "/photos/editorial/family-connection.png", alt: "Father and adult daughter laughing over a photo album at the kitchen table", points: ["A licensed occupational therapist checks the home for fall risks", "Simple sensors notice when the day looks different. No cameras.", "Your parent chooses who gets updates"], href: "/families", link: "How MyIntel helps families" },
  { label: "For care companies", title: "Know what happens between visits.", image: "/photos/app-nightstand.jpg", alt: "Phone on a nightstand showing a MyIntel list of residents and recent alerts, with a sensor on the wall", points: ["One dashboard for every client", "A heads-up when a client's routine changes", "Equipment, training and support for your team"], href: "/partners", link: "MyIntel for care companies" },
];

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
    <EditorialHero eyebrow="Aging in place in Denver" title={<><span className="block text-balance">Peace of mind for you.</span><span className="block text-balance text-blue">Independence for them.</span></>} body="MyIntel helps older adults stay safely in their own homes and lets family know when something looks different. For families in the Denver area and the home care companies that serve them." image="/photos/stories/coming-home.webp" alt="Older woman coming home from a walk with her dog.">
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
        <a href={site.homeCheckUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Start a free home check <ArrowRight className="h-5 w-5" /></a>
        <Link href="/partners" className="btn-outline">For care companies <ArrowRight className="h-5 w-5" /></Link>
      </div>
    </EditorialHero>

    <section className="story-section story-tint" aria-labelledby="who-title">
      <div className="container-x">
        <p className="eyebrow">Who we help</p>
        <h2 id="who-title" className="story-title mt-4">For families and the care teams who help them.</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">{audiences.map(a => <article key={a.label}>
          <EditorialImage src={a.image} alt={a.alt} fit="cover" className="aspect-[16/10] rounded-3xl" sizes="(min-width: 1024px) 50vw, 100vw" />
          <p className="mt-6 text-base font-bold uppercase tracking-wider text-blue-dark">{a.label}</p>
          <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight text-navy">{a.title}</h3>
          <ul className="mt-5 space-y-3">{a.points.map(pt => <li key={pt} className="flex gap-3 text-lg leading-relaxed text-clay"><Check className="mt-1 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />{pt}</li>)}</ul>
          <Link href={a.href} className="story-link mt-5">{a.link} <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        </article>)}</div>
      </div>
    </section>

    <DayWithMyIntel />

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

    <TrustRow eyebrow="Why families and care teams trust us" title="Who is looking out for them.">
      <figure className="trust-quote"><blockquote>&ldquo;The system has given us so much peace of mind.&rdquo;</blockquote><figcaption>Alice Koehn <span>MyIntel client</span></figcaption></figure>
    </TrustRow>

    <CtaBand title="Start with a free home check." body="Pick the rooms, answer a few short questions and see what may need a closer look. Run a care company? Let's talk about your team." secondary={{ label: "For care companies", href: "/partners" }} />
  </>;
}

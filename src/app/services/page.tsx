import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ComingSoon } from "@/components/ComingSoon";
import { Steps } from "@/components/Proof";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { serviceSteps } from "@/lib/serviceSteps";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { ArrowRight, Phone } from "@/components/icons";

export const metadata: Metadata = pageMeta({ path: "/services", title: "Senior Home Safety Services in Metro Denver", description: "Home safety visits, fall sensors, safety-proofing, grab bars, night lighting and smart home setup for older adults across metro Denver. Local, insured and quoted up front." });

export default function ServicesPage() {
  return <>
    <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
    <PageHero eyebrow="Our services" title="What would make home feel safer?" body="Start with what worries you. We will help you find the right fix, big or small, anywhere in metro Denver.">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap"><Link href="/contact" className="btn-primary">Request a visit <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link><a href={site.phoneHref} className="btn-outline"><Phone className="h-5 w-5" aria-hidden="true" />{site.phone}</a></div>
    </PageHero>
    <section className="story-section" aria-labelledby="all-services"><div className="container-x"><h2 id="all-services" className="story-title">Does one of these sound familiar?</h2><ServiceGrid /></div></section>
    <Steps tint eyebrow="How it works" title="Three steps, no surprises." steps={serviceSteps} />
    <ComingSoon />
    <CtaBand primary="contact" title="Not sure where to start?" body="Most of these start with one phone call. We will help you figure out what matters now and what can wait." />
  </>;
}

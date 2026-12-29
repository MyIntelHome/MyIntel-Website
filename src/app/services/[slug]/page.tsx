import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { EditorialImage } from "@/components/EditorialImage";
import { ServiceGrid } from "@/components/ServiceGrid";
import { GuideLinks } from "@/components/GuideLinks";
import { Steps } from "@/components/Proof";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/lib/services";
import { serviceSteps } from "@/lib/serviceSteps";
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { ArrowRight, Check, Phone } from "@/components/icons";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.filter(s => s.page).map(s => ({ slug: s.slug }));
const find = (slug: string) => services.find(s => s.slug === slug && s.page);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = find((await params).slug);
  return s?.page ? pageMeta({ path: s.href, title: s.page.metaTitle, description: s.page.metaDescription }) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = find((await params).slug);
  if (!s?.page) notFound();
  const p = s.page;
  return <>
    <JsonLd data={serviceLd({ name: s.name, path: s.href, serviceType: s.name, description: p.metaDescription })} />
    <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.name, path: s.href }])} />
    <JsonLd data={faqLd(p.faqs)} />
    <PageHero eyebrow={`${s.name} in metro Denver`} title={p.title} body={p.body}>
      {p.offer && site.offer && <p className="offer-pill">{site.offer}</p>}
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap"><Link href="/contact" className="btn-primary">Request a visit <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link><a href={site.phoneHref} className="btn-outline"><Phone className="h-5 w-5" aria-hidden="true" />{site.phone}</a></div>
    </PageHero>
    <section className="story-section" aria-labelledby="better-title"><div className="container-x story-faq-layout">
      <div><h2 id="better-title" className="story-title">What gets better.</h2>{p.photo && <EditorialImage src={p.photo.src} alt={p.photo.alt} className="mt-8 aspect-[4/3] rounded-[2rem]" />}</div>
      <dl className="story-lines">{p.better.map(i => <div key={i.title}><dt>{i.title}</dt><dd>{i.body}</dd></div>)}</dl>
    </div></section>
    <section className="story-section story-tint"><div className="container-x service-fit">
      <div><h2 className="story-title">Does this sound familiar?</h2><ul className="mt-6 space-y-3">{p.signs.map(g => <li key={g} className="flex gap-3 text-xl leading-relaxed text-navy"><Check className="mt-1.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />{g}</li>)}</ul></div>
      <div className="routine-card"><h2 className="text-2xl font-extrabold text-navy">How we do it</h2><p className="mt-3 text-lg leading-relaxed text-clay">{p.how}</p><h3 className="mt-7 text-xl font-extrabold text-navy">Good to know</h3><ul className="limits-list mt-5">{p.goodToKnow.map(g => <li key={g}>{g}</li>)}</ul></div>
    </div></section>
    <Steps eyebrow="How it works" title="Three steps, no surprises." steps={serviceSteps} />
    <section className="story-section story-tint" aria-labelledby="faq-title"><div className="container-x story-faq-layout"><h2 id="faq-title" className="story-title">What people ask.</h2><div className="simple-faq">{p.faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></div></section>
    <section className="story-section" aria-labelledby="more-services"><div className="container-x"><h2 id="more-services" className="story-title">Something else on your mind?</h2><ServiceGrid skip={s.slug} /></div></section>
    <GuideLinks tint slugs={p.guides} />
    <CtaBand primary="contact" title="Let's look at the home together." body="Tell us what worries you. You will get a clear price before any work starts." />
  </>;
}

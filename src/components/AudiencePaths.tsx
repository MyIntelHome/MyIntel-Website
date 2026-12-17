import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { EditorialImage } from "@/components/EditorialImage";

const paths = [
  { label: "For you", title: "Stay at home, on your terms.", body: "Keep your routines and your independence, with help a button press away.", image: "/photos/editorial/home-independence.png", alt: "Older woman holding a mug of coffee by a sunny kitchen window with mountains outside", href: "/assessments", link: "Explore your options" },
  { label: "For families", title: "Make room for time together.", body: "Know they are okay without calling five times a day.", image: "/photos/editorial/family-connection.png", alt: "Father and adult daughter laughing over a photo album at the kitchen table", href: "/families", link: "Support for families" },
  { label: "For care companies", title: "Watch over every client.", body: "Get fall sensors and training for your team, with a dashboard coming soon.", image: "/photos/app-nightstand.jpg", alt: "Phone on a nightstand showing a MyIntel list of residents and recent alerts, with a sensor on the wall", href: "/partners", link: "MyIntel for professionals" },
];

export function AudiencePaths() {
  return <section className="container-x pb-20 pt-6" aria-labelledby="audience-title">
    <div className="mb-9 max-w-3xl"><p className="eyebrow">A place to start</p><h2 id="audience-title" className="mt-4 font-display text-3xl font-extrabold leading-tight text-navy sm:text-4xl">For you. For your family. For the people who care.</h2></div>
    <div className="grid gap-8 lg:grid-cols-3">{paths.map(p => <article key={p.label}>
      <EditorialImage src={p.image} alt={p.alt} fit="cover" className="aspect-[4/3] rounded-3xl" sizes="(min-width: 1024px) 33vw, 100vw" />
      <p className="mt-6 text-base font-bold text-clay">{p.label}</p><h3 className="mt-2 font-display text-2xl font-bold leading-tight text-navy">{p.title}</h3><p className="mt-4 text-lg leading-relaxed text-clay">{p.body}</p>
      <Link href={p.href} className="mt-3 inline-flex min-h-12 items-center text-lg font-bold text-navy underline underline-offset-4">{p.link} <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></Link>
    </article>)}</div>
  </section>;
}

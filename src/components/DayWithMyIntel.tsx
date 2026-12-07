import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { EditorialImage } from "@/components/EditorialImage";
import { SpeakButton } from "@/components/SpeakButton";
import { ArrowRight, Check, Droplet, Flame, Footprints, Moon, Pill, Sun, Utensils } from "@/components/icons";

/**
 * "A Day with MyIntel": an example day, morning to night.
 * Keep it honest: "plan" items must match what the plans include today (see lib/solutions.ts).
 * Everything else is "example" until Austin confirms it is offered. Sensors notice activity only:
 * never say they confirm a pill was taken, a meal was eaten or anything about health.
 */
type Phase = "morning" | "midday" | "afternoon" | "evening" | "night";
type Help = { text: string; status: "plan" | "example" };
type Moment = { time: string; phase: Phase; icon: ComponentType<SVGProps<SVGSVGElement>>; title: string; says: string; help: Help[] };

const moments: Moment[] = [
  { time: "8:00 AM", phase: "morning", icon: Sun, title: "A brighter morning", says: "Good morning! It's time for breakfast.", help: [
    { text: "A friendly good-morning reminder, at the time you pick", status: "example" },
    { text: "Sensors notice the usual start to the day, so family hears if the morning looks different", status: "plan" },
  ] },
  { time: "9:00 AM", phase: "morning", icon: Pill, title: "Medication support", says: "It's time for your morning medication.", help: [
    { text: "A spoken reminder on your schedule", status: "example" },
    { text: "If you want it, a sensor can notice when the medicine cabinet opens. It cannot tell whether a pill was taken.", status: "example" },
  ] },
  { time: "10:30 AM", phase: "midday", icon: Droplet, title: "Stay hydrated", says: "Remember to drink a glass of water.", help: [
    { text: "Gentle reminders that support healthy daily habits", status: "example" },
  ] },
  { time: "12:00 PM", phase: "midday", icon: Utensils, title: "Time for lunch", says: "It's time to enjoy some lunch.", help: [
    { text: "Meal reminders at the times that suit you", status: "example" },
    { text: "If you want it, a sensor can notice time spent in the kitchen. It cannot tell what or whether someone ate.", status: "example" },
  ] },
  { time: "3:00 PM", phase: "afternoon", icon: Footprints, title: "Keep moving", says: "If you're able, take a short walk or stretch.", help: [
    { text: "Encouragement set to your own abilities and what you enjoy", status: "example" },
  ] },
  { time: "5:30 PM", phase: "afternoon", icon: Flame, title: "A safer dinner", says: "It's time to start thinking about dinner.", help: [
    { text: "A reminder to start dinner", status: "example" },
    { text: "Optional cooking safety, like a stove that can turn itself off if it is left on", status: "example" },
  ] },
  { time: "8:00 PM", phase: "evening", icon: Pill, title: "Evening medication", says: "This is your evening medication reminder.", help: [
    { text: "Reminders that help keep a steady routine", status: "example" },
  ] },
  { time: "10:00 PM", phase: "night", icon: Moon, title: "Rest comfortably", says: "It's time to get ready for bed.", help: [
    { text: "Soft lights that come on by themselves for trips to the bathroom at night", status: "example" },
    { text: "Sensors notice more bathroom trips at night than usual (HomeProtect and HomeComplete)", status: "plan" },
  ] },
];

const statusLabel = { plan: "In our plans today", example: "Example, ask us" } as const;

export function DayWithMyIntel() {
  return <section aria-labelledby="day-with-title">
    <div className="day-sky"><div className="container-x">
      <div className="story-split">
        <div>
          <p className="eyebrow">An example day</p>
          <h2 id="day-with-title" className="story-title mt-4">A day with MyIntel.</h2>
          <p className="mt-5 font-display text-2xl font-bold leading-snug text-navy">A home that supports your routine, respects your independence and helps your loved ones stay connected.</p>
          <p className="story-lead mt-5">From the moment you wake up to the time you go to bed, MyIntel can help make everyday life simpler through personalized reminders, smart automation and supportive home technology.</p>
          <ul className="day-legend mt-6" aria-label="What the labels mean">
            <li><span className="day-chip day-chip-plan"><Check className="h-4 w-4" />{statusLabel.plan}</span> Included in a MyIntel plan now.</li>
            <li><span className="day-chip day-chip-example">{statusLabel.example}</span> Something we can talk through for your home.</li>
          </ul>
        </div>
        <figure className="m-0"><EditorialImage src="/photos/packages/plant-care.webp" alt="Older man watering plants in his sunny home." className="aspect-[5/4] rounded-[2rem]" /></figure>
      </div>

      <ol className="day-timeline mt-14" aria-label="An example day, from morning to night">
        {moments.map(m => <li key={m.time} className={`day-moment day-${m.phase}`}>
          <span className="day-node" aria-hidden="true"><m.icon className="h-6 w-6" /></span>
          <article className="day-card">
            <p className="day-time"><time>{m.time}</time></p>
            <h3 className="day-title">{m.title}</h3>
            <div className="day-says">
              <p><span className="sr-only">Example reminder: </span>&ldquo;{m.says}&rdquo;</p>
              <SpeakButton text={m.says} label={m.title.toLowerCase()} />
            </div>
            <ul className="day-help">{m.help.map(h => <li key={h.text}>
              <span className={`day-chip day-chip-${h.status}`}>{h.status === "plan" && <Check className="h-4 w-4" />}{statusLabel[h.status]}</span>
              <span>{h.text}</span>
            </li>)}</ul>
          </article>
        </li>)}
      </ol>
    </div></div>

    <div className="day-close">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="font-display text-3xl font-extrabold leading-tight text-cream sm:text-5xl">Your home. Your routine. Your independence.</p>
          <p className="mt-6 text-lg leading-relaxed text-cream/85 sm:text-xl">Every MyIntel system is designed around the person who lives there. Choose the technology, reminders, automations and family updates that make sense for your life.</p>
          <p className="mt-5 text-lg font-bold text-cream sm:text-xl">Technology should adapt to you, not the other way around.</p>
          <Link href="/contact" className="btn-light mt-9">Discover your personalized MyIntel solution <ArrowRight className="h-5 w-5" /></Link>
        </div>
        <p className="day-note">This is an example of a personalized home technology experience, not a list of what every home gets. Specific features depend on how your system is set up and what is available in your area. Sensors notice activity in the home. They do not confirm that medicine was taken or a meal was eaten, and they do not diagnose any health condition. No system can prevent every fall.</p>
      </div>
    </div>
  </section>;
}

import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { ArrowRight, Check, Droplet, Flame, Footprints, Moon, Pill, Sun, Utensils } from "@/components/icons";

/**
 * "A Day with MyIntel": a compact example day, morning to night.
 * Keep it honest: "plan" items must match what the plans include today (see lib/solutions.ts).
 * Everything else is "example" until Austin confirms it is offered. Sensors notice activity only:
 * never say they confirm a pill was taken, a meal was eaten or anything about health.
 */
type Phase = "morning" | "midday" | "afternoon" | "evening" | "night";
type Moment = { time: string; phase: Phase; icon: ComponentType<SVGProps<SVGSVGElement>>; title: string; says: string; help: string; status: "plan" | "example" };

const moments: Moment[] = [
  { time: "8:00 AM", phase: "morning", icon: Sun, title: "A brighter morning", says: "Good morning! It's time for breakfast.", help: "Family hears if the morning looks different than usual", status: "plan" },
  { time: "9:00 AM", phase: "morning", icon: Pill, title: "Medication support", says: "It's time for your morning medication.", help: "A spoken reminder on your schedule", status: "example" },
  { time: "10:30 AM", phase: "midday", icon: Droplet, title: "Stay hydrated", says: "Remember to drink a glass of water.", help: "Gentle reminders for healthy habits", status: "example" },
  { time: "12:00 PM", phase: "midday", icon: Utensils, title: "Time for lunch", says: "It's time to enjoy some lunch.", help: "Meal reminders at times that suit you", status: "example" },
  { time: "3:00 PM", phase: "afternoon", icon: Footprints, title: "Keep moving", says: "If you're able, take a short walk or stretch.", help: "Encouragement set to your own abilities", status: "example" },
  { time: "5:30 PM", phase: "afternoon", icon: Flame, title: "A safer dinner", says: "It's time to start thinking about dinner.", help: "A stove that can turn itself off if left on", status: "example" },
  { time: "8:00 PM", phase: "evening", icon: Pill, title: "Evening medication", says: "This is your evening medication reminder.", help: "Reminders that keep a steady routine", status: "example" },
  { time: "10:00 PM", phase: "night", icon: Moon, title: "Rest comfortably", says: "It's time to get ready for bed.", help: "Family hears about extra bathroom trips at night (HomeProtect and HomeComplete)", status: "plan" },
];

const statusLabel = { plan: "In our plans today", example: "Example, ask us" } as const;

function Chip({ status }: { status: Moment["status"] }) {
  return <span className={`day-chip day-chip-${status}`}>{status === "plan" && <Check className="h-3.5 w-3.5" />}{statusLabel[status]}</span>;
}

export function DayWithMyIntel() {
  return <section aria-labelledby="day-with-title" className="day-section">
    <div className="container-x">
      <div className="max-w-3xl">
        <p className="eyebrow">An example day</p>
        <h2 id="day-with-title" className="story-title mt-4">A day with MyIntel.</h2>
        <p className="story-lead mt-4">From morning to bedtime, personalized reminders and smart home technology help keep the day simple and family connected.</p>
      </div>
      <ul className="day-legend mt-6" aria-label="What the labels mean">
        <li><Chip status="plan" /> Included in a MyIntel plan now</li>
        <li><Chip status="example" /> Something we can talk through for your home</li>
      </ul>

      <ol className="day-grid" aria-label="An example day, from morning to night" tabIndex={0}>
        {moments.map(m => <li key={m.time} className={`day-card day-${m.phase}`}>
          <div className="day-head">
            <span className="day-icon" aria-hidden="true"><m.icon className="h-5 w-5" /></span>
            <p className="day-time"><time>{m.time}</time></p>
          </div>
          <h3 className="day-title">{m.title}</h3>
          <p className="day-says"><span className="sr-only">Example reminder: </span>&ldquo;{m.says}&rdquo;</p>
          <div className="day-help"><Chip status={m.status} /><span>{m.help}</span></div>
        </li>)}
      </ol>
      <p className="day-swipe" aria-hidden="true">Swipe to see the whole day &rarr;</p>

      <div className="day-close">
        <div>
          <p className="font-display text-2xl font-extrabold leading-tight text-cream sm:text-3xl">Your home. Your routine. Your independence.</p>
          <p className="mt-2 text-lg text-cream/85">Technology should adapt to you, not the other way around.</p>
        </div>
        <Link href="/contact" className="btn-light">Discover your personalized MyIntel solution <ArrowRight className="h-5 w-5" /></Link>
      </div>
      <p className="day-note">This is an example, not a list of what every home gets. Features depend on how your system is set up and what is available in your area. Sensors notice activity in the home. They do not confirm that medicine was taken or a meal was eaten, and they do not diagnose any health condition. No system can prevent every fall.</p>
    </div>
  </section>;
}

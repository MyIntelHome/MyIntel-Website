import type { ComponentType, SVGProps } from "react";
import { Activity, Home, Moon, Sun } from "@/components/icons";

/**
 * "A Day with MyIntel": an example day, morning to night, as an open timeline.
 * Shows only what the fall sensors we offer now can do: morning updates, which room is in use, fall alerts, bedtime.
 * Spoken reminders, stove shutoff and the 24/7 help button belong to systems coming later (see git history before Dec 16, 2026).
 * Never say the sensors confirm medicine, meals or anything about health.
 */
type Phase = "morning" | "midday" | "afternoon" | "evening" | "night";
type Moment = { time: string; phase: Phase; icon: ComponentType<SVGProps<SVGSVGElement>>; title: string; says: string; help: string };

const moments: Moment[] = [
  { time: "8:00 AM", phase: "morning", icon: Sun, title: "Up and about", says: "Mom is up and moving.", help: "A simple morning update, so you know she is okay without having to call." },
  { time: "12:30 PM", phase: "midday", icon: Home, title: "Going about her day", says: "Mom is in the kitchen.", help: "See which room is in use. Your parent decides who can see this." },
  { time: "3:00 PM", phase: "afternoon", icon: Activity, title: "A fall in the living room", says: "Fall detected in the living room.", help: "You and the caregivers you chose get an alert on your phone, even if she cannot reach hers." },
  { time: "10:00 PM", phase: "night", icon: Moon, title: "Settled for the night", says: "Mom went to bed.", help: "Nothing to wear, nothing to charge and no cameras anywhere." },
];

export function DayWithMyIntel() {
  return <section aria-labelledby="day-with-title" className="day-section">
    <div className="container-x">
      <div className="max-w-3xl">
        <p className="eyebrow">An example day</p>
        <h2 id="day-with-title" className="story-title mt-4">A day with MyIntel.</h2>
        <p className="story-lead mt-4">Here is what an ordinary day could look like for your parent, and how family stays in the loop.</p>
      </div>

      <ol className="day-line" aria-label="An example day, from morning to night" tabIndex={0}>
        {moments.map(m => <li key={m.time} className={`day-stop day-${m.phase}`}>
          <span className="day-node" aria-hidden="true"><m.icon className="h-5 w-5" /></span>
          <p className="day-time"><time>{m.time}</time></p>
          <h3 className="day-title">{m.title}</h3>
          <p className="day-says"><span className="sr-only">Example update on your phone: </span>&ldquo;{m.says}&rdquo;</p>
          <p className="day-help">{m.help}</p>
        </li>)}
      </ol>
      <p className="day-swipe" aria-hidden="true">Swipe to see the whole day &rarr;</p>

      <p className="day-note">This is an example. What you see depends on the sensors in the home and how they are set up. Sensors notice movement, rest and falls in the rooms where they are placed. They do not diagnose any health condition, and no system can find every fall. Spoken reminders and a help button answered 24/7 are coming soon.</p>
    </div>
  </section>;
}

import type { ComponentType, SVGProps } from "react";
import { Bell, ClipboardCheck, DoorOpen, Footprints, Lightbulb, ShowerHead } from "@/components/icons";

/**
 * What someone can hire MyIntel for today. Austin confirmed this list Dec 28, 2026.
 * Every service here must be something we do now. Things we do not do yet go in comingSoon.
 * Prices are quoted per home, so do not add any here.
 *
 * Lead with the worry and what gets better. Families and older adults do not know which product they need,
 * so product names stay in `name` (footer and search engines) and `page.how` (one short paragraph).
 */
export type Service = {
  slug: string;
  /** Page address. Home safety visits already had a page, so it keeps its address. */
  href: string;
  /** Plain service name, for the footer, search engines and the small line above a page title. */
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** What a family member might say. Shown in quotes on the card. */
  worry: string;
  /** What gets better. The card headline. */
  outcome: string;
  short: string;
  /** Everything below fills /services/[slug]. Left out for services with their own page. */
  page?: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    body: string;
    signs: string[];
    better: { title: string; body: string }[];
    how: string;
    goodToKnow: string[];
    faqs: { q: string; a: string }[];
    guides: string[];
    /** Shows the current offer (site.offer). Only for services it covers. */
    offer?: boolean;
    /** Add a real job photo here when we have one, e.g. { src: "/photos/services/grab-bar.jpg", alt: "..." } */
    photo?: { src: string; alt: string };
  };
};

export const services: Service[] = [
  {
    slug: "home-safety-visits",
    href: "/assessments",
    name: "Home safety visits",
    icon: ClipboardCheck,
    worry: "I'm not sure what they need.",
    outcome: "Know what matters most, and what can wait.",
    short: "A licensed occupational therapist walks through the home with you and leaves you a simple plan. You decide what comes next.",
  },
  {
    slug: "fall-sensors",
    href: "/services/fall-sensors",
    name: "Fall sensors",
    icon: Bell,
    worry: "What if they fall and nobody knows?",
    outcome: "Family gets the alert, wherever you are.",
    short: "If a fall is detected, the people you choose hear about it on their phone. No cameras inside and nothing to wear.",
    page: {
      metaTitle: "Fall Sensors for Seniors in Denver, No Cameras",
      metaDescription: "Fall sensors set up in your parent's Denver area home. No cameras inside and nothing to wear or charge. If a fall is detected, the people you choose get an alert.",
      title: "A fall should not go unnoticed.",
      body: "If a fall is detected at home, the people you choose get an alert on their phone. You could be at work, asleep or three states away.",
      signs: ["They live alone, or spend long days alone", "They have had a fall or a close call", "They will not wear a help button", "You call just to make sure they are okay"],
      better: [
        { title: "Someone knows to help", body: "An alert goes to family, a neighbor or a caregiver, so someone can call or head over." },
        { title: "Fewer worried calls", body: "A simple morning update shows they are up and moving. Your calls can be about everything else." },
        { title: "Their day stays the same", body: "Nothing to wear, charge or remember, and nobody can see into the home." },
      ],
      how: "We put small sensors in the rooms where a fall is most likely, set up the alerts and show everyone how it works.",
      goodToKnow: [
        "Fall sensors work in the rooms where we set them up. No system can find every fall.",
        "Alerts go to the people you choose, not to 911. A help button answered 24/7 is coming soon.",
      ],
      faqs: [
        { q: "Do the sensors use cameras?", a: "No. They notice movement, not faces. Nobody can see into the home." },
        { q: "Who gets the alert?", a: "You and your parent choose together, and you can change it any time." },
        { q: "Is there a monthly cost?", a: "Yes, there is a monthly service. We quote each home, so call us and we will give you a price before you decide." },
      ],
      guides: ["medical-alert-vs-fall-sensors", "help-aging-parent-live-alone"],
      offer: true,
    },
  },
  {
    slug: "grab-bars",
    href: "/services/grab-bars",
    name: "Grab bar installation",
    icon: ShowerHead,
    worry: "I worry every time they shower.",
    outcome: "Feel steady in the bathroom again.",
    short: "Getting in, out, up and down is easier with something solid to hold, right where the hand reaches.",
    page: {
      metaTitle: "Grab Bar Installation in Denver",
      metaDescription: "Grab bars for showers, tubs, toilets and entries across metro Denver. Placed for the person who will use them and installed by insured professionals.",
      title: "Feel steady in the bathroom again.",
      body: "Stepping over a tub wall or getting up from the toilet should not take courage. We put solid support right where the hand reaches.",
      signs: ["They hold the towel bar or the sink for balance", "They have started to skip showers", "They are recovering from surgery", "The tub wall is high to step over"],
      better: [
        { title: "Getting in and out feels safer", body: "A steady hold for stepping in, turning around and stepping out." },
        { title: "Sitting and standing is easier", body: "Support for getting up, without pulling on something that could give way." },
        { title: "They keep their privacy", body: "Feeling steady can mean needing less help in the bathroom." },
      ],
      how: "We look at how they move, pick the right spots for grab bars and check the walls. Insured professionals put them in. We can add them at the front door or a step, too.",
      goodToKnow: [
        "Towel bars and suction cup handles are not made to hold a person's weight.",
        "Every wall is different. We check yours first and tell you what will work.",
      ],
      faqs: [
        { q: "Will it look like a hospital?", a: "It does not have to. Many styles look like a towel bar, and we help you pick one you like." },
        { q: "Can you work with a tile shower?", a: "Often, yes. It depends on the wall behind the tile, so we check that before we give you a price." },
        { q: "What does it cost?", a: "It depends on how many you need and the walls they go on. We give you a price before any work starts." },
      ],
      guides: ["home-safety-assessment", "medicare-home-safety-colorado"],
    },
  },
  {
    slug: "home-safety-proofing",
    href: "/services/home-safety-proofing",
    name: "Home safety-proofing",
    icon: Footprints,
    worry: "One slip could change everything.",
    outcome: "Surer steps all through the house.",
    short: "We take care of the slick, loose and wobbly spots. It is like baby-proofing, for the people who raised you.",
    page: {
      metaTitle: "Senior Home Safety-Proofing in Denver",
      metaDescription: "Like baby-proofing, for the people who raised you. Non-slip stair treads, tub and shower grip and rug grips for older adults across metro Denver.",
      title: "Like baby-proofing, for the people who raised you.",
      body: "The home they know by heart can get harder to move around in. We find the slick, loose and wobbly spots and take care of them.",
      signs: ["They hold on to walls or furniture to get around", "They have tripped on a rug or slipped on a step", "They are coming home after a hospital stay", "You want to plan ahead, before something happens"],
      better: [
        { title: "Stairs feel sure underfoot", body: "Better grip on every step, going up and coming down." },
        { title: "Wet floors are less slick", body: "A better footing in the tub and shower." },
        { title: "Nothing to trip over", body: "The rugs they love stay put, and the paths they walk every day are clear." },
        { title: "It still feels like home", body: "You approve how everything looks before we start." },
      ],
      how: "That can mean stair treads, non-slip tub surfaces, rug grips or moving a few things. We tell you which ones matter in this home, and you pick.",
      goodToKnow: [
        "These fixes lower the risk of a slip. They cannot prevent every fall.",
        "Not sure where to start? A home safety visit gives you a written plan first.",
      ],
      faqs: [
        { q: "Can you do just one or two things?", a: "Yes. Tell us what worries you most and we will start there." },
        { q: "What does it cost?", a: "It depends on the home. We give you a price first, and you decide what to do." },
      ],
      guides: ["home-safety-assessment", "signs-parent-needs-help-at-home"],
    },
  },
  {
    slug: "safety-lighting",
    href: "/services/safety-lighting",
    name: "Motion and night lighting",
    icon: Lightbulb,
    worry: "They get up in the dark.",
    outcome: "A lit way there and back, all night.",
    short: "No more feeling around for a switch on the way to the bathroom or down the stairs.",
    page: {
      metaTitle: "Motion and Night Lighting for Seniors in Denver",
      metaDescription: "Lights that turn on by themselves for hallways, stairs, bathrooms and entries. Motion and night lighting for older adults across metro Denver.",
      title: "No more walking in the dark.",
      body: "A trip to the bathroom at 2 AM should not be risky. We make sure there is light along the way, with no switch to find.",
      signs: ["They get up at night", "The stairs or hallway are dark", "Their eyesight is changing", "You want one simple thing to start with"],
      better: [
        { title: "Safer trips at night", body: "A soft path of light from the bed to the bathroom and back." },
        { title: "Every step is easy to see", body: "Light on the stairs when someone comes near." },
        { title: "Coming home is easier", body: "A bright doorway for keys, steps and visitors." },
      ],
      how: "We set up soft lights that turn on when someone gets up and turn off by themselves after. They are plug-in or battery lights, so there is no new wiring.",
      goodToKnow: [
        "If a job needs new wiring, we will tell you, because that takes a licensed electrician.",
        "Some lights use batteries. We plan with you who will change them, so nobody has to climb on a chair.",
      ],
      faqs: [
        { q: "Will the lights wake people up?", a: "They are soft and sit low, so there is enough light to walk by without lighting up the whole room." },
        { q: "What does it cost?", a: "It depends on how many lights you need. We give you a price before we start." },
      ],
      guides: ["home-safety-assessment", "help-aging-parent-live-alone"],
    },
  },
  {
    slug: "smart-home",
    href: "/services/smart-home",
    name: "Smart home setup",
    icon: DoorOpen,
    worry: "They rush to get the door.",
    outcome: "Let the right people in, without the rush.",
    short: "They can see who is there from their chair, and family or a caregiver can get in without a hidden key.",
    page: {
      metaTitle: "Smart Home Setup for Seniors in Denver",
      metaDescription: "Video doorbells, smart locks and leak sensors chosen, set up and explained for older adults and their families across metro Denver.",
      title: "Let the right people in, without the rush.",
      body: "Hurrying to the door is an easy way to trip. We make it simple to see who is there and let family and caregivers in.",
      signs: ["It takes them a while to get to the door", "Family or caregivers need a way in", "There is a key hidden outside", "Strangers at the door make them uneasy"],
      better: [
        { title: "No hurry to answer", body: "They can see who is there and talk to them without getting up. Family can help answer, if they want that." },
        { title: "Help can get in", body: "Each person can have their own code for the door, and you can turn it off any time." },
        { title: "You hear about a leak sooner", body: "Get an alert on your phone if a sink, toilet or water heater starts to leak." },
        { title: "No tech headaches", body: "We set it all up, go at your pace and pick up the phone when you have a question later." },
      ],
      how: "We set up video doorbells, door locks with codes and water leak sensors. We only suggest what would make a day easier or safer.",
      goodToKnow: [
        "A video doorbell only sees outside. We do not put cameras inside the home.",
        "Most of these need home internet. We check that before you buy anything.",
      ],
      faqs: [
        { q: "Do they need to be good with technology?", a: "No. We set everything up and keep it simple. If they can use a phone, they can use these." },
        { q: "What does it cost?", a: "It depends on what you pick. We give you a price first, and we tell you if a product has its own monthly fee." },
      ],
      guides: ["help-aging-parent-live-alone", "signs-parent-needs-help-at-home"],
    },
  },
];

/** The bigger system we do not offer yet. Never name the maker. Always shown with "coming soon". */
export const comingSoon = {
  name: "Full home protection",
  body: "Someone ready to help, day and night, and family who always knows how the day is going.",
  points: [
    { title: "Help answers at any hour", body: "Press a button and a trained person at a 24/7 emergency response center talks with you, sends help and calls your family." },
    { title: "You know they are doing okay", body: "See how daily life is going, like getting up, time in the kitchen, bathroom visits and sleep." },
    { title: "You hear when something changes", body: "Get a heads up when their day looks different from usual, so you can check in." },
  ],
};

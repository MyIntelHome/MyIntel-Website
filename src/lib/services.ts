import type { ComponentType, SVGProps } from "react";
import { Bell, ClipboardCheck, DoorOpen, Footprints, GrabBar, Lightbulb } from "@/components/icons";

/**
 * What someone can hire MyIntel for today. Austin confirmed this list Dec 28, 2026.
 * Every service here must be something we do now. Things we do not do yet go in comingSoon.
 * Prices are quoted per home, so do not add any here.
 */
export type Service = {
  slug: string;
  /** Page address. Home safety visits already had a page, so it keeps its address. */
  href: string;
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  short: string;
  /** Everything below fills /services/[slug]. Left out for services with their own page. */
  page?: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    body: string;
    includesTitle: string;
    includes: { title: string; body: string }[];
    goodFor: string[];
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
    short: "A licensed occupational therapist walks through the home with you, points out fall risks and leaves you with a written plan.",
  },
  {
    slug: "fall-sensors",
    href: "/services/fall-sensors",
    name: "Fall sensors",
    icon: Bell,
    short: "Small room sensors that send family an alert if there is a fall. No cameras inside and nothing to wear.",
    page: {
      metaTitle: "Fall Sensors for Seniors in Denver, No Cameras",
      metaDescription: "Fall sensors set up in your parent's Denver area home. No cameras inside and nothing to wear or charge. If a fall is detected, the people you choose get an alert.",
      title: "Know if they fall, even when you are not there.",
      body: "Small sensors sit in the rooms that matter most. If one detects a fall, the family members or caregivers you choose get an alert on their phone.",
      includesTitle: "What you get.",
      includes: [
        { title: "Sensors in the right rooms", body: "We help you choose the rooms where a fall is most likely, then set the sensors up for you." },
        { title: "Alerts to people you pick", body: "Family, a neighbor or a caregiver. You decide together, and you can change it any time." },
        { title: "A simple morning update", body: "See that your person is up and moving, without having to call and check." },
        { title: "Help after setup", body: "We show everyone how it works, and we are a phone call away if something is not right." },
      ],
      goodFor: ["Someone who lives alone", "Someone who has had a fall or a close call", "Someone who will not wear a button", "Family who live across town or across the country"],
      goodToKnow: [
        "Fall sensors work in the rooms where we set them up. No system can find every fall.",
        "Alerts go to the people you choose, not to 911. A help button answered 24/7 is coming soon.",
      ],
      faqs: [
        { q: "Do the sensors use cameras?", a: "No. They notice movement, not faces. Nobody can see into the home." },
        { q: "Does my parent have to wear or charge anything?", a: "No. The sensors sit in the room and work on their own." },
        { q: "Is there a monthly cost?", a: "Yes, there is a monthly service. We quote each home, so call us and we will give you a price before you decide." },
      ],
      guides: ["medical-alert-vs-fall-sensors", "help-aging-parent-live-alone"],
      offer: true,
    },
  },
  {
    slug: "home-safety-proofing",
    href: "/services/home-safety-proofing",
    name: "Home safety-proofing",
    icon: Footprints,
    short: "Like baby-proofing, for the people who raised you. Non-slip stairs, grippy tubs and rugs that stay put.",
    page: {
      metaTitle: "Senior Home Safety-Proofing in Denver",
      metaDescription: "Like baby-proofing, for the people who raised you. Non-slip stair treads, tub and shower grip and rug grips for older adults across metro Denver.",
      title: "Like baby-proofing, for the people who raised you.",
      body: "Small fixes make a home easier to move around in. We go room by room and take care of the slick, loose and wobbly spots, without making it look like a hospital.",
      includesTitle: "What we take care of.",
      includes: [
        { title: "Stairs with grip", body: "Non-slip treads so each step feels sure underfoot." },
        { title: "Tubs and showers that are less slick", body: "Non-slip coatings or strips on the surfaces that get wet." },
        { title: "Rugs that stay put", body: "Grips under the rugs you want to keep, so the edges do not slide or curl." },
        { title: "Clear paths", body: "We point out cords, clutter and furniture that get in the way, and help you find a better spot." },
      ],
      goodFor: ["Homes with stairs or hard floors", "Bathrooms with a tub to step over", "Someone coming home after a hospital stay", "Anyone who wants to plan ahead"],
      goodToKnow: [
        "These fixes lower the risk of a slip. They cannot prevent every fall.",
        "Not sure what the home needs? Start with a home safety visit and get a written plan first.",
      ],
      faqs: [
        { q: "Will it change how the home looks?", a: "Not much. We talk through colors and styles with you, and you approve everything before we start." },
        { q: "Can you do just one or two things?", a: "Yes. Tell us what worries you most and we will start there." },
        { q: "What does it cost?", a: "It depends on the home. We give you a price first, and you decide what to do." },
      ],
      guides: ["home-safety-assessment", "signs-parent-needs-help-at-home"],
    },
  },
  {
    slug: "grab-bars",
    href: "/services/grab-bars",
    name: "Grab bar installation",
    icon: GrabBar,
    short: "Solid grab bars by the shower, tub and toilet, placed where your hand already reaches.",
    page: {
      metaTitle: "Grab Bar Installation in Denver",
      metaDescription: "Grab bars for showers, tubs, toilets and entries across metro Denver. Placed for the person who will use them and installed by insured professionals.",
      title: "Something solid to hold on to.",
      body: "A grab bar only helps if it is in the right place and it holds. We place each one for the person who will use it, and insured professionals put it in.",
      includesTitle: "Where they help most.",
      includes: [
        { title: "Showers and tubs", body: "A steady hold for stepping in, standing up and turning around." },
        { title: "Next to the toilet", body: "Support for sitting down and getting back up." },
        { title: "Entries and steps", body: "Something to hold at the front door, the garage step or a step down into a room." },
        { title: "Finishes that fit your home", body: "Many styles look like a towel bar. We help you pick one you like." },
      ],
      goodFor: ["Someone who holds the towel bar or the sink for balance", "Someone who has started to skip showers", "Anyone recovering from surgery", "Homes with a high tub wall"],
      goodToKnow: [
        "Towel bars and suction cup handles are not made to hold a person's weight.",
        "Every wall is different. We check yours first and tell you what will work.",
      ],
      faqs: [
        { q: "How do you decide where they go?", a: "We look at how the person moves in the space and where their hand reaches. An occupational therapist can also set the spots during a home safety visit." },
        { q: "Can you put grab bars in a tile shower?", a: "Often, yes. It depends on the wall behind the tile, so we check that before we give you a price." },
        { q: "What does it cost?", a: "It depends on how many you need and the walls they go on. We give you a price before any work starts." },
      ],
      guides: ["home-safety-assessment", "medicare-home-safety-colorado"],
    },
  },
  {
    slug: "safety-lighting",
    href: "/services/safety-lighting",
    name: "Motion and night lighting",
    icon: Lightbulb,
    short: "Soft lights that come on by themselves on the way to the bathroom, on the stairs and at the door.",
    page: {
      metaTitle: "Motion and Night Lighting for Seniors in Denver",
      metaDescription: "Lights that turn on by themselves for hallways, stairs, bathrooms and entries. Motion and night lighting for older adults across metro Denver.",
      title: "A lit path, day or night.",
      body: "Getting up in the dark is one of the easiest things to make safer. We set up lights that turn on when someone gets up and turn off by themselves after.",
      includesTitle: "Where we add light.",
      includes: [
        { title: "Bed to bathroom", body: "A soft path of light at night, with no switch to find." },
        { title: "Stairs", body: "Light on the steps when someone comes near, at the top and the bottom." },
        { title: "Hallways and closets", body: "Lights that come on when someone walks in." },
        { title: "Porch and entry", body: "A bright doorway for keys, steps and visitors." },
      ],
      goodFor: ["Someone who gets up at night", "Homes with dark stairs or long halls", "Anyone whose eyesight is changing", "Anyone who wants one simple fix to start with"],
      goodToKnow: [
        "We use plug-in and battery lights, so there is no new wiring.",
        "If a job needs new wiring, we will tell you, because that takes a licensed electrician.",
      ],
      faqs: [
        { q: "Will the lights wake people up?", a: "They are soft and sit low, so there is enough light to walk by without lighting up the whole room." },
        { q: "Who changes the batteries?", a: "We talk through that with you before we set anything up, so nobody has to climb on a chair to do it." },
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
    short: "Video doorbells, door locks with codes and water leak sensors, set up for you and explained in plain words.",
    page: {
      metaTitle: "Smart Home Setup for Seniors in Denver",
      metaDescription: "Video doorbells, smart locks and leak sensors chosen, set up and explained for older adults and their families across metro Denver.",
      title: "The helpful parts of a smart home, without the headache.",
      body: "We only suggest things that make a day easier or safer. We set them up, connect them and show you how they work, in plain words.",
      includesTitle: "What we set up.",
      includes: [
        { title: "Video doorbells", body: "See who is at the door and talk to them without getting up. Family can answer too, if you want them to." },
        { title: "Door locks with codes", body: "No keys to lose. A caregiver can have their own code, and you can turn it off any time." },
        { title: "Water leak sensors", body: "Get an alert on your phone if a sink, toilet or water heater starts to leak." },
        { title: "A lesson that sticks", body: "We go at your pace, and you can call us when you have a question later." },
      ],
      goodFor: ["Someone who has trouble getting to the door quickly", "Families who need to let caregivers in", "Anyone tired of hiding a key outside", "People who want help with setup, not another manual"],
      goodToKnow: [
        "A video doorbell only sees outside. We do not put cameras inside the home.",
        "Most of these need home internet. We check that before you buy anything.",
      ],
      faqs: [
        { q: "Do I need to be good with technology?", a: "No. We set everything up and keep it simple. If you can use a phone, you can use these." },
        { q: "Can family see who is at the door?", a: "Only if you want them to. You choose who has access." },
        { q: "What does it cost?", a: "It depends on what you pick. We give you a price first, and we tell you if a product has its own monthly fee." },
      ],
      guides: ["help-aging-parent-live-alone", "signs-parent-needs-help-at-home"],
    },
  },
];

/** The bigger system we do not offer yet. Never name the maker. Always shown with "coming soon". */
export const comingSoon = {
  name: "Full home protection",
  body: "One system for the whole home, with trained people ready to answer day and night.",
  points: [
    { title: "A 24/7 emergency response center", body: "Press a help button and a trained person answers, talks with you, sends help and calls your family." },
    { title: "A picture of the whole day", body: "Family can see how daily life is going, like getting up, time in the kitchen, bathroom visits and sleep." },
    { title: "A heads up when something changes", body: "The system learns a usual day, and lets you know when things look different." },
  ],
};

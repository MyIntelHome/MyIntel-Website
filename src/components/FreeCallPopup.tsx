"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType, type FormEvent, type SVGProps } from "react";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import { site } from "@/lib/site";
import { Activity, ArrowRight, Check, ClipboardCheck, Close, Heart, Home, MapPin, Phone, PersonStanding, Shield, Stethoscope, Users } from "@/components/icons";

/**
 * "Free call" pop-up: a short question flow that ends in a call request.
 * Leads go to the same HomeCheck inbox as the contact form (type "contact"), with the answers in the message.
 *
 * When it opens:
 * - right away for links with ?call=1 (myintelhome.com/start redirects here, for mailers and QR codes)
 * - when someone clicks any link to #free-call
 * - on its own, once, on the pages in AUTO_PATHS: after 30 seconds, after reading most of the page,
 *   or when a desktop visitor moves to leave. Guides are left out on purpose (search visitors).
 * Closing it snoozes the automatic opening for 14 days. Sending a request stops it for good.
 */

// A real offer only. Example: "Founding families save 20% on sensors". Leave null for none.
const OFFER: string | null = "25% off setup, sensors and monthly service";

const AUTO_PATHS = ["/", "/families", "/assessments", "/about", "/faq", "/service-area"];
const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;
const STORE_KEY = "myintel.freecall.v1";
const SOURCE_KEY = "myintel.source.v1";

type Who = "mother" | "father" | "both" | "myself" | "someone";
type Step = "who" | "why" | "zip" | "contact" | "done";
type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const whoOptions: { id: Who; label: string; icon: Icon }[] = [
  { id: "mother", label: "My mother", icon: Heart },
  { id: "father", label: "My father", icon: PersonStanding },
  { id: "both", label: "Both parents", icon: Users },
  { id: "myself", label: "Myself", icon: Home },
  { id: "someone", label: "Someone else", icon: Shield },
];

const whyOptions = (self: boolean): { label: string; icon: Icon }[] => [
  { label: self ? "I had a fall" : "A recent fall", icon: Activity },
  { label: self ? "My health has changed" : "Health or memory changes", icon: Stethoscope },
  { label: self ? "I live alone" : "They live alone", icon: Home },
  { label: self ? "My family worries about me" : "It's hard to tell how they're doing", icon: Phone },
  { label: "Just planning ahead", icon: ClipboardCheck },
];

const progress: Record<Step, number> = { who: 18, why: 42, zip: 64, contact: 86, done: 100 };

// Soft check only: it changes the wording, it never turns anyone away.
const metroZip = (zip: string) => /^80[0-3]\d\d$/.test(zip) || ["80401", "80403", "80439", "80465", "80501", "80502", "80503", "80504", "80516", "80601", "80602", "80603", "80640"].includes(zip);

function readStore(): { snoozedAt?: number; sent?: boolean } {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); } catch { return {}; }
}
function writeStore(value: { snoozedAt?: number; sent?: boolean }) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify({ ...readStore(), ...value })); } catch {}
}

export function FreeCallPopup() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const keyRef = useRef({ payload: "", key: "" });
  const [step, setStep] = useState<Step>("who");
  const [who, setWho] = useState<Who | null>(null);
  const [why, setWhy] = useState("");
  const [zip, setZip] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [firstName, setFirstName] = useState("");
  const self = who === "myself";

  const open = useCallback((how: string) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    try { sessionStorage.setItem(STORE_KEY, "shown"); } catch {}
    dialog.showModal();
    track("Free call opened", { how });
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  // Remember where a visitor came from (mailer, email, ads) for the lead note.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const source = ["utm_source", "utm_medium", "utm_campaign"].map(k => params.get(k) && `${k}=${params.get(k)}`).filter(Boolean).join(" ");
    try { if (source) sessionStorage.setItem(SOURCE_KEY, source); } catch {}
    if (params.get("call") === "1") {
      params.delete("call");
      const rest = params.toString();
      window.history.replaceState(null, "", window.location.pathname + (rest ? `?${rest}` : "") + window.location.hash);
      open("link");
    }
  }, [pathname, open]);

  // Any link to #free-call opens the pop-up.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href$="#free-call"]');
      if (!link) return;
      e.preventDefault();
      open("button");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open]);

  // Automatic opening, once per visit, on the main family pages only.
  useEffect(() => {
    if (!AUTO_PATHS.includes(pathname)) return;
    const stored = readStore();
    if (stored.sent || (stored.snoozedAt && Date.now() - stored.snoozedAt < SNOOZE_MS)) return;
    try { if (sessionStorage.getItem(STORE_KEY)) return; } catch {}
    let done = false;
    const fire = (how: string) => {
      if (done) return;
      done = true;
      cleanup();
      // Check again: it may have been opened, closed or sent since this page loaded.
      const now = readStore();
      try { if (sessionStorage.getItem(STORE_KEY)) return; } catch {}
      if (now.sent || (now.snoozedAt && Date.now() - now.snoozedAt < SNOOZE_MS)) return;
      open(how);
    };
    const timer = window.setTimeout(() => fire("timer"), 30000);
    // Ignore scrolling for the first few seconds: page changes can carry over the old scroll position.
    const armedAt = Date.now() + 4000;
    const onScroll = () => {
      if (Date.now() < armedAt) return;
      const h = document.documentElement;
      if (h.scrollTop + window.innerHeight > h.scrollHeight * 0.6) fire("scroll");
    };
    const onLeave = (e: MouseEvent) => { if (Date.now() >= armedAt && e.clientY <= 0 && !e.relatedTarget) fire("exit"); };
    const fine = window.matchMedia("(pointer: fine)").matches;
    window.addEventListener("scroll", onScroll, { passive: true });
    if (fine) document.documentElement.addEventListener("mouseleave", onLeave);
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    }
    return cleanup;
  }, [pathname, open]);

  function onClosed() {
    if (step !== "done") writeStore({ snoozedAt: Date.now() });
    track("Free call closed", { step });
    // Start fresh next time, unless they already sent a request.
    if (step === "done") return;
    setError("");
  }

  function pickWho(value: Who) { setWho(value); setStep("why"); track("Free call step", { step: "why" }); }
  function pickWhy(value: string) { setWhy(value); setStep("zip"); track("Free call step", { step: "zip" }); }
  function submitZip(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = String(new FormData(e.currentTarget).get("zip") || "").trim();
    if (value && !/^\d{5}$/.test(value)) { setError("Please use a 5-digit ZIP code, or skip this step."); return; }
    setError(""); setZip(value); setStep("contact"); track("Free call step", { step: "contact" });
  }
  function back() {
    setError("");
    setStep(step === "contact" ? "zip" : step === "zip" ? "why" : "who");
  }

  async function submitContact(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget, values = new FormData(form);
    const value = (key: string) => String(values.get(key) || "").trim();
    const focus = (name: string) => requestAnimationFrame(() => form.querySelector<HTMLInputElement>(`[name="${name}"]`)?.focus());
    const digits = value("phone").replace(/\D/g, "").length;
    setError("");
    if (!/^[+()\d .-]+$/.test(value("phone")) || digits < 10 || digits > 15) { setError("Please check your phone number. Include the area code."); focus("phone"); return; }
    const updates = values.get("updates") === "on";
    if (updates && !value("email")) { setError("Add your email so we can send you updates, or uncheck that box."); focus("email"); return; }
    let source = "";
    try { source = sessionStorage.getItem(SOURCE_KEY) || ""; } catch {}
    const whoLabel = whoOptions.find(o => o.id === who)?.label || "Not given";
    const message = [
      "Free call request (website pop-up)",
      `Looking out for: ${whoLabel}`,
      `Why now: ${why || "Not given"}`,
      `${self ? "Their" : "Parent's"} ZIP: ${zip || "Not given"}${zip ? (metroZip(zip) ? " (Denver metro)" : " (may be outside our area)") : ""}`,
      `Best time to call: ${value("time") || "Any time"}`,
      `Email tips and updates: ${updates ? "Yes" : "No"}`,
      `Came from: ${source || "website"} | page ${pathname}`,
    ].join("\n");
    const payload = {
      type: "contact" as const,
      name: value("name"),
      email: value("email"),
      phone: value("phone"),
      message,
      contactConsent: values.get("contactConsent") === "on",
      website: value("website"),
      relationship: self ? "myself" : who === "someone" ? "someone_else" : "parent_or_relative",
      postalCode: zip,
    };
    const fingerprint = JSON.stringify(payload);
    if (keyRef.current.payload !== fingerprint) keyRef.current = { payload: fingerprint, key: crypto.randomUUID() };
    setBusy(true);
    try {
      if (!site.websiteInquiryUrl) throw Error("unavailable");
      const response = await fetch(site.websiteInquiryUrl, { method: "POST", credentials: "omit", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, idempotencyKey: keyRef.current.key }), signal: AbortSignal.timeout(25000) });
      if (!response.ok || (await response.json()).ok !== true) throw Error("unavailable");
      setFirstName(value("name").split(/\s+/)[0] || "");
      writeStore({ sent: true });
      setStep("done");
      track("Free call requested", { who: who || "", why });
    } catch {
      setError("Your request could not be sent. Please try again, or call us.");
      requestAnimationFrame(() => errorRef.current?.focus());
    } finally { setBusy(false); }
  }

  const inArea = zip ? metroZip(zip) : null;
  const errorBox = error && <div className="fc-error"><p ref={errorRef} role="alert" tabIndex={-1}>{error}</p><a href={site.phoneHref}>Call {site.phone}</a></div>;

  return <dialog ref={dialogRef} className="fc-dialog" aria-labelledby="fc-title" onClose={onClosed} onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div className="fc-panel">
      <div className="fc-top">
        <div className="fc-bar" aria-hidden="true"><span style={{ width: `${progress[step]}%` }} /></div>
        <button type="button" className="fc-close" onClick={close} aria-label="Close"><Close className="h-5 w-5" /></button>
      </div>

      {step === "who" && <>
        <p className="eyebrow fc-eyebrow">Free call with MyIntel</p>
        <h2 id="fc-title" className="fc-title">Worried about a parent living on their own?</h2>
        <p className="fc-lead">Answer three quick questions and we will call you to talk it through. Free, with no obligation.</p>
        {OFFER && <p className="fc-offer">{OFFER}</p>}
        <p className="fc-question">Who are you looking out for?</p>
        <ul className="fc-options">{whoOptions.map(o => <li key={o.id}><button type="button" className="fc-option" onClick={() => pickWho(o.id)}><span className="fc-option-icon" aria-hidden="true"><o.icon className="h-6 w-6" /></span><span>{o.label}</span><ArrowRight className="fc-option-arrow h-5 w-5" aria-hidden="true" /></button></li>)}</ul>
        <p className="fc-aside">Run a home care company? <a href="/partners#partnership-contact" onClick={close}>Talk with us here</a>.</p>
      </>}

      {step === "why" && <>
        <h2 id="fc-title" className="fc-title">What has you thinking about this now?</h2>
        <ul className="fc-options">{whyOptions(self).map(o => <li key={o.label}><button type="button" className="fc-option" onClick={() => pickWhy(o.label)}><span className="fc-option-icon" aria-hidden="true"><o.icon className="h-6 w-6" /></span><span>{o.label}</span><ArrowRight className="fc-option-arrow h-5 w-5" aria-hidden="true" /></button></li>)}</ul>
        <button type="button" className="fc-back" onClick={back}>Back</button>
      </>}

      {step === "zip" && <form onSubmit={submitZip} noValidate>
        <span className="fc-badge" aria-hidden="true"><MapPin className="h-7 w-7" /></span>
        <h2 id="fc-title" className="fc-title">{self ? "Where do you live?" : "Where do they live?"}</h2>
        <p className="fc-lead">We visit homes across the Denver metro area.</p>
        {errorBox}
        <div className="fc-field"><label htmlFor="fc-zip">ZIP code</label><input id="fc-zip" name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} defaultValue={zip} autoFocus /></div>
        <button type="submit" className="btn-primary fc-submit">Continue</button>
        <div className="fc-row"><button type="button" className="fc-back" onClick={back}>Back</button><button type="button" className="fc-back" onClick={() => { setError(""); setZip(""); setStep("contact"); }}>Skip</button></div>
      </form>}

      {step === "contact" && <form onSubmit={submitContact} aria-busy={busy}>
        <h2 id="fc-title" className="fc-title">{inArea === true ? "Good news. That looks like it's in our area." : inArea === false ? "That may be outside our area, but let's talk." : "Let's talk it through."}</h2>
        <p className="fc-lead">Leave your number and we will call you within one business day. We will talk about {self ? "your" : "their"} home, the rooms that matter most and whether fall sensors would help.</p>
        <ul className="fc-perks">
          <li><Check className="h-5 w-5" aria-hidden="true" />A free, no-pressure phone call</li>
          <li><Check className="h-5 w-5" aria-hidden="true" />A local Denver team</li>
          <li><Check className="h-5 w-5" aria-hidden="true" />Fall sensors with no cameras</li>
          {OFFER && <li><Check className="h-5 w-5" aria-hidden="true" />{OFFER}</li>}
        </ul>
        {errorBox}
        <fieldset disabled={busy} className="fc-fields">
          <div className="fc-field"><label htmlFor="fc-name">Your name</label><input id="fc-name" name="name" required autoComplete="name" maxLength={100} /></div>
          <div className="fc-field"><label htmlFor="fc-phone">Phone</label><input id="fc-phone" name="phone" type="tel" required autoComplete="tel" maxLength={30} /></div>
          <div className="fc-field"><label htmlFor="fc-email">Email (optional)</label><input id="fc-email" name="email" type="email" autoComplete="email" maxLength={254} /></div>
          <fieldset className="fc-times"><legend>Best time to call</legend>
            {["Morning", "Afternoon", "Evening"].map(t => <label key={t}><input type="radio" name="time" value={t} /><span>{t}</span></label>)}
          </fieldset>
          <div className="fc-trap" aria-hidden="true"><label htmlFor="fc-website">Leave this blank</label><input id="fc-website" name="website" tabIndex={-1} autoComplete="off" maxLength={200} /></div>
          <label className="fc-check"><input name="contactConsent" type="checkbox" required /><span>Yes, MyIntel may call or email me about this request.</span></label>
          <label className="fc-check"><input name="updates" type="checkbox" /><span>Also send me occasional tips and news by email. I can unsubscribe anytime.</span></label>
          <button type="submit" className="btn-primary fc-submit">{busy ? "Sending..." : "Request my free call"}</button>
        </fieldset>
        <div className="fc-row"><button type="button" className="fc-back" onClick={back}>Back</button></div>
        <p className="fc-fine">We do not sell your personal data. See our <a href="/privacy">privacy page</a>.</p>
      </form>}

      {step === "done" && <div role="status">
        <span className="fc-badge" aria-hidden="true"><Check className="h-7 w-7" /></span>
        <h2 id="fc-title" className="fc-title">Thanks{firstName ? `, ${firstName}` : ""}. We will call you soon.</h2>
        <p className="fc-lead">Expect a call within one business day. Would you rather choose the time? Book a 30-minute video call instead.</p>
        <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary fc-submit" onClick={() => track("Booking opened", { from: "free call" })}>Pick a time</a>
        <p className="fc-aside">While you wait, you can also <a href={site.homeCheckUrl}>start the free home check</a>.</p>
        <div className="fc-row"><button type="button" className="fc-back" onClick={close}>Close</button></div>
      </div>}
    </div>
  </dialog>;
}

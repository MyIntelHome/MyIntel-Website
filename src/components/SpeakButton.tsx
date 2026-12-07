"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Speaker, Stop } from "@/components/icons";

const EVENT = "myintel-speak";

/** Reads an example reminder aloud with the browser's own voice. Never autoplays; hidden where speech is not supported. */
export function SpeakButton({ text, label }: { text: string; label: string }) {
  const id = useId();
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    // Only one reminder plays at a time: reset this button when another one starts.
    const onOther = (e: Event) => { if ((e as CustomEvent<string>).detail !== id) setSpeaking(false); };
    window.addEventListener(EVENT, onOther);
    return () => window.removeEventListener(EVENT, onOther);
  }, [id]);

  // Stop our own speech if the section unmounts mid-reminder.
  const speakingRef = useRef(false);
  speakingRef.current = speaking;
  useEffect(() => () => { if (speakingRef.current) window.speechSynthesis.cancel(); }, []);

  if (!supported) return null;

  function toggle() {
    const synth = window.speechSynthesis;
    synth.cancel();
    if (speaking) { setSpeaking(false); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.9;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));
    setSpeaking(true);
    synth.speak(u);
  }

  return <button type="button" onClick={toggle} className="day-listen" aria-pressed={speaking} aria-label={speaking ? `Stop the ${label} example` : `Hear the ${label} example`}>
    {speaking ? <Stop className="h-5 w-5" /> : <Speaker className="h-5 w-5" />}
    <span aria-hidden="true">{speaking ? "Stop" : "Hear it"}</span>
  </button>;
}

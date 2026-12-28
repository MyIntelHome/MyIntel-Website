import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { videoTranscript } from "@/lib/videoTranscript";

const src = "/video/how-myintel-works.mp4", poster = "/video/how-myintel-works.jpg";

/** Austin's explainer video. Captions are part of the picture, and the full words are in the transcript below it. */
export function VideoSection() {
  return <section className="story-section" aria-labelledby="video-title">
    <JsonLd data={{ "@context": "https://schema.org", "@type": "VideoObject", name: "How aging in place with MyIntel works", description: "Austin Gough, founder of MyIntel, explains home safety visits, fall sensors and what a day looks like for a family.", thumbnailUrl: `${site.url}${poster}`, contentUrl: `${site.url}${src}`, uploadDate: "2026-12-28", duration: "PT3M19S", transcript: videoTranscript.join(" ") }} />
    <div className="container-x">
      <div className="max-w-3xl"><p className="eyebrow">See how it works</p><h2 id="video-title" className="story-title mt-4">Meet June and her son Sam.</h2><p className="story-lead mt-4">Our founder, Austin, shows you what a visit looks like and how a safer home helps the whole family. It takes about three minutes.</p></div>
      <video className="video-frame mt-8" controls preload="none" playsInline poster={poster} width={1280} height={720}><source src={src} type="video/mp4" />Your browser cannot play this video. The full text is below.</video>
      <p className="mt-4 text-base leading-relaxed text-clay">This video uses sample alerts. Medicine reminders, bathroom alerts and the small wearable shown are coming soon.</p>
      <details className="video-text"><summary>Read the video instead</summary>{videoTranscript.map(p => <p key={p}>{p}</p>)}</details>
    </div>
  </section>;
}

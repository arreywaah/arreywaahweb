import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { PageHeader } from "@/components/PageHeader";
import { work } from "@/lib/data";
import { ytId } from "@/lib/youtube";
import { YouTube } from "@/components/YouTube";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Music videos, brand films, trailers, documentaries, event films and digital ads by Arrey Waah for Zee, Shemaroo, B4U, FRND App, BigRock and more.",
};

// tones cycle across posters
const tones = ["red", "yellow", "ink", "yellow", "ink", "red", "yellow"] as const;

type Item = (typeof work.items)[number];

// "Trailer", "Promo", "Channel promo" get their own section
const isPromo = (w: Item) => /promo|trailer/i.test(w.kind);
const promos = work.items.filter(isPromo);
const rest = work.items.filter((w) => !isPromo(w));

function Posters({ items }: { items: Item[] }) {
  return (
    <ul className="posters">
      {items.map((w, i) => {
        const id = ytId(w.url);
        const ig = w.url.match(/instagram\.com\/(?:tv|p|reel)\/([\w-]+)/)?.[1];
        return (
          <li key={w.url} className={`poster poster-${tones[i % tones.length]} reveal`}>
            {id && <YouTube className="poster-video" id={id} title={w.title} href={w.embed === false ? w.url : undefined} />}
            {ig && (
              <iframe
                className="poster-video poster-ig"
                src={`https://www.instagram.com/p/${ig}/embed/`}
                title={w.title}
                loading="lazy"
                allow="encrypted-media; fullscreen"
              />
            )}
            <a href={w.url} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${w.title} (opens in new tab)`}>
              <span className="poster-top">
                <span className="tag">{w.kind}</span>
                <span className="poster-client">{w.client}</span>
              </span>
              <span className="display poster-title">{w.title}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function OurWork() {
  return (
    <>
      <PageHeader title="Our work">{work.intro}</PageHeader>
      <section className="wrap" style={{ paddingBottom: "clamp(80px, 11vw, 160px)" }}>
        <h2 className="display d-md reveal" style={{ marginBottom: 32 }}>Promos &amp; trailers</h2>
        <Posters items={promos} />
        <h2 className="display d-md reveal" style={{ margin: "clamp(64px, 8vw, 120px) 0 32px" }}>More work</h2>
        <Posters items={rest} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 56 }}>
          {Object.values(work.profiles).map((p) => (
            <a key={p.url} className="btn btn-ghost" href={p.url} target="_blank" rel="noopener noreferrer">
              {p.label}
            </a>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}

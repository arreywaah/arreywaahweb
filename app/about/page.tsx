import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { PageHeader } from "@/components/PageHeader";
import { ScrollTilt } from "@/components/ui/container-scroll-animation";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { company, founder } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Arrey Waah Entertainment: human storytelling, cinematic craft and AI-powered possibilities. A note from founder Prasad Balan Thekil on seeing the magic in little things.",
};

export default function About() {
  return (
    <>
      <PageHeader title="About us">{company.about.mantra}</PageHeader>

      <section className="wrap" style={{ paddingBottom: "clamp(80px, 11vw, 160px)" }}>
        <ScrollTilt>
        <div className="ab-bento">
          <div className="panel panel-red ab-tile ab-a reveal">
            <p className="ab-tag">Founder’s note</p>
            <p className="ab-big">{company.about.note[0]}</p>
          </div>
          <div className="panel panel-ink ab-tile ab-photo ab-b reveal">
            <ProfilePhoto member={founder} sizes="(min-width: 900px) 40vw, 100vw" />
            <div className="ab-photo-info">
              <p className="ab-tag">Founder</p>
              <h2 className="display">{founder.name}</h2>
              <p>{founder.role}</p>
            </div>
          </div>
          <div className="panel panel-ink ab-tile ab-c reveal">
            <p className="ab-mid">{company.about.note[1]}</p>
          </div>
          <div className="panel panel-yellow ab-tile ab-d reveal">
            <p className="ab-mid">{company.about.note[2]}</p>
          </div>
          <div className="panel panel-ink ab-tile ab-e reveal">
            <p className="ab-big">{company.about.note[3]}</p>
            <p className="ab-tag">{founder.name}, {founder.role}</p>
          </div>
          <div className="panel panel-red ab-tile ab-f reveal">
            <h2 className="display d-md">Our location</h2>
            <a className="btn" href={company.mapUrl} target="_blank" rel="noopener noreferrer">Open in Maps</a>
          </div>
        </div>
        </ScrollTilt>
      </section>
      <CTA />
    </>
  );
}

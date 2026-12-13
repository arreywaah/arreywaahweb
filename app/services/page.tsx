import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { PageHeader } from "@/components/PageHeader";
import { ServiceList } from "@/components/ServiceList";

export const metadata: Metadata = {
  title: "Services",
  description: "Ad films, corporate films, TV commercials, viral videos, photography, animation, campaigns, social media and AI-powered content from Arrey Waah Entertainment.",
};

export default function Services() {
  return (
    <>
      <PageHeader title="Services">Six ways to make your brand impossible to scroll past. Here is how we do it.</PageHeader>
      <section className="wrap" style={{ paddingBottom: "clamp(80px, 11vw, 160px)" }}>
        <ServiceList />
      </section>
      <CTA />
    </>
  );
}

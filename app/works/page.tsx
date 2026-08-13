import PageLabel from "@/components/PageLabel";
import Reveal from "@/components/Reveal";
import WorkGallery from "@/components/WorkGallery";
import { works } from "@/lib/content";

export const metadata = {
  title: "Works",
  description:
    "A selection of projects by Sarukhan — Web3 platforms, FinTech systems, and product interfaces built with Next.js, React, and Solana.",
  openGraph: {
    title: "Works — Sarukhan",
    description:
      "A selection of projects by Sarukhan — Web3 platforms, FinTech systems, and product interfaces.",
  },
};

export default function WorksPage() {
  return (
    <section className="min-h-[100svh] px-gutter-mobile pb-28 pt-16 md:px-gutter-desktop md:pt-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <PageLabel>{works.eyebrow}</PageLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-5 text-display-md font-medium text-ink">{works.heading}</h1>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 md:mt-20">
        <Reveal delay={0.1}>
          <WorkGallery />
        </Reveal>
      </div>
    </section>
  );
}

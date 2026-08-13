import PageLabel from "@/components/PageLabel";
import Reveal from "@/components/Reveal";
import JourneyTimeline from "@/components/JourneyTimeline";
import { journey } from "@/lib/content";

export const metadata = {
  title: "Journey",
  description:
    "Sarukhan's career path — from a B.Tech in IT to building Web3 products at Xyra Labs, through ZOHO and Rocket Finance.",
  openGraph: {
    title: "Journey — Sarukhan",
    description:
      "Sarukhan's career path — from a B.Tech in IT to building Web3 products at Xyra Labs.",
  },
};

export default function JourneyPage() {
  return (
    <section className="min-h-[100svh] px-gutter-mobile pb-32 pt-16 md:px-gutter-desktop md:pt-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <PageLabel>{journey.eyebrow}</PageLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-5 text-display-md font-medium text-ink">{journey.heading}</h1>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 md:mt-28">
        <JourneyTimeline />
      </div>
    </section>
  );
}

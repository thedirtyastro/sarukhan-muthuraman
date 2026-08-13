import HeroCarousel from "@/components/HeroCarousel";
import SocialLinks from "@/components/SocialLinks";
import Reveal from "@/components/Reveal";
import VisitorCount from "@/components/VisitorCount";
import { hello } from "@/lib/content";

export default function HelloPage() {
  return (
    <section className="min-h-[100svh] px-gutter-mobile pb-24 pt-16 md:px-gutter-desktop md:pb-32 md:pt-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 md:grid-cols-12 md:gap-8">
        {/* Portrait — asymmetric, sits upper-left */}
        <Reveal className="order-1 md:order-1 md:col-span-5 md:col-start-1">
          <HeroCarousel className="aspect-[4/5] w-full" />
        </Reveal>

        {/* Text — offset to the right and slightly lower, per the asymmetric composition */}
        <div className="order-2 flex flex-col justify-center md:col-span-6 md:col-start-7 md:mt-16">
          <Reveal delay={0.1}>
            <h1 className="text-display-sm font-medium text-ink">
              {hello.headingLines[0]}
              <br />
              {hello.headingLines[1]}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 text-[15px] uppercase tracking-[0.14em] text-ink-muted">
              {hello.role}
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-muted">
              {hello.description}
            </p>
          </Reveal>

          <Reveal delay={0.36} className="mt-12 flex items-center justify-between">
            <SocialLinks />
            <VisitorCount />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

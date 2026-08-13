import PageLabel from "@/components/PageLabel";
import Reveal from "@/components/Reveal";
import SocialLinks from "@/components/SocialLinks";
import { RingLink } from "@/components/RingButton";
import InlineIcon from "@/components/InlineIcon";
import { about, site } from "@/lib/content";

export const metadata = {
  title: "About",
  description:
    "A little about Sarukhan — a curious Frontend Engineer from Bangalore who builds things, takes photos, and notices tiny details.",
  openGraph: {
    title: "About — Sarukhan",
    description:
      "A little about Sarukhan — a curious Frontend Engineer from Bangalore who builds things, takes photos, and notices tiny details.",
  },
};

export default function AboutPage() {
  return (
    <section className="px-gutter-mobile pb-28 pt-16 md:px-gutter-desktop md:pt-20">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <PageLabel>{about.eyebrow}</PageLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-5 text-display-md font-medium text-ink">{about.heading}</h1>
        </Reveal>

        {/* Bio with inline icons */}
        <div className="mt-12 flex flex-col gap-6 text-[16px] leading-relaxed text-ink-muted">
          <Reveal>
            <p>I&apos;m Sarukhan.</p>
          </Reveal>

          <Reveal delay={0.06}>
            <p>
              I spend a slightly unhealthy amount of time on my laptop, but I promise I&apos;m not
              always{" "}
              <InlineIcon label="coding" />.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p>
              Sometimes I&apos;m{" "}
              <InlineIcon label="designing" /> something that
              probably didn&apos;t need redesigning. Sometimes I&apos;m{" "}
              <InlineIcon label="taking photos" />. Sometimes I&apos;m{" "}
              <InlineIcon label="exploring" /> somewhere I&apos;ve
              never been. And sometimes I&apos;m lying down thinking about a completely random{" "}
              <InlineIcon label="idea" /> that I&apos;ll probably
              end up searching about five minutes later.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <p>
              I&apos;m naturally{" "}
              <InlineIcon label="curious" />. If something catches
              my attention, I usually want to know how it works, why it works, and whether I can
              make it better.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p>
              That curiosity has taken me through quite a few interests over the years. Technology,{" "}
              <InlineIcon label="design" />,{" "}
              <InlineIcon label="photography" />, travelling, random
              little experiments, and a collection of hobbies that tend to appear suddenly and
              disappear mysteriously.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p>
              I like quiet places,{" "}
              <InlineIcon label="good music" />, interesting
              conversations, late-night ideas, clean spaces, and things that have a little character
              to them.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <p>
              I also have a habit of noticing tiny things — a nice signboard, an interesting
              building, a clever piece of packaging, the way sunlight falls through a window, a
              really good website. My{" "}
              <InlineIcon label="camera roll" /> is basically evidence
              of this problem.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <p>
              I&apos;m not someone who has everything figured out. I change my mind. I try things. I
              mess things up. I{" "}
              <InlineIcon label="learn" />. Then I usually try
              again.
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <p>
              I think that&apos;s what I enjoy most about life. There&apos;s always something else
              to discover.
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <p>
              And somewhere between all of that, I{" "}
              <InlineIcon label="build things" />.
            </p>
          </Reveal>
        </div>

        {/* Contact + social */}
        <Reveal delay={0.1} className="mt-24 border-t border-line pt-12">
          <p className="text-display-sm font-medium leading-[1.1] text-ink">
            {about.contactHeading[0]}
            <br />
            {about.contactHeading[1]}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={`mailto:${site.email}`}
              className="text-[15px] text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              {site.email}
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="text-[15px] text-ink-muted transition-colors duration-300 hover:text-ink"
            >
              +91 89717 33010
            </a>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <SocialLinks />
            <RingLink href={`mailto:${site.email}`} variant="primary" showArrow>
              Let&rsquo;s Talk
            </RingLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

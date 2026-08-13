"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { journey } from "@/lib/content";
import { easeEditorial } from "@/lib/motion";

export default function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.75"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative mx-auto max-w-2xl">
      {/* Track */}
      <div className="absolute left-[3px] top-1 h-full w-px bg-line sm:left-1" />
      {/* Animated line */}
      <motion.div
        className="absolute left-[3px] top-1 w-px origin-top bg-ink-muted sm:left-1"
        style={{ scaleY, height: "100%" }}
      />

      <ol className="flex flex-col gap-20">
        {journey.milestones.map((m) => (
          <motion.li
            key={m.year + m.title}
            className="relative pl-9 sm:pl-10"
            initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={{ opacity: 0, filter: "blur(8px)", y: 12 }}
            viewport={{ once: false, margin: "-15% 0px -15% 0px" }}
            transition={{ duration: 0.9, ease: easeEditorial }}
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-1.5 h-[7px] w-[7px] -translate-x-[calc(50%-1.5px)] rounded-full bg-ink sm:left-1"
            />
            <p className="text-[13px] tracking-wide text-ink-muted">{m.year}</p>
            <h3 className="mt-2 text-display-sm font-medium text-ink">{m.title}</h3>
            <p className="mt-1 text-[14px] font-medium text-ink-muted">{m.place}</p>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-muted">
              {m.description}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

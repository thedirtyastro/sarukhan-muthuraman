"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import RingIconButton from "./RingIconButton";
import { works } from "@/lib/content";
import { easeEditorial } from "@/lib/motion";

const { projects } = works;
const washes = ["#EFDCC9", "#DEDAE9", "#E4CBC8", "#EFDADA"];

export default function WorkGallery() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (next: number) => {
      const bounded = (next + projects.length) % projects.length;
      setDirection(bounded > index || (index === projects.length - 1 && bounded === 0) ? 1 : -1);
      setIndex(bounded);
    },
    [index]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80) next();
    else if (info.offset.x > 80) prev();
  };

  const project = projects[index];

  return (
    <div className="w-full">
      {/* Slide image */}
      <div className="relative mx-auto aspect-[16/8] w-full max-w-4xl overflow-hidden rounded-cushion border border-line shadow-paper">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40, filter: "blur(6px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: direction * -40, filter: "blur(6px)" }}
            transition={{ duration: 0.85, ease: easeEditorial }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 flex cursor-grab items-center justify-center active:cursor-grabbing"
            style={{ background: `linear-gradient(155deg, ${washes[index % washes.length]}55, #ffffff)` }}
            role="group"
            aria-roledescription="slide"
            aria-label={`Project ${index + 1} of ${projects.length}: ${project.name}`}
          >
            <span className="text-[13px] uppercase tracking-[0.2em] text-ink-muted/70">
              {project.name}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Text content — no absolute positioning, height is natural */}
      <div className="mx-auto mt-8 max-w-4xl">
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: easeEditorial }}
            >
              <p className="text-[13px] text-ink-muted">{project.number}</p>
              <h3 className="mt-2 text-display-sm font-medium text-ink">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-opacity hover:opacity-70"
                  >
                    {project.name}
                    <ArrowUpRight strokeWidth={1.5} className="h-5 w-5 text-ink-muted" />
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-muted">
                {project.description}
              </p>
              <p className="mt-4 text-[13px] tracking-wide text-ink-muted/80">{project.stack}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots + arrows in one row, always in normal flow below text */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {projects.map((p, i) => (
              <button
                key={p.number}
                aria-label={`Go to project ${i + 1}: ${p.name}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className="group flex h-6 w-6 items-center justify-center focus-visible:outline-none"
              >
                <span
                  className={`block rounded-full transition-all duration-500 ${
                    i === index ? "h-2 w-2 bg-ink" : "h-1.5 w-1.5 bg-line group-hover:bg-ink-muted"
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <RingIconButton
              icon={<ArrowLeft strokeWidth={1.5} />}
              label="Previous project"
              size="sm"
              onClick={prev}
            />
            <RingIconButton
              icon={<ArrowRight strokeWidth={1.5} />}
              label="Next project"
              size="sm"
              onClick={next}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

const slides: string[] = [
  "/20260523_175226.jpg",
  "/IMG-20260315-WA0235(1).jpg",
  "/IMG-20260404-WA0013.jpg",
  "/Picsart_25-12-08_22-34-23-030.jpg",
];

const INTERVAL = 3500;

export default function HeroCarousel({ className = "" }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className={`relative overflow-hidden rounded-cushion border border-line shadow-paper ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.div
          key={index}
          custom={direction}
          initial={{ opacity: 0, x: direction * 30, filter: "blur(6px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, x: direction * -30, filter: "blur(6px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image src={slides[index]} alt={`Slide ${index + 1}`} fill className="object-cover" />
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            className="group flex h-5 w-5 items-center justify-center focus-visible:outline-none"
          >
            <span
              className={`block rounded-full transition-all duration-500 ${
                i === index
                  ? "h-2 w-2 bg-ink"
                  : "h-1.5 w-1.5 bg-ink/30 group-hover:bg-ink/60"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

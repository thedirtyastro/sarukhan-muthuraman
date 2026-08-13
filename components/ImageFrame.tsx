"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function ImageFrame({
  src,
  alt,
  placeholderLabel,
  className = "",
  wash = "#EFDCC9",
}: {
  src?: string;
  alt: string;
  placeholderLabel: string;
  className?: string;
  wash?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden rounded-cushion border border-line shadow-paper ${className}`}
      style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.65)" }}
    >
      <motion.div style={{ y }} className="absolute inset-0 -m-4">
        {src ? (
          <motion.div
            className="h-[calc(100%+2rem)] w-full"
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={src} alt={alt} fill className="object-cover" />
          </motion.div>
        ) : (
          <div
            className="flex h-[calc(100%+2rem)] w-full items-center justify-center"
            style={{ background: `linear-gradient(155deg, ${wash}70, #F4F1EC)` }}
          >
            <span className="px-8 text-center text-[12px] uppercase tracking-[0.18em] text-ink-muted/70">
              {placeholderLabel}
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
}

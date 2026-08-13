"use client";

import { motion } from "framer-motion";
import {
  Camera, MapPin, Lightbulb, Code2, Palette,
  Music, Telescope, Sparkles, Hammer,
} from "lucide-react";

const icons: Record<string, { icon: React.ElementType; color: string }> = {
  coding:       { icon: Code2,     color: "#4f7cff" },
  designing:    { icon: Palette,   color: "#a78bfa" },
  "taking photos": { icon: Camera, color: "#f59e0b" },
  photography:  { icon: Camera,    color: "#f59e0b" },
  "camera roll":{ icon: Camera,    color: "#f59e0b" },
  exploring:    { icon: MapPin,    color: "#34d399" },
  idea:         { icon: Lightbulb, color: "#fbbf24" },
  curious:      { icon: Telescope, color: "#60a5fa" },
  design:       { icon: Palette,   color: "#a78bfa" },
  "good music": { icon: Music,     color: "#f472b6" },
  learn:        { icon: Sparkles,  color: "#34d399" },
  "build things": { icon: Hammer,  color: "#fb923c" },
};

export default function InlineIcon({ label }: { label: string }) {
  const entry = icons[label];
  if (!entry) return <span className="font-medium text-ink">{label}</span>;
  const { icon: Icon, color } = entry;

  return (
    <motion.span
      className="inline-flex cursor-default items-baseline gap-1 font-medium text-ink"
      whileHover="hovered"
      initial="idle"
    >
      <motion.span
        variants={{ idle: { color: "#292724" }, hovered: { color } }}
        transition={{ duration: 0.25 }}
      >
        {label}
      </motion.span>
      <motion.span
        className="inline-flex translate-y-[2px]"
        variants={{
          idle:    { color: "#9e9890", scale: 1,    rotate: 0  },
          hovered: { color,            scale: 1.25, rotate: -8 },
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <Icon size={13} strokeWidth={1.8} />
      </motion.span>
    </motion.span>
  );
}

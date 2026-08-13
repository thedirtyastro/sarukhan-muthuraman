"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { revealVariants } from "@/lib/motion";

export default function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "span";
}) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
      variants={revealVariants}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}

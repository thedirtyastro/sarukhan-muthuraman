"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  size?: "sm" | "md";
  label: string; // required accessible label — these are icon-only controls
}

const sizes = {
  sm: "h-10 w-10",
  md: "h-12 w-12",
};

export default function RingIconButton({ icon, size = "md", label, className = "", ...rest }: Props) {
  return (
    <button aria-label={label} {...rest} className={`group relative inline-flex focus-visible:outline-none ${className}`}>
      <span
        aria-hidden="true"
        className="ring-outer absolute -inset-[4px] rounded-full border border-[rgba(70,65,60,0.07)] group-hover:-inset-[6px] group-hover:border-line"
      />
      <span
        className={`relative inline-flex items-center justify-center rounded-full border border-line text-ink transition-colors duration-500 group-hover:bg-blush/40 ${sizes[size]}`}
      >
        <span className="transition-transform duration-500 [&>svg]:h-4 [&>svg]:w-4">{icon}</span>
      </span>
    </button>
  );
}

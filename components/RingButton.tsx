"use client";

import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary" | "small" | "large";

interface SharedProps {
  children: ReactNode;
  variant?: Variant;
  showArrow?: boolean;
  className?: string;
}

const sizeClasses: Record<Variant, string> = {
  primary: "px-8 py-3.5 text-[15px]",
  secondary: "px-6 py-3 text-[14px]",
  small: "px-5 py-2 text-[13px]",
  large: "px-14 py-5 text-[18px]",
};

const tintClasses: Record<Variant, string> = {
  primary: "group-hover:bg-blush/40",
  secondary: "group-hover:bg-sand/40",
  small: "group-hover:bg-lavender/30",
  large: "group-hover:bg-rose/30",
};

function RingShell({
  children,
  variant = "primary",
  showArrow = false,
  className = "",
}: SharedProps) {
  return (
    <span className={`group relative inline-flex ${className}`}>
      {/* outer ring — sits slightly proud of the inner ring, expands gently on hover */}
      <span
        aria-hidden="true"
        className="ring-outer absolute -inset-[5px] rounded-full border border-[rgba(70,65,60,0.07)] group-hover:-inset-[7px] group-hover:border-line"
      />
      {/* inner ring — the actual pill, holds the tint on hover */}
      <span
        className={`relative inline-flex items-center gap-2.5 rounded-full border border-line bg-transparent font-medium text-ink shadow-none transition-colors duration-500 ${sizeClasses[variant]} ${tintClasses[variant]}`}
      >
        <span className="translate-x-0 transition-transform duration-500 group-hover:translate-x-[1px]">
          {children}
        </span>
        {showArrow && (
          <ArrowUpRight
            strokeWidth={1.5}
            className="h-[1em] w-[1em] shrink-0 transition-transform duration-500 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
          />
        )}
      </span>
    </span>
  );
}

type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps>;

type LinkProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps>;

export function RingButton({ children, variant, showArrow, className, ...rest }: ButtonProps) {
  return (
    <button {...rest} className="focus-visible:outline-none">
      <RingShell variant={variant} showArrow={showArrow} className={className}>
        {children}
      </RingShell>
    </button>
  );
}

export function RingLink({ children, variant, showArrow, className, ...rest }: LinkProps) {
  return (
    <a {...rest} className="focus-visible:outline-none">
      <RingShell variant={variant} showArrow={showArrow} className={className}>
        {children}
      </RingShell>
    </a>
  );
}

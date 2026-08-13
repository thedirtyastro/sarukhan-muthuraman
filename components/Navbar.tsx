"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const routes = [
  { href: "/", label: "Hello" },
  { href: "/works", label: "Works" },
  { href: "/journey", label: "Journey" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-gutter-mobile pt-4 md:px-gutter-desktop md:pt-6">
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-4xl items-center justify-between rounded-pillow border border-line transition-all duration-700 ease-soft ${
          scrolled
            ? "bg-paper/85 px-5 py-2.5 shadow-paper backdrop-blur-md"
            : "bg-paper/55 px-6 py-3.5 backdrop-blur-sm"
        }`}
        style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.65)" }}
      >
        <Link
          href="/"
          className="font-semibold tracking-tight text-ink transition-opacity duration-500 hover:opacity-70"
        >
          <span className="hidden sm:inline">Sarukhan Muthuraman</span>
          <span className="sm:hidden">SN</span>
        </Link>
        <ul className="flex items-center gap-1 text-[13px] text-ink-muted sm:gap-2">
          {routes.map((route) => {
            const active = pathname === route.href;
            return (
              <li key={route.href}>
                <Link
                  href={route.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-3 py-1.5 transition-colors duration-500 hover:text-ink ${
                    active ? "text-ink" : ""
                  }`}
                >
                  {route.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-px bg-ink-muted/70" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

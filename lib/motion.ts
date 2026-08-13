// Centralized motion tokens — slow, soft, quiet, physical.
// Nothing here should bounce, spin, flash, shake or zoom.

export const easeSoft = [0.22, 1, 0.36, 1] as const;
export const easeEditorial = [0.16, 1, 0.3, 1] as const;

export const durationSlow = 1.1; // seconds — route transitions, big reveals
export const durationMedium = 0.6; // seconds — hover states, small reveals

// Standard "settle into place" reveal used across every section.
export const revealVariants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 16 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: durationSlow, ease: easeEditorial },
  },
};

// Page-level transition, used by app/template.tsx on every route change.
export const pageTransitionVariants = {
  initial: { opacity: 0, filter: "blur(8px)", y: 12 },
  animate: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: durationSlow, ease: easeEditorial },
  },
  exit: {
    opacity: 0,
    filter: "blur(6px)",
    y: -8,
    transition: { duration: 0.5, ease: easeSoft },
  },
};

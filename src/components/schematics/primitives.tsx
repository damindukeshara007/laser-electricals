"use client";

/**
 * Animation primitives for the engineering schematics.
 *
 * These are the ONLY client components in the schematic system. The drawings
 * themselves (geometry, labels, <title>/<desc>) are Server Components that
 * compose these, so every word in a drawing is present in the server-rendered
 * HTML for crawlers and answer engines.
 *
 * Motion rules (CLAUDE.md): mechanical ease [0.22, 1, 0.36, 1], no springs.
 * Reduced motion: handled in globals.css, which forces the finished drawing
 * (Motion writes draw state as SVG attributes plus inline opacity).
 */

import { motion, type Variants } from "motion/react";
import { useId, type ComponentProps, type ReactNode } from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const drawVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (delay: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { delay, duration: 0.9, ease: EASE },
      opacity: { delay, duration: 0.01 },
    },
  }),
};

const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: { delay, duration: 0.5, ease: EASE },
  }),
};

type StageProps = {
  /** Accessible name and long description for the whole drawing. */
  title: string;
  description: string;
  viewBox: string;
  className?: string;
  /** `mount` plays on load (hero). `view` plays when scrolled into view. */
  trigger?: "mount" | "view";
  children: ReactNode;
};

export function Stage({
  title,
  description,
  viewBox,
  className,
  trigger = "mount",
  children,
}: StageProps) {
  const uid = useId();
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;

  return (
    <motion.svg
      role="img"
      data-schematic=""
      aria-labelledby={`${titleId} ${descId}`}
      viewBox={viewBox}
      className={className}
      initial="hidden"
      animate={trigger === "mount" ? "visible" : undefined}
      whileInView={trigger === "view" ? "visible" : undefined}
      viewport={{ once: true, amount: 0.25 }}
    >
      <title id={titleId}>{title}</title>
      <desc id={descId}>{description}</desc>
      {children}
    </motion.svg>
  );
}

type WithDelay<T> = T & { delay?: number };

export function DrawPath({ delay = 0, ...props }: WithDelay<ComponentProps<typeof motion.path>>) {
  return <motion.path variants={drawVariants} custom={delay} {...props} />;
}
export function DrawLine({ delay = 0, ...props }: WithDelay<ComponentProps<typeof motion.line>>) {
  return <motion.line variants={drawVariants} custom={delay} {...props} />;
}
export function DrawRect({ delay = 0, ...props }: WithDelay<ComponentProps<typeof motion.rect>>) {
  return <motion.rect variants={drawVariants} custom={delay} {...props} />;
}
export function DrawCircle({ delay = 0, ...props }: WithDelay<ComponentProps<typeof motion.circle>>) {
  return <motion.circle variants={drawVariants} custom={delay} {...props} />;
}
export function DrawEllipse({ delay = 0, ...props }: WithDelay<ComponentProps<typeof motion.ellipse>>) {
  return <motion.ellipse variants={drawVariants} custom={delay} {...props} />;
}

/**
 * Dashed shapes fade in instead of drawing: pathLength animation owns
 * `stroke-dasharray`, so it would replace the dash pattern with a solid line.
 */
export function FadePath({ delay = 0, ...props }: WithDelay<ComponentProps<typeof motion.path>>) {
  return <motion.path variants={fadeVariants} custom={delay} {...props} />;
}
export function FadeRect({ delay = 0, ...props }: WithDelay<ComponentProps<typeof motion.rect>>) {
  return <motion.rect variants={fadeVariants} custom={delay} {...props} />;
}
export function FadeEllipse({ delay = 0, ...props }: WithDelay<ComponentProps<typeof motion.ellipse>>) {
  return <motion.ellipse variants={fadeVariants} custom={delay} {...props} />;
}

/** Group that fades in. Use for labels, fills, symbols and flow overlays. */
export function FadeG({ delay = 0, ...props }: WithDelay<ComponentProps<typeof motion.g>>) {
  return <motion.g variants={fadeVariants} custom={delay} {...props} />;
}

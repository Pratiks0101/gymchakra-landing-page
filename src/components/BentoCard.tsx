"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

export default function BentoCard({ children, index, featured = false }: { children: ReactNode; index: number; featured?: boolean }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${x}px ${y}px, rgba(16, 185, 129, 0.14), transparent 70%)`;

  function moveSpotlight(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - bounds.left);
    y.set(event.clientY - bounds.top);
  }

  return (
    <motion.article
      className={`bento-card${featured ? " bento-featured" : ""}`}
      onPointerMove={moveSpotlight}
      initial={reduceMotion ? false : { opacity: 0.85, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.07, ease: "easeOut" }}
    >
      <motion.div className="bento-spotlight" style={{ background: spotlight }} aria-hidden="true" />
      {children}
    </motion.article>
  );
}

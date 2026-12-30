"use client";

import { BorderBeam } from "border-beam";
import { useReducedMotion } from "motion/react";

export default function HeroEyebrowBeam({ label }: { label: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="eyebrow-beam-wrap">
      <BorderBeam
        size="sm"
        colorVariant="forest"
        strength={0.65}
        borderRadius={9999}
        active={!reduceMotion}
        theme="dark"
        className="eyebrow-beam"
      >
        <div className="eyebrow eyebrow-pill">
          <span className="status-dot eyebrow-pulse" /> {label}
        </div>
      </BorderBeam>
    </div>
  );
}

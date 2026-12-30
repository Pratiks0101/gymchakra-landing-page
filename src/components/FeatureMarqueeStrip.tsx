"use client";

import { useReducedMotion } from "motion/react";
import {
  CalendarDays,
  Clock3,
  CreditCard,
  Layers,
  MapPin,
  QrCode,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { featureMarqueeItems, type FeatureMarqueeItem } from "@/data/mockWalkthrough";

const iconMap = {
  qr: QrCode,
  payments: CreditCard,
  renewals: Clock3,
  gps: MapPin,
  staff: ShieldCheck,
  posters: Sparkles,
  calendar: CalendarDays,
  plans: Layers,
} as const;

const AUTO_SPEED_PX_PER_SEC = 42;
const MARQUEE_GAP_PX = 12;

export default function FeatureMarqueeStrip({
  items = featureMarqueeItems,
  label = "FEATURES COVERED",
}: {
  items?: FeatureMarqueeItem[];
  label?: string;
}) {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const dragRef = useRef<{ active: boolean; pointerId: number; lastX: number }>({
    active: false,
    pointerId: -1,
    lastX: 0,
  });

  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);

  const normalizeOffset = (value: number, halfWidth: number) => {
    if (halfWidth <= 0) return value;
    let next = value % halfWidth;
    if (next > 0) next -= halfWidth;
    return next;
  };

  useEffect(() => {
    if (reduceMotion) return;

    const measure = () => {
      if (groupRef.current) {
        halfWidthRef.current = groupRef.current.getBoundingClientRect().width + MARQUEE_GAP_PX;
        offsetRef.current = normalizeOffset(offsetRef.current, halfWidthRef.current);
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    let frameId = 0;

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const deltaSec = Math.min((now - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = now;

      if (!paused && !dragRef.current.active && halfWidthRef.current > 0) {
        offsetRef.current = normalizeOffset(
          offsetRef.current - AUTO_SPEED_PX_PER_SEC * deltaSec,
          halfWidthRef.current,
        );
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frameId);
      lastFrameRef.current = null;
    };
  }, [paused, reduceMotion]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      lastX: event.clientX,
    };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== event.pointerId) return;
    const dx = event.clientX - dragRef.current.lastX;
    dragRef.current.lastX = event.clientX;
    offsetRef.current = normalizeOffset(offsetRef.current + dx, halfWidthRef.current);
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    }
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current.active = false;
    dragRef.current.pointerId = -1;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const renderGroup = (cloneKey: string, ariaHidden?: boolean) => (
    <div
      ref={cloneKey === "primary" ? groupRef : undefined}
      className="marquee-group flex flex-row flex-nowrap items-stretch gap-3 w-max shrink-0"
      aria-hidden={ariaHidden}
    >
      {items.map((item) => {
        const Icon = iconMap[item.icon];
        return (
          <div className="marquee-item" key={`${cloneKey}-${item.id}`}>
            <div className="marquee-item-top">
              <span className="marquee-icon">
                <Icon size={16} />
              </span>
              <span className="marquee-tag tabular-nums">{item.tag}</span>
            </div>
            <div className="marquee-copy">
              <strong>{item.label}</strong>
              <small className="tabular-nums">{item.detail}</small>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section className="proof-strip marquee-section" aria-label="GymChakra daily workflow features">
      <div className="shell marquee-header">
        <span className="proof-label">{label}</span>
        <span className="marquee-hint">
          {reduceMotion ? "Scroll to browse features" : "Hover to pause · Drag to scrub"}
        </span>
      </div>

      {reduceMotion ? (
        <div className="shell marquee-static-scroll">
          {renderGroup("static")}
        </div>
      ) : (
        <div
          className={`marquee-viewport${dragging ? " is-dragging" : ""}`}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          role="region"
          aria-roledescription="marquee"
          aria-label="Draggable GymChakra feature strip"
          tabIndex={0}
        >
          <div ref={trackRef} className="marquee-track flex flex-row flex-nowrap items-stretch gap-3 w-max">
            {renderGroup("primary")}
            {renderGroup("clone", true)}
          </div>
        </div>
      )}
    </section>
  );
}

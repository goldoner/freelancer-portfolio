"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type CountUpProps = {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
};

export function CountUp({ to, from = 0, duration = 1.8, prefix = "", suffix = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !isInView) return;
    const render = (v: number) => {
      node.textContent = `${prefix}${Math.round(v)}${suffix}`;
    };
    if (reduceMotion) {
      render(to);
      return;
    }
    const controls = animate(from, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: render,
    });
    return () => controls.stop();
  }, [isInView, reduceMotion, from, to, duration, prefix, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {from}
      {suffix}
    </span>
  );
}

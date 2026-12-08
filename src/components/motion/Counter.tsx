"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Counter({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const match = value.match(/[\d.,]+/);
    if (!match) return;

    const numeric = Number(match[0].replace(/,/g, ""));
    if (!Number.isFinite(numeric)) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const decimals = match[0].includes(".") ? 1 : 0;
    const grouped = match[0].includes(",");
    const prefix = value.slice(0, match.index ?? 0);
    const suffix = value.slice((match.index ?? 0) + match[0].length);

    gsap.registerPlugin(ScrollTrigger);
    const obj = { n: 0 };
    const tween = gsap.to(obj, {
      n: numeric,
      duration: 1.3,
      ease: "power2.out",
      onUpdate: () => {
        const n = obj.n.toFixed(decimals);
        const shown = grouped
          ? Number(n).toLocaleString("en-IN", {
              minimumFractionDigits: decimals,
            })
          : n;
        el.textContent = `${prefix}${shown}${suffix}`;
      },
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

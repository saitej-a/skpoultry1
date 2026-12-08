"use client";

import { useEffect, useRef, type ElementType } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type MaskTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  mode?: "mount" | "scroll";
  delay?: number;
  stagger?: number;
};

export default function MaskText({
  text,
  as: Tag = "h2",
  className = "",
  mode = "scroll",
  delay = 0,
  stagger = 0.055,
}: MaskTextProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll("[data-word]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(words, { yPercent: 0, opacity: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(
      words,
      { yPercent: 112 },
      {
        yPercent: 0,
        duration: 1,
        ease: "power3.out",
        stagger,
        delay,
        scrollTrigger:
          mode === "scroll"
            ? { trigger: el, start: "top 88%", once: true }
            : undefined,
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [mode, delay, stagger]);

  const words = text.split(" ");

  return (
    <Tag className={className}>
      <span ref={ref}>
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden align-bottom"
            style={{ paddingBottom: "0.06em", marginBottom: "-0.06em" }}
          >
            <span data-word className="inline-block">
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

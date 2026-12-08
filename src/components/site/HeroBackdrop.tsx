"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/ec-shed-feeding.jpg",
    alt: "Feed lines receding down a long environment-controlled broiler shed",
  },
  {
    src: "/images/chicks-feeding.jpg",
    alt: "Broiler chicks crowding pan feeders in a shed",
  },
  {
    src: "/images/feed-hoppers.jpg",
    alt: "Feed hoppers and auger lines above a poultry shed floor",
  },
  {
    src: "/images/chicks-drinking.jpg",
    alt: "Chicks drinking from a nipple line",
  },
  {
    src: "/images/factory-interior.jpg",
    alt: "Raw material and machinery inside the SKPE factory",
  },
];

const HOLD = 6000;

export default function HeroBackdrop() {
  const [index, setIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, HOLD);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={slide.src}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-editorial ${
              active ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={i === 0 ? slide.alt : ""}
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover transition-transform ease-linear ${
                active ? "scale-105 duration-[9000ms]" : "scale-100 duration-[0ms]"
              }`}
            />
          </div>
        );
      })}

      {showVideo && (
        <video
          autoPlay
          muted
          playsInline
          aria-hidden="true"
          onEnded={() => setShowVideo(false)}
          onError={() => setShowVideo(false)}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="/videos/Chick_growing_into_adult_hen_a062716f_1080p.mp4"
            type="video/mp4"
          />
        </video>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/35" />
    </div>
  );
}

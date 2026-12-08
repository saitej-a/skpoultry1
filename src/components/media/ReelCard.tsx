"use client";

import Image from "next/image";
import { useState } from "react";
import { Instagram, Play } from "lucide-react";
import { instagramEmbed, instagramReel, type Reel } from "@/content/media";

type Props = { reel: Reel; compact?: boolean };

export default function ReelCard({ reel, compact = false }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="h-full">
      <div className="relative aspect-[9/16] overflow-hidden bg-ink">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={instagramEmbed(reel.code)}
            title={reel.title}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex h-full w-full items-end"
            aria-label={`Play reel: ${reel.title}`}
          >
            <Image
              src={reel.poster}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover opacity-85 transition-all duration-700 ease-editorial group-hover:scale-[1.04] group-hover:opacity-100"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <span className="absolute left-4 top-4 flex items-center gap-1.5 text-paper/80">
              <Instagram size={13} strokeWidth={1.75} />
              <span className="label text-[10px]">Reel</span>
            </span>
            <span className="relative m-4 flex h-11 w-11 items-center justify-center rounded-full border border-paper/50 text-paper transition-colors duration-300 group-hover:border-red group-hover:bg-red">
              <Play size={14} fill="currentColor" className="ml-0.5" />
            </span>
          </button>
        )}
      </div>

      <figcaption className="mt-3 border-t border-stone pt-3">
        <p className="text-[15px] font-medium leading-snug text-ink">{reel.title}</p>
        {!compact && (
          <p className="mt-1.5 text-sm leading-relaxed text-graphite">{reel.note}</p>
        )}
        <p className="label mt-3 flex flex-wrap items-center gap-2 text-graphite/70">
          <span>{reel.published}</span>
          <span className="text-stone">/</span>
          <a
            href={instagramReel(reel.code)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red hover:underline underline-offset-4"
          >
            View on Instagram
          </a>
        </p>
      </figcaption>
    </figure>
  );
}

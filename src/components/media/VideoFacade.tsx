"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { youtubeThumb, youtubeWatch } from "@/content/media";

type Props = {
  youtube: string;
  title: string;
  channel: string;
  note?: string;
  featured?: boolean;
};

export default function VideoFacade({
  youtube,
  title,
  channel,
  note,
  featured = false,
}: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={featured ? "" : "h-full"}>
      <div
        className={`relative overflow-hidden bg-ink ${
          featured ? "aspect-video" : "aspect-[4/3]"
        }`}
      >
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex h-full w-full items-center justify-center"
            aria-label={`Play: ${title}`}
          >
            <Image
              src={youtubeThumb(youtube)}
              alt=""
              fill
              sizes={featured ? "(max-width: 1024px) 100vw, 60vw" : "(max-width:768px) 100vw, 33vw"}
              className="object-cover opacity-80 transition-all duration-700 ease-editorial group-hover:scale-[1.03] group-hover:opacity-95"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-paper/50 text-paper transition-colors duration-300 group-hover:border-red group-hover:bg-red">
              <Play size={18} fill="currentColor" className="ml-0.5" />
            </span>
          </button>
        )}
      </div>

      <figcaption className="mt-4 border-t border-stone pt-3">
        <p className={`text-[15px] leading-snug ${featured ? "md:text-lg" : ""} font-medium text-ink`}>
          {title}
        </p>
        {note && <p className="mt-1.5 text-sm leading-relaxed text-graphite">{note}</p>}
        <p className="label mt-3 flex flex-wrap items-center gap-2 text-graphite/70">
          <span>Coverage by {channel}</span>
          <span className="text-stone">/</span>
          <a
            href={youtubeWatch(youtube)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red hover:underline underline-offset-4"
          >
            Watch on YouTube
          </a>
        </p>
      </figcaption>
    </figure>
  );
}

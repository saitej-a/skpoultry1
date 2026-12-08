import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import PageHeader from "@/components/site/PageHeader";
import SectionOpener from "@/components/ui/SectionOpener";
import Reveal from "@/components/motion/Reveal";
import VideoFacade from "@/components/media/VideoFacade";
import ReelCard from "@/components/media/ReelCard";
import { videos, reels, instagram } from "@/content/media";

export const metadata: Metadata = {
  title: "Media — what others say, and our own reels",
  description:
    "What others say about Sai Krishna Poultry Equipments: coverage from Poultry India exhibitions and regional trade television, plus the company's own Instagram reels.",
  alternates: { canonical: "/media" },
};

export default function MediaPage() {
  const featured = videos.find((v) => v.featured) ?? videos[0];
  const rest = videos.filter((v) => v.id !== featured.id);

  return (
    <>
      <PageHeader
        eyebrow="Media"
        title="What others say."
        deck="Trade television, exhibition channels and the farms we supply have been filming this company for over a decade. Their films are below, each one credited to the channel that made it — and our own reels sit alongside them."
        meta={[
          { label: "Coverage", value: "5 films" },
          { label: "Reels", value: `${reels.length} on Instagram` },
          { label: "Earliest", value: "Poultry India 2012" },
          { label: "Latest", value: "16th Poultry India, 2024" },
        ]}
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="shell">
          <SectionOpener
            eyebrow="Featured"
            title="The factory, walked through."
            deck="HYBIZTV filmed the drinker, feeder and egg tray lines in 2022 — still the clearest look at how the range is made."
          />
          <div className="mt-12">
            <VideoFacade
              youtube={featured.youtube}
              title={featured.title}
              channel={featured.channel}
              note={featured.note}
              featured
            />
            <p className="label mt-3 flex flex-wrap gap-x-4 gap-y-1 text-graphite/60">
              <span>{featured.channel}</span>
              <span className="text-stone">/</span>
              <span>{featured.published}</span>
              <span className="text-stone">/</span>
              <span>{featured.views}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-stone bg-paper py-16 md:py-24">
        <div className="shell">
          <SectionOpener
            eyebrow="Our own reels"
            title="From the floor, as we post it."
            deck="Factory walk-throughs, installations and farm handovers — filmed and posted by the company on Instagram. Tap any reel to play it here."
            align="between"
          >
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-ink/25 text-ink hover:bg-ink hover:text-paper hover:border-ink"
            >
              {instagram.handle} <ArrowUpRight size={15} />
            </a>
          </SectionOpener>

          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {reels.map((reel, i) => (
              <Reveal key={reel.id} delay={i * 0.04}>
                <ReelCard reel={reel} />
              </Reveal>
            ))}
          </div>

          <p className="label mt-10 flex flex-wrap gap-x-4 gap-y-2 text-graphite/60">
            <span>{instagram.followers} followers</span>
            <span className="text-stone">/</span>
            <span>Reels embedded from instagram.com</span>
            <span className="text-stone">/</span>
            <span>Playback stays on Instagram&rsquo;s servers</span>
          </p>
        </div>
      </section>

      <section className="border-t border-stone bg-paper py-16 md:py-20">
        <div className="shell">
          <SectionOpener
            eyebrow="Archive"
            title="Exhibitions, over a decade."
            deck="Fourteen years of continuous trade-expo presence, from 2012 to 2024."
          />
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((v, i) => (
              <Reveal key={v.id} delay={i * 0.04}>
                <VideoFacade
                  youtube={v.youtube}
                  title={v.title}
                  channel={v.channel}
                  note={v.note}
                />
                <p className="label mt-3 text-graphite/50">{v.published}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-stone bg-paper py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="label text-graphite">What others say</p>
            <h2 className="h2 mt-4 max-w-[22ch] text-ink">
              Filmed by the trade, quoted by the farms.
            </h2>
            <p className="deck mt-5 max-w-[52ch]">
              Exhibition channels film the stand, business television films the
              factory, and customers film the sheds once the birds are in. That
              is the record below — kept as it was published, not re-edited.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink"
              >
                {instagram.handle} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-stone p-6 md:p-8">
              <p className="label text-graphite">On attribution</p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/85">
                The films on this page were made by HYBIZTV HD, H5tv and other
                trade channels — not by SKPE. Each card names the channel that
                made it and links back to the original upload.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/85">
                Videos play from YouTube&rsquo;s servers and reels from
                Instagram&rsquo;s, so nothing is rehosted here and the original
                publisher keeps the view. If a film is taken down, the card links
                out instead of showing an empty frame.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

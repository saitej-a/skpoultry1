import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import PageHeader from "@/components/site/PageHeader";
import SectionOpener from "@/components/ui/SectionOpener";
import Reveal from "@/components/motion/Reveal";
import VideoFacade from "@/components/media/VideoFacade";
import { videos, instagram } from "@/content/media";

export const metadata: Metadata = {
  title: "Media — trade coverage and factory film",
  description:
    "Third-party coverage of Sai Krishna Poultry Equipments from Poultry India exhibitions and regional trade television, plus the company's own Instagram.",
  alternates: { canonical: "/media" },
};

export default function MediaPage() {
  const featured = videos.find((v) => v.featured) ?? videos[0];
  const rest = videos.filter((v) => v.id !== featured.id);

  return (
    <>
      <PageHeader
        eyebrow="Media"
        title="Filmed by other people, at our factory."
        deck="We do not run a YouTube channel, and we are not going to pretend these are ours. Everything below is third-party trade coverage — labelled with the channel that made it."
        meta={[
          { label: "Coverage", value: "5 films" },
          { label: "Earliest", value: "Poultry India 2012" },
          { label: "Latest", value: "16th Poultry India, 2024" },
          { label: "Own channel", value: "Instagram" },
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

      <section className="border-t border-stone bg-paper py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="label text-graphite">Our own channel</p>
            <h2 className="h2 mt-4 text-ink">Instagram, run by the company.</h2>
            <p className="deck mt-5">
              Reels from the factory floor and from EC installations — the only
              first-party video the company publishes.
            </p>
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ink mt-8"
            >
              {instagram.handle} <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-stone p-6 md:p-8">
              <p className="label text-graphite">On attribution</p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/85">
                These films were made by HYBIZTV HD, H5tv and other trade
                channels — not by SKPE. They are embedded from YouTube and play
                from YouTube&rsquo;s servers, so nothing is rehosted here and the
                original publisher keeps the view.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/85">
                If a video is taken down, the card links out to the original
                instead of showing an empty frame.
              </p>
              <p className="mt-4 text-sm text-graphite">
                {instagram.followers} followers on Instagram &middot; posted by
                the company
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

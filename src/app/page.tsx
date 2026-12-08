import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import Reveal from "@/components/motion/Reveal";
import MaskText from "@/components/motion/MaskText";
import Parallax from "@/components/motion/Parallax";
import Counter from "@/components/motion/Counter";
import SectionOpener from "@/components/ui/SectionOpener";
import Button from "@/components/ui/Button";
import CategoryIndex from "@/components/products/CategoryIndex";
import VideoFacade from "@/components/media/VideoFacade";
import ReelCard from "@/components/media/ReelCard";
import HeroBackdrop from "@/components/site/HeroBackdrop";
import ProductRibbon from "@/components/site/ProductRibbon";

import { site, stats, waLink } from "@/lib/site";
import { testimonials, ecAreas, leadership } from "@/content/company";
import { videos, reels } from "@/content/media";

export default function HomePage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative isolate min-h-[94svh] overflow-hidden bg-ink text-paper">
        <HeroBackdrop />

        <div className="relative flex min-h-[94svh] flex-col">
          <div className="pt-[76px] md:pt-[88px]">
            <ProductRibbon />
          </div>

          <div className="shell flex flex-1 flex-col justify-between pb-10 pt-12 md:pt-16">
          <Reveal y={10}>
            <p className="label flex items-center gap-3 text-paper/55">
              <span className="inline-block h-[1px] w-8 bg-red" />
              Since {site.founded} &middot; Kondapur, Telangana
            </p>
          </Reveal>

          <div className="max-w-5xl">
            <MaskText
              text="The equipment Indian poultry farms are built on."
              as="h1"
              mode="mount"
              delay={0.15}
              className="display text-paper"
            />
            <Reveal delay={0.55} y={18}>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-paper/70 md:text-lg">
                Drinkers, feeders, brooders and crates moulded in our own
                factories. Complete environment-controlled systems designed,
                supplied and installed by our own crews.
              </p>
            </Reveal>
            <Reveal delay={0.68} y={14}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button href="/products" variant="solid" icon={<ArrowUpRight size={15} />}>
                  See the range
                </Button>
                <Button href="/ec-farm-solutions" variant="light">
                  EC farm systems
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.8} y={10}>
            <div className="mt-16 flex flex-col gap-6 border-t border-paper/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-x-10 gap-y-3">
                {["35 products", "3 sites", "1,000+ farms", "2 factories"].map(
                  (item) => (
                    <span key={item} className="label text-paper/45">
                      {item}
                    </span>
                  ),
                )}
              </div>
              <span className="label flex items-center gap-2 text-paper/35">
                Scroll <ArrowDownRight size={13} />
              </span>
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      {/* ── Trust strip ────────────────────────────────────────── */}
      <section className="border-b border-stone bg-paper">
        <div className="shell grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4 md:py-16">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.06}
              className="border-stone md:border-l md:pl-8 md:first:border-l-0 md:first:pl-0"
            >
              <p className="font-serif text-4xl leading-none tracking-tight text-ink md:text-5xl">
                <Counter value={stat.value} />
              </p>
              <p className="mt-3 text-sm text-ink/80">{stat.label}</p>
              <p className="label mt-1 text-graphite/60">{stat.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Introduction ───────────────────────────────────────── */}
      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionOpener
              eyebrow="Who we are"
              title="A manufacturer, not a middleman."
            />
            <div className="mt-8 space-y-5 body-copy">
              <Reveal delay={0.05}>
                <p>
                  Sai Krishna Poultry Equipments began in {site.founded} as Sai
                  Krishna Plastic Industries, with a moulding machine and a short
                  product list. Three decades later the product list runs to 35
                  items across seven categories, and both factories still mould
                  their own parts.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  That matters more than it sounds. When a drinker valve fails, we
                  do not wait on a supplier in another state — we open the tool and
                  change the part. It is also why pricing stays factory-direct, and
                  why a spare can reach a farm in Karimnagar the same week.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="text-ink">
                  Since 2019 the same crews have designed and installed complete
                  environment-controlled sheds — fans, pads, drinker lines, feeders
                  and controllers, as one system.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
                <Link href="/about" className="link-underline text-sm font-medium">
                  The company
                </Link>
                <Link
                  href="/manufacturing"
                  className="link-underline text-sm font-medium"
                >
                  The factories
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <Reveal y={20}>
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                  <Image
                    src="/images/factory-interior.jpg"
                    alt="Raw material stacked inside the SKPE factory, under steel roof trusses"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="label mt-4 flex items-center justify-between text-graphite/70">
                  <span>Kondapur works</span>
                  <span>Injection moulding</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Range index ────────────────────────────────────────── */}
      <section className="border-t border-stone bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="The range"
            title="Seven categories. One factory floor."
            deck="Everything here is moulded or assembled by us. Open a product for its full specification, or send the name straight to the team on WhatsApp."
            align="between"
          >
            <Button href="/products" variant="outline" icon={<ArrowUpRight size={15} />}>
              All 35 products
            </Button>
          </SectionOpener>

          <div className="mt-14">
            <CategoryIndex />
          </div>
        </div>
      </section>

      {/* ── EC band ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-steel py-20 text-paper md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="EC farm systems"
            tone="light"
            title="A shed that holds its set point."
            deck="Tunnel ventilation, cooling pads, drinker lines, feeding, fogging and controllers — sized against your shed plan and installed by our own teams."
            align="between"
          >
            <Button href="/ec-farm-solutions" variant="light" icon={<ArrowUpRight size={15} />}>
              How we build it
            </Button>
          </SectionOpener>

          <div className="mt-14 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {ecAreas.map((area, i) => (
              <Reveal
                key={area.title}
                delay={i * 0.04}
                className="border-t border-paper/15 py-6"
              >
                <span className="label text-red">{area.index}</span>
                <h3 className="mt-3 text-lg font-medium tracking-tight text-paper">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/55">
                  {area.body}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-paper/15 pt-6">
              {["50+ EC farms", "100% in-house installation", "3 states"].map(
                (item) => (
                  <span key={item} className="label text-paper/45">
                    {item}
                  </span>
                ),
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Manufacturing band ─────────────────────────────────── */}
      <section className="bg-paper">
        <div className="relative h-[58vh] min-h-[380px] overflow-hidden bg-ink text-paper">
          <Parallax amount={9} className="absolute inset-0">
            <Image
              src="/images/feed-hoppers.jpg"
              alt="Feed hoppers and auger lines inside a broiler shed"
              fill
              sizes="100vw"
              className="object-cover opacity-55"
            />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
          <div className="shell relative flex h-full items-end pb-12">
            <div className="max-w-2xl">
              <p className="label text-paper/50">Manufacturing</p>
              <MaskText
                text="Two factories. Our own moulds."
                as="h2"
                className="h2 mt-4 text-paper"
              />
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/60">
                Injection moulding at Kondapur and Karimnagar, with tooling kept
                in-house so a design change does not wait on an outside vendor.
              </p>
            </div>
          </div>
        </div>

        <div className="shell grid gap-y-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "Moulding", v: "Two sites, in-house tooling" },
            { k: "Quality", v: "Checks at every stage, not one" },
            { k: "Material", v: "UV-stabilised, bird-safe polymer" },
            { k: "Dispatch", v: "Kondapur, Karimnagar, Nagole" },
          ].map((fact, i) => (
            <Reveal key={fact.k} delay={i * 0.05} className="border-t border-stone pt-4">
              <p className="label text-graphite/60">{fact.k}</p>
              <p className="mt-2 text-[15px] leading-snug text-ink">{fact.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Leadership ─────────────────────────────────────────── */}
      <section className="border-t border-stone bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="Leadership"
            title="The people who answer the phone."
            deck="A family business with a professional management layer — five people, all of whom have been on a farm this month."
            align="between"
          >
            <Link href="/about" className="link-underline text-sm font-medium">
              About the company
            </Link>
          </SectionOpener>

          <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {leadership.map((leader, i) => (
              <Reveal key={leader.name} delay={i * 0.05}>
                <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                  {leader.image && (
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      className="object-cover object-top"
                    />
                  )}
                </div>
                <p className="mt-4 border-t border-stone pt-3 text-[15px] font-medium text-ink">
                  {leader.name}
                </p>
                <p className="mt-1 text-xs leading-snug text-graphite">{leader.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────── */}
      <section className="border-t border-stone bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="From the farms"
            title="What buyers say, in their own words."
          />

          <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06} className="border-t border-ink pt-5">
                <blockquote className="font-serif text-[1.35rem] leading-snug tracking-tight text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <p className="label mt-5 text-graphite">
                  {t.name} <span className="text-stone">/</span> {t.location}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Media strip ────────────────────────────────────────── */}
      <section className="border-t border-stone bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="On film"
            title="What others say."
            deck="Trade television and exhibition channels have filmed this factory for over a decade — and our own reels come straight from the shop floor. Every film is credited to whoever made it."
            align="between"
          >
            <Button href="/media" variant="outline" icon={<ArrowUpRight size={15} />}>
              All coverage
            </Button>
          </SectionOpener>

          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <VideoFacade
                youtube={videos[0].youtube}
                title={videos[0].title}
                channel={videos[0].channel}
                note={videos[0].note}
                featured
              />
            </div>
            <div className="flex flex-col gap-10">
              {videos.slice(1, 3).map((v) => (
                <VideoFacade
                  key={v.id}
                  youtube={v.youtube}
                  title={v.title}
                  channel={v.channel}
                  note={v.note}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Reels ──────────────────────────────────────────────── */}
      <section className="border-t border-stone bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="Reels"
            title="From the floor, as we post it."
            deck="Factory walk-throughs, EC installations and farm handovers — filmed and posted by the company on Instagram."
            align="between"
          >
            <Button href="/media" variant="outline" icon={<ArrowUpRight size={15} />}>
              All media
            </Button>
          </SectionOpener>

          <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {reels.slice(0, 4).map((reel, i) => (
              <Reveal key={reel.id} delay={i * 0.05}>
                <ReelCard reel={reel} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink py-20 text-paper md:py-28">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-red" />
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MaskText
              text="Planning a farm, or upgrading a shed?"
              as="h2"
              className="h2 max-w-[18ch] text-paper"
            />
            <Reveal delay={0.1}>
              <p className="deck mt-6 text-paper/60">
                Tell us the bird count and the shed size. We will come back with a
                schedule and a price — not a catalogue.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button href="/contact" variant="solid" icon={<ArrowUpRight size={15} />}>
                  Start an enquiry
                </Button>
                <Button href={`tel:${site.ecSpecialist}`} variant="light">
                  EC desk &middot; {site.ecSpecialist}
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pl-10">
            <div className="border-t border-paper/15 pt-6">
              <p className="label text-paper/40">Direct lines</p>
              <ul className="mt-5 space-y-3">
                {site.phones.slice(0, 4).map((p) => (
                  <li key={p.number} className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-paper/50">{p.label}</span>
                    <a href={`tel:${p.number}`} className="text-paper hover:text-red">
                      {p.number}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={waLink("Hi, I would like to discuss poultry equipment.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm text-paper/70 hover:text-paper"
              >
                WhatsApp the team <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import PageHeader from "@/components/site/PageHeader";
import SectionOpener from "@/components/ui/SectionOpener";
import Reveal from "@/components/motion/Reveal";
import MaskText from "@/components/motion/MaskText";
import Button from "@/components/ui/Button";
import Parallax from "@/components/motion/Parallax";
import {
  leadership,
  principles,
  competencies,
  milestones,
  testimonials,
} from "@/content/company";
import { site, certifications } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — manufacturing poultry equipment since 1994",
  description:
    "Sai Krishna Poultry Equipments has manufactured plastic poultry equipment in Telangana since 1994. The company, the factories, the people and the record.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Three decades of moulding the same things better."
        deck="Sai Krishna Poultry Equipments is a family manufacturing business in Telangana. It has made plastic poultry equipment continuously since 1994, and it still makes it in its own factories."
        meta={[
          { label: "Founded", value: "1994, Hyderabad" },
          { label: "Sites", value: "2 factories, 1 depot" },
          { label: "Range", value: "35 products" },
          { label: "States served", value: "Telangana, Andhra Pradesh, beyond" },
        ]}
      />

      {/* Story */}
      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label text-graphite">The company</p>
            </Reveal>
            <div className="mt-6 space-y-5 body-copy">
              <Reveal delay={0.03}>
                <p>
                  In 1994 the business was a moulding machine, a shed, and a short
                  list of plastic parts that poultry farms kept breaking. The
                  insight was not complicated: the equipment on an Indian farm was
                  either imported and expensive, or local and fragile. There was
                  room in the middle.
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <p>
                  Thirty years later the same logic holds. The range runs to 35
                  products across seven categories, moulded at Kondapur and
                  Karimnagar, sold factory-direct to farms and dealers across
                  Telangana, Andhra Pradesh and beyond. The parts that break are
                  still the ones we think about most.
                </p>
              </Reveal>
              <Reveal delay={0.09}>
                <p>
                  What changed is the shed around the equipment. Between 2019 and
                  today the company moved from supplying components to designing
                  and installing complete environment-controlled houses — fan banks,
                  pad walls, drinker lines, feed lines and controllers, specified
                  against a shed plan and commissioned by our own crews.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-ink">
                  The company is still run by the families that started it, with a
                  management layer that came in to professionalise production
                  planning and project delivery. That combination — shop-floor
                  knowledge and formal operations — is the actual asset.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal y={18}>
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                  <Image
                    src="/images/factory-interior.jpg"
                    alt="Raw material stored inside the SKPE factory"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="label mt-3 text-graphite/70">
                  Kondapur works &middot; raw material intake
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 border-t border-stone pt-6">
                <p className="label text-graphite">Legal entity</p>
                <p className="mt-2 text-[15px] text-ink">{site.legal}</p>
                <p className="mt-1 text-sm text-graphite">
                  Trading as {site.name}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-stone bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="The record"
            title="Only the dates we can stand behind."
            deck="A short timeline, deliberately. These are years with a document, a photograph or a broadcast attached to them — not a marketing sequence."
          />

          <ol className="mt-14 border-t border-stone">
            {milestones.map((m, i) => (
              <Reveal
                key={m.year}
                as="li"
                delay={i * 0.04}
                className="grid gap-3 border-b border-stone py-6 md:grid-cols-12 md:gap-8"
              >
                <span className="label pt-1 text-red md:col-span-2">{m.year}</span>
                <h3 className="h3 md:col-span-4">{m.title}</h3>
                <p className="text-sm leading-relaxed text-graphite md:col-span-6">
                  {m.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Principles */}
      <section className="relative overflow-hidden bg-steel py-20 text-paper md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="What we hold to"
            tone="light"
            title="Three things that decide everything else."
            deck="These are not values on a wall. They are the three arguments that come up in every product meeting."
          />

          <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.index} delay={i * 0.06} className="border-t border-paper/20 pt-5">
                <span className="label text-red">{p.index}</span>
                <h3 className="mt-3 font-serif text-2xl leading-tight tracking-tight text-paper">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/60">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Competencies */}
      <section className="bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="Capability"
            title="What the company actually does."
            deck="Four functions, each with the specifics behind it."
          />

          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {competencies.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.04} className="border-t border-ink pt-5">
                <h3 className="font-serif text-2xl tracking-tight text-ink">{c.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-graphite">
                  {c.body}
                </p>
                <ul className="mt-5 space-y-2">
                  {c.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[14px] text-ink/80">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-red" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          {certifications.length > 0 && (
            <Reveal>
              <div className="mt-14 border-t border-stone pt-6">
                <p className="label text-graphite">Certification</p>
                <ul className="mt-3 flex flex-wrap gap-x-10 gap-y-2">
                  {certifications.map((c) => (
                    <li key={c.label} className="text-sm text-ink">
                      {c.label}
                      {c.reference && (
                        <span className="ml-2 text-graphite">({c.reference})</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Leadership */}
      <section className="border-t border-stone bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="Leadership"
            title="Five people, one management table."
            deck="Between them: three decades of shop-floor experience, an MBA in operations, and a management degree from Singapore."
          />

          <div className="mt-14 space-y-14">
            {leadership.map((leader, i) => (
              <Reveal
                key={leader.name}
                delay={0.03}
                className="grid gap-6 border-t border-stone pt-6 md:grid-cols-12 md:gap-10"
              >
                <div className="md:col-span-3">
                  <div className="relative aspect-[4/5] w-full max-w-[220px] overflow-hidden bg-stone">
                    {leader.image && (
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        sizes="220px"
                        className="object-cover object-top"
                      />
                    )}
                  </div>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-2xl leading-tight tracking-tight text-ink">
                    {leader.name}
                  </h3>
                  <p className="mt-2 text-sm text-graphite">{leader.role}</p>
                  {leader.credential && (
                    <p className="label mt-2 text-red">{leader.credential}</p>
                  )}
                </div>
                <p className="text-[15px] leading-relaxed text-ink/80 md:col-span-5">
                  {leader.bio}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team band */}
      <section className="relative h-[52vh] min-h-[340px] overflow-hidden bg-ink">
        <Parallax amount={8} className="absolute inset-0">
          <Image
            src="/images/team.jpg"
            alt="The SKPE team at the factory"
            fill
            sizes="100vw"
            className="object-cover opacity-70"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
        <div className="shell relative flex h-full items-end pb-10">
          <p className="label text-paper/60">
            Kondapur &middot; production, dispatch and sales teams
          </p>
        </div>
      </section>

      {/* All reviews */}
      <section className="bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="From the farms"
            title="Six buyers, in their own words."
            deck="Published reviews, reproduced as written. We have not added any."
          />

          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.04} className="border-t border-ink pt-5">
                <blockquote className="font-serif text-[1.25rem] leading-snug tracking-tight text-ink">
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

      <section className="border-t border-stone bg-paper py-16">
        <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <MaskText
            text="Come and see the factory."
            as="h2"
            className="h2 max-w-[20ch] text-ink"
          />
          <Button href="/contact" variant="ink" icon={<ArrowUpRight size={15} />}>
            Arrange a visit
          </Button>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import PageHeader from "@/components/site/PageHeader";
import SectionOpener from "@/components/ui/SectionOpener";
import Reveal from "@/components/motion/Reveal";
import MaskText from "@/components/motion/MaskText";
import Parallax from "@/components/motion/Parallax";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { ecAreas, ecProcess } from "@/content/company";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "EC farm solutions — environment-controlled sheds, designed and installed",
  description:
    "Tunnel ventilation, cooling pads, nipple drinker lines, automatic feeding, fogging and environment controllers — sized against your shed plan and installed by SKPE's own crews.",
  alternates: { canonical: "/ec-farm-solutions" },
};

const engineering = [
  { label: "Air speed over birds", value: "2.5 – 3.0 m/s in full tunnel" },
  { label: "Air exchange", value: "About one full air change per minute in summer" },
  { label: "Fan sizing", value: "9 – 11 CFM per sq ft of floor area" },
  { label: "Pad sizing", value: "1 m² of 150 mm pad per 6,400 m³/hr of fan" },
  { label: "Pad face velocity", value: "1.3 – 1.8 m/s design; never above 2.5" },
  { label: "Birds per nipple", value: "4 – 5 conservative, 10 – 15 at market weight" },
  { label: "Pan feeders", value: "55 – 100 birds per pan, by slaughter weight" },
];

const gallery = [
  { src: "/images/ec-shed-feeding.jpg", caption: "Pan feeder line, EC broiler house" },
  { src: "/images/chicks-drinking.jpg", caption: "Nipple drinker line, early brooding" },
  { src: "/images/chicks-feeding.jpg", caption: "Pan feeders and circulation fan" },
  { src: "/images/feed-hoppers.jpg", caption: "Feed hoppers and auger runs" },
  { src: "/images/installation.jpg", caption: "Installation, Telangana" },
];

export default function ECPage() {
  return (
    <>
      <PageHeader
        eyebrow="EC farm solutions"
        title="An EC shed is a system, not a shopping list."
        deck="Fans, pads, drinkers, feeders and controllers only work when they are sized together. We design against your shed plan, supply from our own factories, and install with our own crews."
        meta={[
          { label: "EC farms", value: "50+ installed" },
          { label: "Installation", value: "100% in-house" },
          { label: "States", value: "3" },
          { label: "Systems", value: "6 disciplines" },
        ]}
      />

      <section className="relative h-[56vh] min-h-[360px] overflow-hidden bg-ink">
        <Parallax amount={9} className="absolute inset-0">
          <Image
            src="/images/ec-shed-feeding.jpg"
            alt="Long perspective down an environment-controlled broiler shed"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-80"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
        <div className="shell relative flex h-full items-end pb-8">
          <p className="label text-paper/60">
            Tunnel-ventilated broiler house &middot; pan feeding and nipple lines
          </p>
        </div>
      </section>

      {/* What a shed needs */}
      <section className="bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="The six disciplines"
            title="What an environment-controlled shed actually contains."
            deck="Each of these is a separate engineering problem. They are only solved once, together, if one party owns all six."
          />

          <div className="mt-14 space-y-12">
            {ecAreas.map((area, i) => (
              <Reveal
                key={area.title}
                delay={0.03}
                className={`grid items-center gap-6 border-t border-stone pt-8 md:grid-cols-12 md:gap-10 ${
                  i % 2 === 1 ? "md:[&>figure]:order-2" : ""
                }`}
              >
                <div className="md:col-span-4">
                  <span className="label text-red">{area.index}</span>
                  <h3 className="h3 mt-3">{area.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-graphite">
                    {area.body}
                  </p>
                </div>
                <figure className="md:col-span-8">
                  <div className="relative aspect-[16/9] overflow-hidden bg-stone">
                    <Image
                      src={area.image}
                      alt={area.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 60vw"
                      className={
                        area.image.startsWith("/products/")
                          ? "object-contain bg-white p-6"
                          : "object-cover"
                      }
                    />
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-stone bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="How it runs"
            title="Design, supply, install — one party."
            deck="No design consultant handing over to a contractor handing over to a supplier. The team that sizes the shed is the team that commissions it."
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                  <Image
                    src="/images/chicks-drinking.jpg"
                    alt="Chicks drinking from a nipple line"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <p className="label mt-3 text-graphite/70">
                  Commissioned line &middot; day 6
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol>
                {ecProcess.map((step, i) => (
                  <Reveal
                    key={step.step}
                    as="li"
                    delay={i * 0.05}
                    className="border-t border-stone py-8 first:border-t-0 first:pt-0"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="label text-red">
                        0{i + 1} &middot; {step.step}
                      </span>
                    </div>
                    <h3 className="h3 mt-3">{step.title}</h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/80">
                      {step.body}
                    </p>
                  </Reveal>
                ))}
              </ol>

              <Reveal>
                <div className="mt-6 border-t border-stone pt-6">
                  <p className="label text-graphite">Sizing, in the open</p>
                  <dl className="mt-5 divide-y divide-stone">
                    {engineering.map((row) => (
                      <div
                        key={row.label}
                        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"
                      >
                        <dt className="text-[13px] text-graphite">{row.label}</dt>
                        <dd className="text-[13px] font-medium text-ink">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 text-[11px] leading-relaxed text-graphite/80">
                    These are the design rules we size against, consistent with Cobb
                    and Aviagen ventilation guidance and manufacturer datasheets.
                    Final figures are set from your shed section and fan schedule.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="border-t border-stone bg-paper py-20 md:py-24">
        <div className="shell">
          <SectionOpener
            eyebrow="On site"
            title="Installed, running, in sheds like yours."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal
                key={g.src + i}
                delay={i * 0.04}
                className={i === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <figure>
                  <div
                    className={`relative overflow-hidden bg-stone ${
                      i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={g.src}
                      alt={g.caption}
                      fill
                      sizes="(max-width: 640px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="label mt-2 text-graphite/70">
                    {g.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section className="relative overflow-hidden bg-ink py-20 text-paper md:py-28">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-red" />
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label text-paper/45">EC desk</p>
            <MaskText
              text="Send the shed plan. We will send a schedule."
              as="h2"
              className="h2 mt-4 max-w-[16ch] text-paper"
            />
            <p className="deck mt-5 text-paper/60">
              Length, width, bird count and target weight are enough to start. If
              you are still choosing a site, call and we will talk through the
              orientation and the pad wall first.
            </p>

            <div className="mt-8 border-t border-paper/15 pt-6">
              <p className="label text-paper/40">EC specialist, direct</p>
              <a
                href={`tel:${site.ecSpecialist}`}
                className="mt-2 block font-serif text-3xl text-paper hover:text-red"
              >
                {site.ecSpecialist}
              </a>
              <a
                href={waLink("Hi, I would like to discuss an EC farm system.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm text-paper/70 hover:text-paper"
              >
                WhatsApp the EC desk <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm tone="dark" defaultPurpose="EC farm system" />
          </div>
        </div>
      </section>
    </>
  );
}

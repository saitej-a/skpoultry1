import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";

import PageHeader from "@/components/site/PageHeader";
import SectionOpener from "@/components/ui/SectionOpener";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import Button from "@/components/ui/Button";
import { locations } from "@/lib/site";

export const metadata: Metadata = {
  title: "Manufacturing — two factories in Telangana",
  description:
    "Injection moulding at Kondapur and Karimnagar, with in-house tooling, staged quality checks and a Hyderabad sales depot. The plants behind the SKPE range.",
  alternates: { canonical: "/manufacturing" },
};

const capability = [
  {
    title: "Injection moulding",
    body: "Both sites run moulding machines sized for the range — from a 140 mm baby chick drinker to a 910 mm live-bird crate. Material is bought as virgin polymer and stabilised for outdoor shed use.",
    points: ["Two moulding sites", "UV-stabilised grades", "Bird-safe, non-toxic material"],
  },
  {
    title: "Tooling, in-house",
    body: "Moulds are maintained and modified on site. When a part needs a change — a thicker rib, a wider lip, a different gate — the tool is opened here rather than sent out.",
    points: ["Mould maintenance on site", "Design changes without a vendor", "Spare tooling for high-volume parts"],
  },
  {
    title: "Quality control",
    body: "Inspection runs through the batch, not only at the end: incoming material, first-off samples, dimensional checks, and a finished-goods check before packing.",
    points: ["Material verification on intake", "First-off and in-process checks", "Dimensional accuracy per batch"],
  },
  {
    title: "Storage and dispatch",
    body: "Finished goods are held at Kondapur and at the Nagole depot, so a Hyderabad order can be collected the same week and a dealer order consolidated onto one truck.",
    points: ["Kondapur dispatch", "Nagole counter sales", "Consolidated dealer loads"],
  },
];

const quality = [
  "Raw material checked against grade on intake",
  "First-off sample inspected before a run continues",
  "Wall thickness and critical dimensions measured per batch",
  "Assembly fit tested on multi-part items",
  "Finished goods inspected before packing",
  "Spares held for the fast-moving parts across the range",
];

export default function ManufacturingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Manufacturing"
        title="Two factories, and the tooling that feeds them."
        deck="Kondapur and Karimnagar mould the range. A depot at Nagole keeps Hyderabad supplied. Nothing in the catalogue is bought in finished and rebadged."
        meta={[
          { label: "Factory 1", value: "Kondapur, Medak" },
          { label: "Factory 2", value: "Karimnagar" },
          { label: "Depot", value: "Nagole, Hyderabad" },
          { label: "Process", value: "Injection moulding" },
        ]}
      />

      <section className="relative h-[52vh] min-h-[340px] overflow-hidden bg-ink">
        <Parallax amount={8} className="absolute inset-0">
          <Image
            src="/images/factory-interior.jpg"
            alt="Factory interior with raw material and steel roof trusses"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-70"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
        <div className="shell relative flex h-full items-end pb-8">
          <p className="label text-paper/60">Kondapur works &middot; material intake</p>
        </div>
      </section>

      {/* Sites */}
      <section className="bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="Where we are"
            title="Three sites, three jobs."
            deck="Two factories and a depot. The addresses are the ones on the letterhead, and the phones reach a desk, not a call centre."
          />

          <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {locations.map((loc, i) => (
              <Reveal
                key={loc.id}
                delay={i * 0.05}
                className="flex flex-col border-t border-ink pt-5"
              >
                <span className="label text-graphite">{loc.kind}</span>
                <h3 className="mt-2 font-serif text-3xl tracking-tight text-ink">
                  {loc.name}
                </h3>
                <address className="mt-4 not-italic text-sm leading-relaxed text-ink/80">
                  {loc.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>

                <div className="mt-4 space-y-1">
                  {loc.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p}`}
                      className="block text-sm text-ink hover:text-red"
                    >
                      {p}
                    </a>
                  ))}
                </div>

                {loc.note && (
                  <p className="mt-4 text-[13px] leading-relaxed text-graphite">
                    {loc.note}
                  </p>
                )}

                <a
                  href={loc.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label mt-6 inline-flex items-center gap-2 text-red hover:underline underline-offset-4"
                >
                  <MapPin size={13} /> Open in Maps
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capability */}
      <section className="border-t border-stone bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="Capability"
            title="What happens between polymer and pallet."
            deck="Described as it is. We publish no tonnage or output figures, because the numbers that matter to a buyer are dimensional and material — not annual."
          />

          <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {capability.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.04} className="border-t border-stone pt-5">
                <h3 className="font-serif text-2xl tracking-tight text-ink">{c.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-graphite">
                  {c.body}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.points.map((p) => (
                    <li
                      key={p}
                      className="border border-stone px-3 py-1.5 text-[12px] text-ink/70"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality */}
      <section className="relative overflow-hidden bg-steel py-20 text-paper md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label text-paper/45">Quality assurance</p>
            <h2 className="h2 mt-4 text-paper">
              Six checks, not one.
            </h2>
            <p className="deck mt-5 text-paper/60">
              A final inspection catches what a process did not. We check through
              the run, because a batch that is wrong is expensive whether it is
              caught at the end or not.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="light" icon={<ArrowUpRight size={15} />}>
                Request a sample
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-paper/15">
              {quality.map((q, i) => (
                <Reveal
                  key={q}
                  as="li"
                  delay={i * 0.03}
                  className="flex items-baseline gap-5 border-b border-paper/15 py-4"
                >
                  <span className="label w-6 shrink-0 text-red">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] leading-relaxed text-paper/80">{q}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Logistics */}
      <section className="bg-paper py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionOpener
              eyebrow="Logistics"
              title="Factory-direct means shorter distances."
              deck="Orders move from Kondapur or Karimnagar straight to the farm or the dealer, and Hyderabad counter sales run out of Nagole."
            />
            <div className="mt-8 space-y-4">
              {[
                { k: "Dealer loads", v: "Consolidated from one site onto a single truck." },
                { k: "Farm deliveries", v: "Direct from the factory that moulds the item." },
                { k: "Spares", v: "Held across the range, dispatched from Kondapur." },
                { k: "Coverage", v: "Telangana, Andhra Pradesh and neighbouring states." },
              ].map((row, i) => (
                <Reveal key={row.k} delay={i * 0.04} className="flex gap-6 border-t border-stone pt-3">
                  <span className="label w-32 shrink-0 text-graphite">{row.k}</span>
                  <span className="text-sm leading-relaxed text-ink/80">{row.v}</span>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal y={18}>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                  <Image
                    src="/images/feed-hoppers.jpg"
                    alt="Feed hoppers and auger lines in a poultry shed"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="label mt-3 text-graphite/70">
                  Feed hoppers, installed
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

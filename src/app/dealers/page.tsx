import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import PageHeader from "@/components/site/PageHeader";
import SectionOpener from "@/components/ui/SectionOpener";
import Reveal from "@/components/motion/Reveal";
import MaskText from "@/components/motion/MaskText";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { dealerBenefits } from "@/content/company";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dealers — the SKPE dealer programme",
  description:
    "Factory-direct supply, dealer margins, display support and training across Telangana and Andhra Pradesh. Apply to stock the SKPE poultry equipment range.",
  alternates: { canonical: "/dealers" },
};

export default function DealersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dealer programme"
        title="Let's shake hands on it."
        deck="We are growing the dealer network deliberately — one good dealer per territory, supplied factory-direct, supported with displays and training on the full range including EC systems."
        meta={[
          { label: "Supply", value: "Factory-direct" },
          { label: "Territory", value: "Telangana & Andhra Pradesh" },
          { label: "Support", value: "Displays, print, training" },
          { label: "Range", value: "35 products" },
        ]}
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="shell">
          <SectionOpener
            eyebrow="What a dealer gets"
            title="Six things, in plain terms."
            deck="No joining fee, no minimum container. What we ask in return is that the range is stocked properly and the products are explained honestly."
          />

          <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {dealerBenefits.map((b, i) => (
              <Reveal
                key={b.title}
                delay={i * 0.04}
                className="border-t border-ink pt-5"
              >
                <span className="label text-red">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-serif text-2xl leading-tight tracking-tight text-ink">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite">{b.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-stone bg-paper py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label text-graphite">Who it suits</p>
            <ul className="mt-5 divide-y divide-stone border-t border-stone">
              {[
                "Agri-input dealers already selling to poultry farms",
                "Hatchery and feed distributors with a farm customer base",
                "EC contractors who install sheds and need a supply line",
                "Regional traders with storage and a delivery vehicle",
              ].map((item) => (
                <li key={item} className="py-3 text-[15px] leading-relaxed text-ink/85">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-stone p-6 md:p-8">
              <p className="label text-graphite">Apply</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/85">
                Tell us your town, what you already stock, and roughly how many
                farms you supply. We will call you back within two working days.
              </p>
              <div className="mt-8">
                <EnquiryForm
                  defaultPurpose="Dealer enquiry"
                  defaultInterest="Dealer programme"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-16 text-paper md:py-20">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-red" />
        <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <MaskText
              text="Would rather just talk?"
              as="h2"
              className="h2 max-w-[14ch] text-paper"
            />
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/60">
              The sales desk answers between 9 and 9, Monday to Saturday.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={`tel:${site.phones[0].number}`} className="btn btn-solid">
              {site.phones[0].number}
            </a>
            <a
              href={waLink("Hi, I am interested in becoming an SKPE dealer.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-light"
            >
              WhatsApp <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

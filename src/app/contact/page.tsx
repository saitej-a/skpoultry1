import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";

import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/motion/Reveal";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { site, locations, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — three sites across Telangana",
  description:
    "Call the head office at Kondapur, the Karimnagar factory or the Nagole depot in Hyderabad. Direct lines, email, working hours and an enquiry form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Three sites. Real phone numbers."
        deck="A factory and head office at Kondapur, a second factory at Karimnagar, and a sales depot at Nagole in Hyderabad. The numbers below reach a desk."
        meta={[
          { label: "Hours", value: "Mon – Sat, 9:00 – 21:00" },
          { label: "Sunday", value: "Closed" },
          { label: "Email", value: site.email },
          { label: "EC desk", value: site.ecSpecialist },
        ]}
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label text-graphite">Enquiries</p>
            <h2 className="h2 mt-4">Tell us what the shed needs.</h2>
            <p className="deck mt-5">
              Bird count, shed size, and what you are replacing. That is enough for
              us to come back with a price and a lead time.
            </p>

            <div className="mt-10 space-y-4 border-t border-stone pt-6">
              <div className="flex items-baseline justify-between gap-6">
                <span className="label text-graphite">Head office</span>
                <a
                  href={`tel:${site.phones[0].number}`}
                  className="text-[15px] text-ink hover:text-red"
                >
                  {site.phones[0].number}
                </a>
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <span className="label text-graphite">Kondapur works</span>
                <a
                  href={`tel:${site.phones[1].number}`}
                  className="text-[15px] text-ink hover:text-red"
                >
                  {site.phones[1].number}
                </a>
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <span className="label text-graphite">EC desk</span>
                <a
                  href={`tel:${site.ecSpecialist}`}
                  className="text-[15px] text-ink hover:text-red"
                >
                  {site.ecSpecialist}
                </a>
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <span className="label text-graphite">Email</span>
                <a
                  href={site.emailHref}
                  className="text-[15px] text-ink hover:text-red"
                >
                  {site.email}
                </a>
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <span className="label text-graphite">Hours</span>
                <span className="text-[15px] text-ink">{site.hours}</span>
              </div>
            </div>

            <a
              href={waLink("Hi, I would like to enquire about poultry equipment.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-red"
            >
              WhatsApp the team <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-stone p-6 md:p-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-stone bg-paper py-16 md:py-24">
        <div className="shell">
          <p className="label text-graphite">Where to find us</p>
          <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-3">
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
                  <p className="mt-3 text-[13px] leading-relaxed text-graphite">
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
    </>
  );
}

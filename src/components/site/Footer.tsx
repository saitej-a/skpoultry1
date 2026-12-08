import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { site, locations, waLink } from "@/lib/site";
import { categoryMeta, categoryOrder, countByCategory } from "@/content/products";

export default function Footer() {
  const counts = countByCategory();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t-2 border-red bg-ink text-paper">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-paper/55">
              Plastic poultry equipment manufactured in Telangana since 1994, and
              complete environment-controlled farm systems designed, supplied and
              installed by our own crews.
            </p>
            <div className="label mt-8 flex flex-col gap-1 text-paper/40">
              <span>{site.legal}</span>
              <span>Kondapur &middot; Karimnagar &middot; Nagole</span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="label text-paper/40">Range</p>
            <ul className="mt-5 space-y-3">
              {categoryOrder.map((c) => (
                <li key={c}>
                  <Link
                    href={`/products?category=${c}`}
                    className="flex items-baseline justify-between gap-4 text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    <span>{categoryMeta[c].label}</span>
                    <span className="label text-paper/25">{counts[c]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="label text-paper/40">Sites</p>
            <ul className="mt-5 space-y-4">
              {locations.map((loc) => (
                <li key={loc.id} className="text-sm text-paper/70">
                  <span className="block text-paper">{loc.name}</span>
                  <span className="block text-xs leading-relaxed text-paper/40">
                    {loc.kind}
                  </span>
                  <a
                    href={`tel:${loc.phones[0]}`}
                    className="mt-1 block text-xs text-paper/55 hover:text-paper"
                  >
                    {loc.phones[0]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="label text-paper/40">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-paper/70">
              <li>
                <a href={site.emailHref} className="hover:text-paper">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-paper"
                >
                  Instagram <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-paper"
                >
                  Facebook <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-paper"
                >
                  LinkedIn <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-paper/10 pt-6 text-paper/35 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">
            &copy; {site.founded}–{year} {site.name}
          </p>
          <p className="label">
            Manufactured in Telangana, India
          </p>
          <Link href="/contact" className="label hover:text-paper">
            Enquiries &rarr;
          </Link>
        </div>
      </div>
    </footer>
  );
}

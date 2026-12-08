"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { site } from "@/lib/site";

const links = [
  { href: "/products", label: "Products" },
  { href: "/ec-farm-solutions", label: "EC Farm" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/about", label: "About" },
  { href: "/media", label: "Media" },
  { href: "/dealers", label: "Dealers" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-paper transition-[background-color,height,border-color,backdrop-filter] duration-500 ${
          scrolled
            ? "h-16 border-b border-paper/10 bg-ink/95 backdrop-blur-md md:h-[72px]"
            : "h-[76px] border-b border-transparent bg-transparent md:h-[88px]"
        }`}
      >
        <div className="shell flex h-full items-center justify-between">
          <Link
            href="/"
            aria-label={`${site.name} — home`}
            className="group flex items-center"
          >
            <Logo tone="light" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {links.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className="group relative py-2 text-[13px] font-medium tracking-tight text-paper/75 transition-colors hover:text-paper"
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[2px] w-full origin-left bg-red transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn btn-solid hidden h-10 px-5 sm:inline-flex"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center border border-paper/25 text-paper transition-colors hover:bg-paper hover:text-ink lg:hidden"
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] bg-ink text-paper transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="shell flex h-[76px] items-center justify-between">
          <Logo tone="light" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center border border-paper/25"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Mobile" className="shell mt-6 flex flex-col">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-baseline justify-between border-b border-paper/10 py-4"
              style={{
                transitionDelay: `${i * 40}ms`,
              }}
            >
              <span className="font-serif text-3xl">{link.label}</span>
              <span className="label text-paper/35">
                0{i + 1}
              </span>
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-6 font-serif text-3xl text-red"
          >
            Contact
          </Link>
        </nav>

        <div className="shell absolute inset-x-0 bottom-8">
          <div className="label flex flex-col gap-2 text-paper/45">
            <a href={`tel:${site.phones[0].number}`} className="hover:text-paper">
              {site.phones[0].number}
            </a>
            <a href={site.emailHref} className="hover:text-paper">
              {site.email}
            </a>
            <span className="text-paper/30">Hyderabad, Telangana</span>
          </div>
        </div>
      </div>
    </>
  );
}

"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { categoryOrder, categoryMeta } from "@/content/products";

type Tone = "light" | "dark";

type Props = {
  tone?: Tone;
  defaultInterest?: string;
  defaultPurpose?: string;
  compact?: boolean;
};

const purposes = ["Product enquiry", "EC farm system", "Dealer enquiry", "Service / spares"];

export default function EnquiryForm({
  tone = "light",
  defaultInterest = "",
  defaultPurpose = "Product enquiry",
  compact = false,
}: Props) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [whatsappHref, setWhatsappHref] = useState(waLink());
  const [values, setValues] = useState({
    name: "",
    phone: "",
    location: "",
    purpose: defaultPurpose,
    interest: defaultInterest,
    message: "",
    company: "",
  });

  const dark = tone === "dark";
  const field = `w-full border-b bg-transparent px-0 py-3 text-[15px] outline-none transition-colors placeholder:text-graphite/60 focus:border-red ${
    dark
      ? "border-paper/20 text-paper placeholder:text-paper/35"
      : "border-stone text-ink"
  }`;
  const labelCls = `label mb-1 block ${dark ? "text-paper/45" : "text-graphite"}`;

  function update(key: keyof typeof values, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function buildWhatsapp() {
    const lines = [
      `${values.purpose || "Enquiry"} — ${values.interest || "general"}`,
      `Name: ${values.name || "-"}`,
      `Phone: ${values.phone || "-"}`,
      values.location ? `Location: ${values.location}` : "",
      values.message ? `Message: ${values.message}` : "",
    ].filter(Boolean);
    return waLink(lines.join("\n"));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;

    setState("sending");
    setErrorMsg("");
    const fallback = buildWhatsapp();
    setWhatsappHref(fallback);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, page: window.location.pathname }),
      });

      if (res.ok) {
        setState("sent");
        return;
      }

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setErrorMsg(
        data.error === "not_configured"
          ? "The enquiry inbox is not connected yet, so nothing was sent. Use WhatsApp below and we will pick it up straight away."
          : "That did not go through. Nothing was sent — use WhatsApp or call instead.",
      );
      setState("error");
    } catch {
      setErrorMsg(
        "No connection to the server. Nothing was sent — use WhatsApp or call instead.",
      );
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div
        className={`border p-8 ${dark ? "border-paper/20 bg-paper/[0.03]" : "border-stone bg-white/60"}`}
        role="status"
      >
        <p className={`label ${dark ? "text-red" : "text-red"}`}>Enquiry received</p>
        <p className={`h3 mt-3 ${dark ? "text-paper" : "text-ink"}`}>
          Thank you — we have your details.
        </p>
        <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-paper/60" : "text-graphite"}`}>
          Someone from the team will call you on {values.phone || "the number you gave"} during
          working hours. If it is urgent, call{" "}
          <a href={`tel:${site.phones[0].number}`} className="underline decoration-red underline-offset-4">
            {site.phones[0].number}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate>
      <div className={`grid gap-x-8 gap-y-6 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label className={labelCls} htmlFor="ef-name">
            Name
          </label>
          <input
            id="ef-name"
            required
            autoComplete="name"
            className={field}
            placeholder="Your name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </div>

        <div>
          <label className={labelCls} htmlFor="ef-phone">
            Phone
          </label>
          <input
            id="ef-phone"
            required
            inputMode="tel"
            autoComplete="tel"
            className={field}
            placeholder="10-digit mobile"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </div>

        <div>
          <label className={labelCls} htmlFor="ef-location">
            Farm / town
          </label>
          <input
            id="ef-location"
            className={field}
            placeholder="Village, district"
            value={values.location}
            onChange={(e) => update("location", e.target.value)}
          />
        </div>

        <div>
          <label className={labelCls} htmlFor="ef-purpose">
            Enquiry type
          </label>
          <select
            id="ef-purpose"
            className={`${field} ${dark ? "[&>option]:text-ink" : ""}`}
            value={values.purpose}
            onChange={(e) => update("purpose", e.target.value)}
          >
            {purposes.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className={compact ? "" : "sm:col-span-2"}>
          <label className={labelCls} htmlFor="ef-interest">
            Product or system
          </label>
          <input
            id="ef-interest"
            className={field}
            placeholder={
              defaultInterest ||
              "e.g. Jumbo drinker, cone fan, full EC shed"
            }
            value={values.interest}
            onChange={(e) => update("interest", e.target.value)}
            list="ef-interests"
          />
          <datalist id="ef-interests">
            {categoryOrder.map((c) => (
              <option key={c} value={categoryMeta[c].label} />
            ))}
          </datalist>
        </div>

        <div className={compact ? "" : "sm:col-span-2"}>
          <label className={labelCls} htmlFor="ef-message">
            Details
          </label>
          <textarea
            id="ef-message"
            rows={3}
            className={field}
            placeholder="Bird count, shed size, quantities, timeline"
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
          />
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="ef-company">Company</label>
        <input
          id="ef-company"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={(e) => update("company", e.target.value)}
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className={`btn ${dark ? "btn-solid" : "btn-ink"} disabled:opacity-60`}
        >
          {state === "sending" ? (
            <>
              <Loader2 size={14} className="animate-spin" /> Sending
            </>
          ) : (
            <>
              Send enquiry <ArrowRight size={14} />
            </>
          )}
        </button>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-[13px] underline decoration-1 underline-offset-4 ${
            dark ? "text-paper/60 hover:text-paper" : "text-graphite hover:text-ink"
          }`}
        >
          Or message on WhatsApp
        </a>
      </div>

      {state === "error" && (
        <div
          role="alert"
          className="mt-6 border-l-2 border-red pl-4 text-sm leading-relaxed"
        >
          <p className={dark ? "text-paper/75" : "text-ink"}>{errorMsg}</p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-medium text-red underline underline-offset-4"
          >
            Send these details on WhatsApp instead
          </a>
        </div>
      )}

      <p className={`mt-5 text-[11px] leading-relaxed ${dark ? "text-paper/35" : "text-graphite/70"}`}>
        We use your number only to answer this enquiry. Nothing is stored here —
        the form writes to our enquiry sheet, or hands you a WhatsApp message if
        that link is not configured.
      </p>
    </form>
  );
}

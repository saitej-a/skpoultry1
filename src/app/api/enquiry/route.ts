import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  phone?: string;
  location?: string;
  purpose?: string;
  interest?: string;
  message?: string;
  page?: string;
  company?: string;
};

export async function POST(request: Request) {
  let payload: Payload;

  try {
    payload = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const name = String(payload.name ?? "").trim().slice(0, 120);
  const phone = String(payload.phone ?? "").trim().slice(0, 40);
  const digits = phone.replace(/\D/g, "");

  if (name.length < 2 || digits.length < 8) {
    return NextResponse.json({ error: "invalid_details" }, { status: 400 });
  }

  // Honeypot: accept silently so bots get no signal.
  if (payload.company) {
    return NextResponse.json({ ok: true });
  }

  const endpoint = process.env.SHEET_WEBHOOK_URL;
  if (!endpoint) {
    console.warn(
      "[enquiry] SHEET_WEBHOOK_URL is not set — submission was not stored.",
    );
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const record = {
    submittedAt: new Date().toISOString(),
    name,
    phone,
    location: String(payload.location ?? "").trim().slice(0, 160),
    purpose: String(payload.purpose ?? "").trim().slice(0, 80),
    interest: String(payload.interest ?? "").trim().slice(0, 160),
    message: String(payload.message ?? "").trim().slice(0, 2000),
    page: String(payload.page ?? "").trim().slice(0, 200),
    source: "website",
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
      redirect: "follow",
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("[enquiry] sheet webhook responded", res.status);
      return NextResponse.json({ error: "upstream_failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[enquiry] sheet webhook unreachable", error);
    return NextResponse.json({ error: "upstream_failed" }, { status: 502 });
  }
}

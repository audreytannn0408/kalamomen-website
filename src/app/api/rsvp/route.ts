import { NextResponse } from "next/server";
import { getClientBySlug } from "@/lib/clients";

interface RsvpBody {
  slug?: string;
  name?: string;
  attendance?: "hadir" | "tidak_hadir" | "ragu";
  guests?: number;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RsvpBody;
    const slug = String(body.slug || "").trim();
    const name = String(body.name || "").trim();
    const attendance = body.attendance || "hadir";
    const guests = Math.max(1, Math.min(20, Number(body.guests) || 1));
    const message = String(body.message || "").trim();

    if (!slug || !name) {
      return NextResponse.json(
        { ok: false, error: "Slug and guest name are required." },
        { status: 400 }
      );
    }

    const client = getClientBySlug(slug);
    if (!client) {
      return NextResponse.json(
        { ok: false, error: "Invitation not found." },
        { status: 404 }
      );
    }

    const payload = {
      timestamp: new Date().toISOString(),
      slug: client.slug,
      couple: client.couple.displayNames,
      name,
      attendance,
      guests: attendance === "tidak_hadir" ? 0 : guests,
      message,
    };

    const webhookUrl = client.rsvp.webhookUrl?.trim();
    if (webhookUrl && webhookUrl.startsWith("https://script.google.com/")) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        redirect: "follow",
      });

      if (!res.ok) {
        return NextResponse.json(
          { ok: true, synced: false, warning: `Sheets webhook returned ${res.status}`, entry: payload },
          { status: 200 }
        );
      }

      return NextResponse.json({ ok: true, synced: true, entry: payload });
    }

    return NextResponse.json({ ok: true, synced: false, demo: true, entry: payload });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Invalid RSVP request." },
      { status: 500 }
    );
  }
}

"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  buildGoogleCalendarUrl,
  type ClientInviteConfig,
  type WishEntry,
} from "@/lib/client-schema";
import type { ThemePreset } from "@/lib/theme-presets";

interface Props {
  config: ClientInviteConfig;
  theme: ThemePreset;
}

const COPY = {
  id: {
    weddingEyebrow: "UNDANGAN PERNIKAHAN",
    engagementEyebrow: "UNDANGAN LAMARAN",
    dear: "Kepada Yth. Bapak/Ibu/Saudara/i",
    defaultGuest: "Tamu Undangan",
    scrollCta: "Lihat Detail Acara",
    saveDate: "Simpan ke Google Calendar",
    days: "Hari",
    hours: "Jam",
    minutes: "Menit",
    seconds: "Detik",
    coupleEyebrow: "MEMPELAI",
    coupleTitle: "Dua Cerita, Satu Janji",
    brideLabel: "Mempelai Wanita",
    groomLabel: "Mempelai Pria",
    storyEyebrow: "KISAH KAMI",
    storyTitle: "Perjalanan Menuju Hari Ini",
    scheduleEyebrow: "RANGKAIAN ACARA",
    scheduleTitle: "Waktu & Lokasi",
    openMaps: "Buka Google Maps",
    dressEyebrow: "DRESS CODE",
    dressTitle: "Palet Warna Busana",
    galleryEyebrow: "GALERI",
    galleryTitle: "Potret & Ilustrasi",
    giftEyebrow: "TANDA KASIH",
    giftTitle: "Wedding Gift",
    copyAccount: "Salin No. Rekening",
    copied: "Tersalin!",
    giftAddressLabel: "Alamat Pengiriman Kado",
    rsvpEyebrow: "KONFIRMASI KEHADIRAN",
    rsvpTitle: "RSVP & Ucapan Doa",
    rsvpDeadlinePrefix: "Mohon konfirmasi sebelum",
    nameLabel: "Nama Lengkap",
    namePlaceholder: "Contoh: Ibu Sinta & Keluarga",
    attendanceLabel: "Kehadiran",
    hadir: "Hadir",
    ragu: "Masih Ragu",
    tidak_hadir: "Berhalangan",
    guestsLabel: "Jumlah Tamu",
    wishLabel: "Ucapan & Doa",
    wishPlaceholder: "Tulis doa terbaik untuk kedua mempelai...",
    submitBtn: "Kirim Konfirmasi & Ucapan",
    submittingBtn: "Mengirim...",
    thanksTitle: "Terima kasih atas konfirmasinya!",
    thanksSynced: "RSVP & ucapanmu sudah tersimpan otomatis ke daftar tamu.",
    thanksDemo: "RSVP & ucapanmu sudah tampil di dinding ucapan (mode preview).",
    wishesTitle: "Ucapan & Doa Tamu",
    guestsUnit: "tamu",
    craftedBy: "Dilukis & dirangkai oleh",
  },
  en: {
    weddingEyebrow: "WEDDING INVITATION",
    engagementEyebrow: "ENGAGEMENT INVITATION",
    dear: "Dear Honored Guest,",
    defaultGuest: "Our Beloved Guest",
    scrollCta: "Explore Event Details",
    saveDate: "Add to Google Calendar",
    days: "Days",
    hours: "Hours",
    minutes: "Mins",
    seconds: "Secs",
    coupleEyebrow: "THE COUPLE",
    coupleTitle: "Two Stories, One Promise",
    brideLabel: "The Bride",
    groomLabel: "The Groom",
    storyEyebrow: "OUR STORY",
    storyTitle: "How We Got Here",
    scheduleEyebrow: "THE CELEBRATION",
    scheduleTitle: "Schedule & Venues",
    openMaps: "Open Google Maps",
    dressEyebrow: "DRESS CODE",
    dressTitle: "Attire Color Palette",
    galleryEyebrow: "GALLERY",
    galleryTitle: "Moments & Artwork",
    giftEyebrow: "WEDDING GIFT",
    giftTitle: "A Note on Gifts",
    copyAccount: "Copy Account Number",
    copied: "Copied!",
    giftAddressLabel: "Gift Delivery Address",
    rsvpEyebrow: "RSVP",
    rsvpTitle: "Confirm Attendance & Wishes",
    rsvpDeadlinePrefix: "Kindly respond by",
    nameLabel: "Full Name",
    namePlaceholder: "e.g. Mr. Rama & Family",
    attendanceLabel: "Will you attend?",
    hadir: "Joyfully Accepts",
    ragu: "Still Deciding",
    tidak_hadir: "Regretfully Declines",
    guestsLabel: "Number of Guests",
    wishLabel: "Wishes & Prayers",
    wishPlaceholder: "Leave a warm note for the couple...",
    submitBtn: "Send RSVP & Wish",
    submittingBtn: "Sending...",
    thanksTitle: "Thank you for your RSVP!",
    thanksSynced: "Your response has been synced to the couple's guest list.",
    thanksDemo: "Your wish has been added to the guestbook below.",
    wishesTitle: "Guest Wishes",
    guestsUnit: "guest(s)",
    craftedBy: "Crafted with love by",
  },
} as const;

function useCountdown(targetIso: string) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return useMemo(() => {
    if (now === null) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    const diff = Math.max(0, new Date(targetIso).getTime() - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  }, [now, targetIso]);
}

export function ClientInvite({ config, theme }: Props) {
  const searchParams = useSearchParams();
  const guestParam = (searchParams.get("to") || "").trim();
  const t = COPY[config.lang] || COPY.id;
  const countdown = useCountdown(config.event.dateISO);
  const calendarUrl = useMemo(() => buildGoogleCalendarUrl(config), [config]);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption?: string } | null>(null);

  // RSVP state
  const [rsvpName, setRsvpName] = useState(guestParam);
  const [attendance, setAttendance] = useState<"hadir" | "tidak_hadir" | "ragu">("hadir");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [rsvpResult, setRsvpResult] = useState<{ ok: boolean; synced?: boolean; error?: string } | null>(null);
  const [wishes, setWishes] = useState<WishEntry[]>(config.rsvp.initialWishes || []);

  useEffect(() => {
    if (guestParam && !rsvpName) {
      setRsvpName(guestParam);
    }
  }, [guestParam, rsvpName]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`kala-wishes-${config.slug}`);
      if (saved) {
        const parsed = JSON.parse(saved) as WishEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes([...parsed, ...(config.rsvp.initialWishes || [])]);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [config.slug, config.rsvp.initialWishes]);

  async function handleCopy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // fallback
    }
  }

  async function handleRsvpSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!rsvpName.trim()) return;
    setSubmitting(true);
    setRsvpResult(null);

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: config.slug,
          name: rsvpName.trim(),
          attendance,
          guests: attendance === "tidak_hadir" ? 0 : guests,
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as { ok: boolean; synced?: boolean; error?: string };
      if (!data.ok) {
        setRsvpResult({ ok: false, error: data.error || "Gagal mengirim RSVP." });
        return;
      }

      const newWish: WishEntry = {
        id: `local-${Date.now()}`,
        name: rsvpName.trim(),
        attendance,
        guests: attendance === "tidak_hadir" ? 0 : guests,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      };

      setWishes((prev) => [newWish, ...prev]);
      try {
        const prevLocal = JSON.parse(window.localStorage.getItem(`kala-wishes-${config.slug}`) || "[]") as WishEntry[];
        window.localStorage.setItem(`kala-wishes-${config.slug}`, JSON.stringify([newWish, ...prevLocal].slice(0, 20)));
      } catch {
        // ignore
      }

      setRsvpResult({ ok: true, synced: data.synced });
      setMessage("");
    } catch {
      setRsvpResult({ ok: false, error: "Koneksi bermasalah. Silakan coba lagi." });
    } finally {
      setSubmitting(false);
    }
  }

  const headingClass =
    theme.headingFont === "script"
      ? "font-script text-5xl sm:text-7xl leading-[1.02]"
      : "font-display text-4xl sm:text-6xl tracking-tight leading-[1.05]";

  const eyebrow = config.eventType === "engagement" ? t.engagementEyebrow : t.weddingEyebrow;
  const guestDisplay = guestParam || t.defaultGuest;

  return (
    <div
      className={`min-h-screen transition-colors ${theme.isDark ? "" : "invite-paper"}`}
      style={{ backgroundColor: theme.bg, color: theme.ink }}
    >
      {/* HERO — Direct open illustrated invitation, ZERO closed envelope */}
      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <div className="mx-auto max-w-4xl">
          <div
            className="overflow-hidden rounded-[28px] border shadow-card"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <div className="grid items-stretch md:grid-cols-[1.05fr_1fr]">
              {/* Illustrated Artwork */}
              <div className="relative min-h-[380px] sm:min-h-[460px] md:min-h-[560px]">
                <img
                  src={theme.heroImage}
                  alt={`${config.couple.displayNames} — ${theme.title}`}
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 md:hidden"
                  style={{
                    background: `linear-gradient(to top, ${theme.surface}, transparent)`,
                  }}
                />
              </div>

              {/* Invitation Cover Copy */}
              <div className="flex flex-col justify-between p-7 text-center sm:p-10 md:p-12">
                <div className="space-y-4">
                  <p
                    className="text-[11px] font-semibold tracking-[0.28em] uppercase"
                    style={{ color: theme.primary }}
                  >
                    {eyebrow}
                  </p>
                  <div
                    className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border font-display text-sm tracking-widest"
                    style={{ borderColor: theme.border, color: theme.primary, backgroundColor: theme.surfaceAlt }}
                  >
                    {config.couple.monogram}
                  </div>
                  <h1 className={headingClass} style={{ color: theme.ink }}>
                    {config.couple.displayNames}
                  </h1>
                  <p className="font-display text-lg italic sm:text-xl" style={{ color: theme.muted }}>
                    {config.event.dateDisplay}
                  </p>
                  <p className="text-xs tracking-[0.2em] uppercase" style={{ color: theme.muted }}>
                    {config.event.city}
                  </p>
                </div>

                {/* Personalized Guest Greeting */}
                <div
                  className="my-7 rounded-2xl border px-5 py-4"
                  style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
                >
                  <p className="text-[11px] tracking-[0.14em] uppercase" style={{ color: theme.muted }}>
                    {t.dear}
                  </p>
                  <p className="mt-1.5 font-display text-2xl sm:text-3xl" style={{ color: theme.ink }}>
                    {guestDisplay}
                  </p>
                </div>

                {/* Primary Hero Actions */}
                <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                  <a
                    href="#acara"
                    className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition hover:opacity-90"
                    style={{ backgroundColor: theme.primary, color: theme.isDark ? "#231217" : "#FFFFFF" }}
                  >
                    {t.scrollCta}
                  </a>
                  <a
                    href={calendarUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-medium transition hover:opacity-80"
                    style={{ borderColor: theme.border, color: theme.ink }}
                  >
                    {t.saveDate}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Countdown Strip */}
          <div
            className="mx-auto mt-6 grid max-w-2xl grid-cols-4 gap-3 rounded-2xl border p-4 text-center sm:p-5"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            {[
              { value: countdown.days, label: t.days },
              { value: countdown.hours, label: t.hours },
              { value: countdown.minutes, label: t.minutes },
              { value: countdown.seconds, label: t.seconds },
            ].map((item) => (
              <div key={item.label} className="rounded-xl py-2" style={{ backgroundColor: theme.surfaceAlt }}>
                <p className="font-display text-2xl sm:text-4xl" style={{ color: theme.primary }}>
                  {String(item.value).padStart(2, "0")}
                </p>
                <p className="mt-0.5 text-[11px] tracking-[0.16em] uppercase" style={{ color: theme.muted }}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-2xl italic leading-relaxed sm:text-3xl" style={{ color: theme.ink }}>
            &ldquo;{config.couple.quote}&rdquo;
          </p>
          {config.couple.quoteAuthor && (
            <p className="mt-3 text-xs tracking-[0.2em] uppercase" style={{ color: theme.primary }}>
              — {config.couple.quoteAuthor}
            </p>
          )}
        </div>
      </section>

      {/* COUPLE PROFILES */}
      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase" style={{ color: theme.primary }}>
              {t.coupleEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl">{t.coupleTitle}</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              { label: t.brideLabel, person: config.couple.bride },
              { label: t.groomLabel, person: config.couple.groom },
            ].map(({ label, person }) => (
              <div
                key={label}
                className="rounded-3xl border p-8 text-center shadow-soft"
                style={{ backgroundColor: theme.surface, borderColor: theme.border }}
              >
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase" style={{ color: theme.primary }}>
                  {label}
                </p>
                <h3
                  className={
                    theme.headingFont === "script"
                      ? "mt-3 font-script text-5xl"
                      : "mt-3 font-display text-4xl"
                  }
                >
                  {person.shortName}
                </h3>
                <p className="mt-2 text-base font-medium">{person.fullName}</p>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: theme.muted }}>
                  {person.parentsLine}
                </p>
                {person.instagram && (
                  <p className="mt-3 text-xs font-medium" style={{ color: theme.primary }}>
                    {person.instagram}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOVE STORY */}
      {config.loveStory.length > 0 && (
        <section className="px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase" style={{ color: theme.primary }}>
                {t.storyEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl">{t.storyTitle}</h2>
            </div>

            <div className="space-y-4">
              {config.loveStory.map((item, idx) => (
                <div
                  key={`${item.year}-${idx}`}
                  className="flex flex-col gap-3 rounded-2xl border p-6 sm:flex-row sm:items-start sm:gap-6"
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                >
                  <span
                    className="inline-flex w-fit shrink-0 rounded-full px-3.5 py-1 text-xs font-semibold tracking-[0.14em]"
                    style={{ backgroundColor: theme.surfaceAlt, color: theme.primary }}
                  >
                    {item.year}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed" style={{ color: theme.muted }}>
                      {item.story}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CEREMONY & RECEPTION */}
      <section id="acara" className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase" style={{ color: theme.primary }}>
              {t.scheduleEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl">{t.scheduleTitle}</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[config.event.ceremony, config.event.reception].map((ev) => (
              <div
                key={ev.title}
                className="flex flex-col justify-between rounded-3xl border p-7 shadow-soft sm:p-8"
                style={{ backgroundColor: theme.surface, borderColor: theme.border }}
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.22em] uppercase" style={{ color: theme.primary }}>
                    {ev.title}
                  </p>
                  <p className="mt-3 font-display text-2xl sm:text-3xl">{ev.dateDisplay}</p>
                  <p className="mt-1 text-sm font-medium" style={{ color: theme.primary }}>
                    {ev.timeDisplay}
                  </p>
                  <div className="my-5 h-px w-full" style={{ backgroundColor: theme.border }} />
                  <p className="text-base font-semibold">{ev.venueName}</p>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: theme.muted }}>
                    {ev.address}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={ev.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition hover:opacity-90"
                    style={{ backgroundColor: theme.primary, color: theme.isDark ? "#231217" : "#FFFFFF" }}
                  >
                    {t.openMaps}
                  </a>
                  <a
                    href={calendarUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center rounded-full border px-4 py-2.5 text-xs font-semibold tracking-wide transition hover:opacity-80"
                    style={{ borderColor: theme.border, color: theme.ink }}
                  >
                    {t.saveDate}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DRESS CODE */}
      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <div
            className="rounded-3xl border p-8 text-center"
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          >
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase" style={{ color: theme.primary }}>
              {t.dressEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">{t.dressTitle}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed" style={{ color: theme.muted }}>
              {config.dressCode.note}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
              {config.dressCode.palette.map((swatch) => (
                <div key={swatch.name} className="flex flex-col items-center gap-2">
                  <span
                    className="h-12 w-12 rounded-full border shadow-sm"
                    style={{ backgroundColor: swatch.hex, borderColor: theme.border }}
                  />
                  <span className="text-xs font-medium" style={{ color: theme.muted }}>
                    {swatch.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      {config.gallery.length > 0 && (
        <section className="px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 text-center">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase" style={{ color: theme.primary }}>
                {t.galleryEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl">{t.galleryTitle}</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {config.gallery.map((item, idx) => (
                <button
                  key={`${item.src}-${idx}`}
                  type="button"
                  onClick={() => setLightboxImg(item)}
                  className="group overflow-hidden rounded-2xl border text-left transition hover:scale-[1.01]"
                  style={{ borderColor: theme.border, backgroundColor: theme.surface }}
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.caption || config.couple.displayNames}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  {item.caption && (
                    <p className="px-3.5 py-2.5 text-xs" style={{ color: theme.muted }}>
                      {item.caption}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WEDDING GIFT */}
      {config.gifts.enabled && (
        <section className="px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase" style={{ color: theme.primary }}>
                {t.giftEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl">{t.giftTitle}</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed" style={{ color: theme.muted }}>
                {config.gifts.intro}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {config.gifts.accounts.map((acc) => {
                const key = `${acc.bank}-${acc.accountNumber}`;
                const isCopied = copiedKey === key;
                return (
                  <div
                    key={key}
                    className="rounded-2xl border p-6"
                    style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                  >
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: theme.primary }}>
                      {acc.bank}
                    </p>
                    <p className="mt-2 font-mono text-xl font-semibold tracking-wider">{acc.accountNumber}</p>
                    <p className="mt-1 text-sm" style={{ color: theme.muted }}>
                      a.n. {acc.accountHolder}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(acc.accountNumber, key)}
                      className="mt-4 inline-flex items-center justify-center rounded-full border px-4 py-2 text-xs font-semibold transition hover:opacity-80"
                      style={{
                        borderColor: theme.border,
                        backgroundColor: isCopied ? theme.primary : theme.surfaceAlt,
                        color: isCopied ? (theme.isDark ? "#231217" : "#FFFFFF") : theme.ink,
                      }}
                    >
                      {isCopied ? t.copied : t.copyAccount}
                    </button>
                  </div>
                );
              })}
            </div>

            {config.gifts.shippingAddress && (
              <div
                className="mt-4 rounded-2xl border p-5 text-center"
                style={{ backgroundColor: theme.surface, borderColor: theme.border }}
              >
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase" style={{ color: theme.primary }}>
                  {t.giftAddressLabel}
                </p>
                <p className="mt-1.5 text-sm" style={{ color: theme.muted }}>
                  {config.gifts.shippingAddress}
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* RSVP & WISHES */}
      {config.rsvp.enabled && (
        <section id="rsvp" className="px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase" style={{ color: theme.primary }}>
                {t.rsvpEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl">{t.rsvpTitle}</h2>
              <p className="mt-2 text-sm" style={{ color: theme.muted }}>
                {t.rsvpDeadlinePrefix} {config.rsvp.deadlineDisplay}
              </p>
            </div>

            <form
              onSubmit={handleRsvpSubmit}
              className="space-y-5 rounded-3xl border p-7 shadow-soft sm:p-9"
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            >
              <div>
                <label className="block text-xs font-semibold tracking-wider uppercase" style={{ color: theme.muted }}>
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="mt-2 w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: theme.surfaceAlt,
                    borderColor: theme.border,
                    color: theme.ink,
                  }}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase" style={{ color: theme.muted }}>
                    {t.attendanceLabel}
                  </label>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(["hadir", "ragu", "tidak_hadir"] as const).map((opt) => {
                      const active = attendance === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAttendance(opt)}
                          className="rounded-xl border px-2 py-2.5 text-xs font-semibold transition"
                          style={{
                            borderColor: active ? theme.primary : theme.border,
                            backgroundColor: active ? theme.primary : theme.surfaceAlt,
                            color: active ? (theme.isDark ? "#231217" : "#FFFFFF") : theme.ink,
                          }}
                        >
                          {t[opt]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase" style={{ color: theme.muted }}>
                    {t.guestsLabel}
                  </label>
                  <select
                    value={guests}
                    disabled={attendance === "tidak_hadir"}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="mt-2 w-full rounded-xl border px-4 py-3 text-sm outline-none disabled:opacity-50"
                    style={{
                      backgroundColor: theme.surfaceAlt,
                      borderColor: theme.border,
                      color: theme.ink,
                    }}
                  >
                    {Array.from({ length: config.rsvp.maxGuests }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {t.guestsUnit}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider uppercase" style={{ color: theme.muted }}>
                  {t.wishLabel}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.wishPlaceholder}
                  className="mt-2 w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: theme.surfaceAlt,
                    borderColor: theme.border,
                    color: theme.ink,
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full px-6 py-3.5 text-sm font-semibold transition hover:opacity-90 disabled:opacity-60"
                style={{ backgroundColor: theme.primary, color: theme.isDark ? "#231217" : "#FFFFFF" }}
              >
                {submitting ? t.submittingBtn : t.submitBtn}
              </button>

              {rsvpResult && (
                <div
                  className="rounded-2xl border p-4 text-sm"
                  style={{ backgroundColor: theme.surfaceAlt, borderColor: theme.border }}
                >
                  {rsvpResult.ok ? (
                    <>
                      <p className="font-semibold" style={{ color: theme.primary }}>
                        {t.thanksTitle}
                      </p>
                      <p className="mt-1 text-xs" style={{ color: theme.muted }}>
                        {rsvpResult.synced ? t.thanksSynced : t.thanksDemo}
                      </p>
                    </>
                  ) : (
                    <p className="text-red-600">{rsvpResult.error}</p>
                  )}
                </div>
              )}
            </form>

            {/* Wishes Wall */}
            {wishes.length > 0 && (
              <div className="mt-8 space-y-3">
                <h3 className="text-center font-display text-2xl">{t.wishesTitle}</h3>
                {wishes.map((w, idx) => (
                  <div
                    key={w.id || `${w.name}-${idx}`}
                    className="rounded-2xl border p-5"
                    style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold">{w.name}</p>
                      <span
                        className="rounded-full px-3 py-0.5 text-[11px] font-medium"
                        style={{ backgroundColor: theme.surfaceAlt, color: theme.primary }}
                      >
                        {t[w.attendance]} {w.attendance !== "tidak_hadir" ? `· ${w.guests} ${t.guestsUnit}` : ""}
                      </span>
                    </div>
                    {w.message && (
                      <p className="mt-2 text-sm leading-relaxed" style={{ color: theme.muted }}>
                        {w.message}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* SUBTLE FOOTER CREDIT */}
      <footer className="px-4 pb-12 pt-8 text-center">
        <p className="text-xs" style={{ color: theme.muted }}>
          {t.craftedBy}{" "}
          <Link href="/" className="font-semibold underline underline-offset-4" style={{ color: theme.primary }}>
            Kala Invites
          </Link>
        </p>
      </footer>

      {/* LIGHTBOX */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLightboxImg(null)}
        >
          <div className="max-h-[90vh] max-w-xl overflow-hidden rounded-2xl bg-white p-2" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.caption || config.couple.displayNames}
              className="max-h-[78vh] w-full rounded-xl object-contain"
            />
            {lightboxImg.caption && (
              <p className="px-3 py-2 text-center text-xs text-ink">{lightboxImg.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

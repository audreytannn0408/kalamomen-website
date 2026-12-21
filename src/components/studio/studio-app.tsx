"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ClientInviteConfig, EventType, InviteLang, ThemeId } from "@/lib/client-schema";
import { THEME_LIST, THEME_PRESETS } from "@/lib/theme-presets";

interface ExistingClientSummary {
  slug: string;
  displayNames: string;
  lang: InviteLang;
  eventType: EventType;
  themeId: ThemeId;
}

interface Props {
  existingClients: ExistingClientSummary[];
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "new-client";
}

function defaultWaTemplate(lang: InviteLang, eventType: EventType): string {
  if (lang === "en") {
    const label = eventType === "engagement" ? "engagement celebration" : "wedding celebration";
    return [
      "Dear {guest},",
      "",
      `With great joy, we warmly invite you to share in the ${label} of {couple}.`,
      "",
      "Please find your personal digital invitation here:",
      "{link}",
      "",
      "We would be truly honored by your presence and prayers. Thank you so much!",
    ].join("\n");
  }
  const label = eventType === "engagement" ? "acara lamaran" : "pernikahan";
  return [
    "Halo {guest},",
    "",
    `Tanpa mengurangi rasa hormat, izinkan kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada ${label} {couple}.`,
    "",
    "Berikut link undangan digital personal untuk Bapak/Ibu/Saudara/i:",
    "{link}",
    "",
    "Merupakan kebahagiaan besar bagi kami apabila berkenan hadir. Terima kasih banyak!",
  ].join("\n");
}

export function StudioApp({ existingClients }: Props) {
  const [tab, setTab] = useState<"blast" | "builder">("blast");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // TAB 1: Guest Link & WA Blast Generator
  const [baseUrl, setBaseUrl] = useState("https://kalamomen.vercel.app/u/clara-daniel");
  const [coupleNames, setCoupleNames] = useState("Clara & Daniel");
  const [blastLang, setBlastLang] = useState<InviteLang>("id");
  const [blastEventType, setBlastEventType] = useState<EventType>("wedding");
  const [guestText, setGuestText] = useState(
    "Ibu Sinta & Keluarga\nBapak Rama & Ibu Maya\nNadia Putri\nKevin & Pasangan"
  );
  const [customTemplate, setCustomTemplate] = useState("");

  const activeTemplate = customTemplate.trim()
    ? customTemplate
    : defaultWaTemplate(blastLang, blastEventType);

  const guestRows = useMemo(() => {
    const cleanBase = baseUrl.trim().replace(/\?.*$/, "").replace(/\/+$/, "");
    return guestText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((guest, index) => {
        const url = `${cleanBase}?to=${encodeURIComponent(guest)}`;
        const waText = activeTemplate
          .replaceAll("{guest}", guest)
          .replaceAll("{couple}", coupleNames.trim() || "Mempelai")
          .replaceAll("{link}", url);
        const waLink = `https://wa.me/?text=${encodeURIComponent(waText)}`;
        return { id: `g-${index}`, guest, url, waText, waLink };
      });
  }, [baseUrl, guestText, activeTemplate, coupleNames]);

  const csvContent = useMemo(() => {
    const header = "Nama Tamu,Link Personal,Pesan WA";
    const rows = guestRows.map(
      (r) =>
        `"${r.guest.replaceAll('"', '""')}","${r.url.replaceAll('"', '""')}","${r.waText.replaceAll('"', '""')}"`
    );
    return [header, ...rows].join("\n");
  }, [guestRows]);

  // TAB 2: New Client Config Builder
  const [brideShort, setBrideShort] = useState("Nadia");
  const [brideFull, setBrideFull] = useState("Nadia Kusuma, S.E.");
  const [brideParents, setBrideParents] = useState("Putri pertama dari Bpk. Arif Kusuma & Ibu Dewi Lestari");
  const [groomShort, setGroomShort] = useState("Julian");
  const [groomFull, setGroomFull] = useState("Julian Saputra, S.Kom.");
  const [groomParents, setGroomParents] = useState("Putra kedua dari Bpk. Agus Saputra & Ibu Lina Wijaya");
  const [customSlug, setCustomSlug] = useState("");
  const [builderLang, setBuilderLang] = useState<InviteLang>("id");
  const [builderEventType, setBuilderEventType] = useState<EventType>("wedding");
  const [themeId, setThemeId] = useState<ThemeId>("manor-garden");
  const [useCustomColors, setUseCustomColors] = useState(false);
  const [customPrimary, setCustomPrimary] = useState("#9E5B68");
  const [customAccent, setCustomAccent] = useState("#7E9474");
  const [dateISO, setDateISO] = useState("2027-07-17T10:00:00+07:00");
  const [dateDisplay, setDateDisplay] = useState("Sabtu, 17 Juli 2027");
  const [city, setCity] = useState("Jakarta Selatan");
  const [ceremonyTitle, setCeremonyTitle] = useState("Akad / Pemberkatan Nikah");
  const [ceremonyTime, setCeremonyTime] = useState("10.00 – 12.00 WIB");
  const [ceremonyVenue, setCeremonyVenue] = useState("Glass House, Plataran Menteng");
  const [ceremonyAddress, setCeremonyAddress] = useState("Jl. HOS. Cokroaminoto No. 42, Jakarta Pusat");
  const [ceremonyMaps, setCeremonyMaps] = useState("https://maps.google.com/?q=Plataran+Menteng+Jakarta");
  const [receptionTitle, setReceptionTitle] = useState("Resepsi Pernikahan");
  const [receptionTime, setReceptionTime] = useState("18.00 – 21.00 WIB");
  const [receptionVenue, setReceptionVenue] = useState("The Dharmawangsa Jakarta");
  const [receptionAddress, setReceptionAddress] = useState("Jl. Brawijaya Raya No. 26, Jakarta Selatan");
  const [receptionMaps, setReceptionMaps] = useState("https://maps.google.com/?q=The+Dharmawangsa+Jakarta");
  const [dressNote, setDressNote] = useState(
    "Kami sangat senang bila Bapak/Ibu/Saudara/i berkenan mengenakan busana bernuansa pastel atau earth tone lembut."
  );
  const [bankName, setBankName] = useState("BCA");
  const [bankNumber, setBankNumber] = useState("5271000000");
  const [bankHolder, setBankHolder] = useState("Nadia Kusuma");
  const [rsvpDeadline, setRsvpDeadline] = useState("3 Juli 2027");
  const [webhookUrl, setWebhookUrl] = useState("");

  const computedSlug = customSlug.trim()
    ? slugify(customSlug)
    : slugify(`${brideShort}-${groomShort}`);

  const generatedConfig: ClientInviteConfig = useMemo(() => {
    const preset = THEME_PRESETS[themeId];
    return {
      slug: computedSlug,
      themeId,
      lang: builderLang,
      eventType: builderEventType,
      couple: {
        displayNames: `${brideShort.trim() || "Bride"} & ${groomShort.trim() || "Groom"}`,
        monogram: `${(brideShort.trim()[0] || "A").toUpperCase()} & ${(groomShort.trim()[0] || "B").toUpperCase()}`,
        subtitle: builderEventType === "engagement" ? "The Engagement" : "The Wedding Celebration",
        quote:
          builderLang === "en"
            ? "Two hearts, one quiet promise, and a lifetime of mornings together."
            : "Di antara jutaan langkah di dunia, terima kasih telah memilih berjalan bersama di satu cerita yang sama.",
        quoteAuthor: `${brideShort.trim() || "Bride"} & ${groomShort.trim() || "Groom"}`,
        bride: {
          shortName: brideShort.trim() || "Bride",
          fullName: brideFull.trim() || brideShort.trim(),
          parentsLine: brideParents.trim(),
        },
        groom: {
          shortName: groomShort.trim() || "Groom",
          fullName: groomFull.trim() || groomShort.trim(),
          parentsLine: groomParents.trim(),
        },
      },
      event: {
        dateISO: dateISO.trim(),
        dateDisplay: dateDisplay.trim(),
        city: city.trim(),
        ceremony: {
          title: ceremonyTitle.trim(),
          dateDisplay: dateDisplay.trim(),
          timeDisplay: ceremonyTime.trim(),
          venueName: ceremonyVenue.trim(),
          address: ceremonyAddress.trim(),
          mapsUrl: ceremonyMaps.trim(),
        },
        reception: {
          title: receptionTitle.trim(),
          dateDisplay: dateDisplay.trim(),
          timeDisplay: receptionTime.trim(),
          venueName: receptionVenue.trim(),
          address: receptionAddress.trim(),
          mapsUrl: receptionMaps.trim(),
        },
      },
      loveStory: [
        {
          year: "2022",
          title: builderLang === "en" ? "First Hello" : "Pertemuan Pertama",
          story:
            builderLang === "en"
              ? "A simple conversation that quietly turned into our favorite chapter."
              : "Obrolan singkat yang tanpa sadar menjadi awal dari cerita terpanjang kami.",
        },
        {
          year: "2026",
          title: builderLang === "en" ? "The Proposal" : "Lamaran",
          story:
            builderLang === "en"
              ? "Surrounded by the people we love most, we said yes to forever."
              : "Ditemani keluarga terdekat, kami sepakat melangkah bersama menuju hari bahagia.",
        },
      ],
      dressCode: {
        note: dressNote.trim(),
        palette: [
          { name: "Ivory", hex: "#F6F1E8" },
          { name: "Primary Tone", hex: useCustomColors ? customPrimary : preset.primary },
          { name: "Accent Tone", hex: useCustomColors ? customAccent : preset.accent },
          { name: "Warm Ink", hex: preset.ink },
        ],
      },
      gallery: [{ src: preset.heroImage, caption: `${brideShort} & ${groomShort} — ${preset.title}` }],
      gifts: {
        enabled: true,
        intro:
          builderLang === "en"
            ? "Your presence and prayers are the greatest gift. Should you wish to send a wedding gift:"
            : "Doa restu Bapak/Ibu/Saudara/i merupakan karunia terindah bagi kami. Namun bila berkenan memberikan tanda kasih:",
        accounts: [
          {
            bank: bankName.trim() || "BCA",
            accountNumber: bankNumber.trim() || "0000000000",
            accountHolder: bankHolder.trim() || brideFull.trim(),
          },
        ],
      },
      rsvp: {
        enabled: true,
        deadlineDisplay: rsvpDeadline.trim(),
        maxGuests: 4,
        webhookUrl: webhookUrl.trim(),
        initialWishes: [],
      },
      ...(useCustomColors
        ? { customColors: { primary: customPrimary, accent: customAccent } }
        : {}),
    };
  }, [
    computedSlug,
    themeId,
    builderLang,
    builderEventType,
    brideShort,
    brideFull,
    brideParents,
    groomShort,
    groomFull,
    groomParents,
    dateISO,
    dateDisplay,
    city,
    ceremonyTitle,
    ceremonyTime,
    ceremonyVenue,
    ceremonyAddress,
    ceremonyMaps,
    receptionTitle,
    receptionTime,
    receptionVenue,
    receptionAddress,
    receptionMaps,
    dressNote,
    useCustomColors,
    customPrimary,
    customAccent,
    bankName,
    bankNumber,
    bankHolder,
    rsvpDeadline,
    webhookUrl,
  ]);

  const jsonOutput = useMemo(() => JSON.stringify(generatedConfig, null, 2), [generatedConfig]);

  async function copyText(text: string, id: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  }

  function downloadFile(filename: string, content: string, mime: string) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
    <div className="garden-canvas pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="paper-tooth" />
    </div>
    <div className="min-h-screen text-[#3A2B26]">
      {/* Minimal Studio Header */}
      <header className="sticky top-0 z-40 border-b border-[#3A2B26]/10 bg-[#FDF9F4]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/kala-invites-logo-square.png"
              alt="Kala Invites"
              className="h-9 w-9 rounded-full border border-[#3A2B26]/10 object-cover"
            />
            <div>
              <p className="font-display text-xl leading-none">Kala Studio</p>
              <p className="text-[11px] text-[#74625A]">Internal Client Backbone · Unlisted</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/u/clara-daniel?to=Ibu+Sinta+%26+Keluarga"
              target="_blank"
              className="rounded-full border border-[#3A2B26]/15 bg-white px-3.5 py-1.5 text-xs font-medium hover:bg-[#F5EFE6]"
            >
              Demo ID (Clara & Daniel)
            </Link>
            <Link
              href="/u/hana-ezra?to=Bapak+Rama"
              target="_blank"
              className="rounded-full border border-[#3A2B26]/15 bg-white px-3.5 py-1.5 text-xs font-medium hover:bg-[#F5EFE6]"
            >
              Demo EN (Hana & Ezra)
            </Link>
            <Link
              href="/"
              className="rounded-full bg-[#9E5B68] px-3.5 py-1.5 text-xs font-medium text-white hover:opacity-90"
            >
              Web Utama
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Tab Switcher */}
        <div className="mb-8 flex flex-wrap gap-2 rounded-2xl border border-[#3A2B26]/10 bg-white p-1.5 shadow-soft sm:w-fit">
          <button
            type="button"
            onClick={() => setTab("blast")}
            className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
              tab === "blast" ? "bg-[#9E5B68] text-white" : "text-[#74625A] hover:bg-[#FAF5EE]"
            }`}
          >
            1. Link Tamu & Blast WA
          </button>
          <button
            type="button"
            onClick={() => setTab("builder")}
            className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
              tab === "builder" ? "bg-[#9E5B68] text-white" : "text-[#74625A] hover:bg-[#FAF5EE]"
            }`}
          >
            2. New Client Config Builder (15 Tema)
          </button>
        </div>

        {/* TAB 1: GUEST LINK & WA BLAST */}
        {tab === "blast" && (
          <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
            <div className="space-y-4 rounded-3xl border border-[#3A2B26]/10 bg-white p-6 shadow-soft">
              <div>
                <h1 className="font-display text-2xl">Generator Link Tamu</h1>
                <p className="mt-1 text-xs text-[#74625A]">
                  Paste daftar nama tamu → otomatis jadi link personal <code>?to=</code> + pesan WA siap kirim.
                </p>
              </div>

              {existingClients.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#74625A] uppercase">
                    Quick-Load Klien Aktif
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {existingClients.map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => {
                          setBaseUrl(`https://kalamomen.vercel.app/u/${c.slug}`);
                          setCoupleNames(c.displayNames);
                          setBlastLang(c.lang);
                          setBlastEventType(c.eventType);
                          setCustomTemplate("");
                        }}
                        className="rounded-full border border-[#9E5B68]/25 bg-[#FDF5F7] px-3 py-1 text-xs font-medium text-[#9E5B68] hover:bg-[#F7E6EA]"
                      >
                        {c.displayNames}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#74625A]">URL Undangan Klien</label>
                <input
                  type="url"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#74625A]">Nama Pengantin</label>
                <input
                  type="text"
                  value={coupleNames}
                  onChange={(e) => setCoupleNames(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#74625A]">Bahasa</label>
                  <select
                    value={blastLang}
                    onChange={(e) => {
                      setBlastLang(e.target.value as InviteLang);
                      setCustomTemplate("");
                    }}
                    className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2.5 text-sm"
                  >
                    <option value="id">Indonesia (ID)</option>
                    <option value="en">English (EN)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#74625A]">Tipe Acara</label>
                  <select
                    value={blastEventType}
                    onChange={(e) => {
                      setBlastEventType(e.target.value as EventType);
                      setCustomTemplate("");
                    }}
                    className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2.5 text-sm"
                  >
                    <option value="wedding">Wedding</option>
                    <option value="engagement">Lamaran</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#74625A]">
                  Daftar Nama Tamu (1 nama per baris · {guestRows.length} tamu)
                </label>
                <textarea
                  rows={6}
                  value={guestText}
                  onChange={(e) => setGuestText(e.target.value)}
                  placeholder={"Ibu Sinta & Keluarga\nBapak Rama"}
                  className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#74625A]">
                  Template Pesan WA (opsional — gunakan {"{guest}"}, {"{couple}"}, {"{link}"})
                </label>
                <textarea
                  rows={5}
                  value={customTemplate || activeTemplate}
                  onChange={(e) => setCustomTemplate(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3.5 py-2 text-xs leading-relaxed"
                />
              </div>
            </div>

            {/* Guest Table */}
            <div className="rounded-3xl border border-[#3A2B26]/10 bg-white p-6 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3A2B26]/10 pb-4">
                <div>
                  <h2 className="font-display text-2xl">Daftar Link Siap Kirim ({guestRows.length})</h2>
                  <p className="text-xs text-[#74625A]">
                    Klik tombol WA untuk langsung membuka WhatsApp dengan teks terisi otomatis.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(csvContent, "csv-all")}
                    className="rounded-full border border-[#3A2B26]/15 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold hover:bg-[#EFE7DC]"
                  >
                    {copiedId === "csv-all" ? "CSV Tersalin!" : "Copy All Links (CSV)"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadFile(
                        `guest-links-${slugify(coupleNames)}.csv`,
                        csvContent,
                        "text/csv;charset=utf-8"
                      )
                    }
                    className="rounded-full bg-[#3A2B26] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                  >
                    Download CSV
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {guestRows.map((row) => (
                  <div
                    key={row.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-[#3A2B26]/10 bg-[#FDFBF8] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-sm">{row.guest}</p>
                      <a
                        href={row.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-0.5 block truncate text-xs text-[#9E5B68] underline underline-offset-2"
                      >
                        {row.url}
                      </a>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => copyText(row.url, `link-${row.id}`)}
                        className="rounded-full border border-[#3A2B26]/15 bg-white px-3.5 py-1.5 text-xs font-semibold hover:bg-[#F5EFE6]"
                      >
                        {copiedId === `link-${row.id}` ? "Tersalin!" : "Copy Link"}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyText(row.waText, `wa-${row.id}`)}
                        className="rounded-full border border-[#3A2B26]/15 bg-white px-3.5 py-1.5 text-xs font-semibold hover:bg-[#F5EFE6]"
                      >
                        {copiedId === `wa-${row.id}` ? "Tersalin!" : "Copy Pesan WA"}
                      </button>
                      <a
                        href={row.waLink}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-[#2E7D5B] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                      >
                        Buka WA
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: NEW CLIENT CONFIG BUILDER */}
        {tab === "builder" && (
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6 rounded-3xl border border-[#3A2B26]/10 bg-white p-6 shadow-soft">
              <div>
                <h1 className="font-display text-2xl">New Client Config Builder</h1>
                <p className="mt-1 text-xs text-[#74625A]">
                  Isi form di bawah → Download <code>{computedSlug}.json</code> → taruh di{" "}
                  <code>data/clients/{computedSlug}.json</code> → push!
                </p>
              </div>

              {/* Basic Meta */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-[#74625A]">URL Slug</label>
                  <input
                    type="text"
                    value={customSlug}
                    onChange={(e) => setCustomSlug(e.target.value)}
                    placeholder={computedSlug}
                    className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#74625A]">Bahasa</label>
                  <select
                    value={builderLang}
                    onChange={(e) => setBuilderLang(e.target.value as InviteLang)}
                    className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-sm"
                  >
                    <option value="id">Indonesia (ID)</option>
                    <option value="en">English (EN)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#74625A]">Tipe Acara</label>
                  <select
                    value={builderEventType}
                    onChange={(e) => setBuilderEventType(e.target.value as EventType)}
                    className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-sm"
                  >
                    <option value="wedding">Wedding</option>
                    <option value="engagement">Lamaran</option>
                  </select>
                </div>
              </div>

              {/* 15 Theme Picker */}
              <div>
                <p className="text-xs font-semibold text-[#74625A]">Pilih Tema (15 Koleksi Kala Invites)</p>
                <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {THEME_LIST.map((preset) => {
                    const active = themeId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setThemeId(preset.id);
                          setCustomPrimary(preset.primary);
                          setCustomAccent(preset.accent);
                        }}
                        className={`flex items-center gap-2.5 rounded-2xl border p-2 text-left transition ${
                          active
                            ? "border-[#9E5B68] bg-[#FDF5F7] ring-2 ring-[#9E5B68]/25"
                            : "border-[#3A2B26]/10 bg-[#FAF7F2] hover:border-[#3A2B26]/25"
                        }`}
                      >
                        <img
                          src={preset.heroImage}
                          alt={preset.title}
                          className="h-12 w-9 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold">{preset.title}</p>
                          <p className="truncate text-[10px] text-[#74625A]">{preset.vibe}</p>
                          <div className="mt-1 flex gap-1">
                            <span
                              className="h-2.5 w-2.5 rounded-full border border-black/10"
                              style={{ backgroundColor: preset.primary }}
                            />
                            <span
                              className="h-2.5 w-2.5 rounded-full border border-black/10"
                              style={{ backgroundColor: preset.accent }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Optional Custom Color Override */}
                <div className="mt-3 flex flex-wrap items-center gap-4 rounded-xl bg-[#FAF7F2] px-3.5 py-2.5">
                  <label className="flex items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={useCustomColors}
                      onChange={(e) => setUseCustomColors(e.target.checked)}
                    />
                    Override Warna Custom
                  </label>
                  {useCustomColors && (
                    <>
                      <label className="flex items-center gap-1.5 text-xs">
                        Primary
                        <input
                          type="color"
                          value={customPrimary}
                          onChange={(e) => setCustomPrimary(e.target.value)}
                          className="h-6 w-8 cursor-pointer rounded border-0"
                        />
                      </label>
                      <label className="flex items-center gap-1.5 text-xs">
                        Accent
                        <input
                          type="color"
                          value={customAccent}
                          onChange={(e) => setCustomAccent(e.target.value)}
                          className="h-6 w-8 cursor-pointer rounded border-0"
                        />
                      </label>
                    </>
                  )}
                </div>
              </div>

              {/* Couple */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 rounded-2xl bg-[#FAF7F2] p-4">
                  <p className="text-xs font-semibold text-[#9E5B68]">Mempelai Wanita</p>
                  <input
                    value={brideShort}
                    onChange={(e) => setBrideShort(e.target.value)}
                    placeholder="Nama Panggilan"
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    value={brideFull}
                    onChange={(e) => setBrideFull(e.target.value)}
                    placeholder="Nama Lengkap"
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    value={brideParents}
                    onChange={(e) => setBrideParents(e.target.value)}
                    placeholder="Nama Orang Tua"
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div className="space-y-2 rounded-2xl bg-[#FAF7F2] p-4">
                  <p className="text-xs font-semibold text-[#9E5B68]">Mempelai Pria</p>
                  <input
                    value={groomShort}
                    onChange={(e) => setGroomShort(e.target.value)}
                    placeholder="Nama Panggilan"
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    value={groomFull}
                    onChange={(e) => setGroomFull(e.target.value)}
                    placeholder="Nama Lengkap"
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    value={groomParents}
                    onChange={(e) => setGroomParents(e.target.value)}
                    placeholder="Nama Orang Tua"
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Date & Venues */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-[#74625A]">Tanggal ISO (Countdown)</label>
                  <input
                    value={dateISO}
                    onChange={(e) => setDateISO(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#74625A]">Tanggal Tampil</label>
                  <input
                    value={dateDisplay}
                    onChange={(e) => setDateDisplay(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#74625A]">Kota</label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 rounded-2xl bg-[#FAF7F2] p-4">
                  <p className="text-xs font-semibold text-[#9E5B68]">Akad / Pemberkatan</p>
                  <input
                    value={ceremonyTitle}
                    onChange={(e) => setCeremonyTitle(e.target.value)}
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-1.5 text-sm"
                  />
                  <input
                    value={ceremonyTime}
                    onChange={(e) => setCeremonyTime(e.target.value)}
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-1.5 text-sm"
                  />
                  <input
                    value={ceremonyVenue}
                    onChange={(e) => setCeremonyVenue(e.target.value)}
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-1.5 text-sm"
                  />
                  <input
                    value={ceremonyAddress}
                    onChange={(e) => setCeremonyAddress(e.target.value)}
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    value={ceremonyMaps}
                    onChange={(e) => setCeremonyMaps(e.target.value)}
                    placeholder="Google Maps URL"
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-1.5 text-xs"
                  />
                </div>

                <div className="space-y-2 rounded-2xl bg-[#FAF7F2] p-4">
                  <p className="text-xs font-semibold text-[#9E5B68]">Resepsi</p>
                  <input
                    value={receptionTitle}
                    onChange={(e) => setReceptionTitle(e.target.value)}
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-1.5 text-sm"
                  />
                  <input
                    value={receptionTime}
                    onChange={(e) => setReceptionTime(e.target.value)}
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-1.5 text-sm"
                  />
                  <input
                    value={receptionVenue}
                    onChange={(e) => setReceptionVenue(e.target.value)}
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-1.5 text-sm"
                  />
                  <input
                    value={receptionAddress}
                    onChange={(e) => setReceptionAddress(e.target.value)}
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    value={receptionMaps}
                    onChange={(e) => setReceptionMaps(e.target.value)}
                    placeholder="Google Maps URL"
                    className="w-full rounded-lg border border-[#3A2B26]/15 bg-white px-3 py-1.5 text-xs"
                  />
                </div>
              </div>

              {/* Dress code, Gift & RSVP */}
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  placeholder="Bank (BCA / Mandiri)"
                  className="rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-sm"
                />
                <input
                  value={bankNumber}
                  onChange={(e) => setBankNumber(e.target.value)}
                  placeholder="No. Rekening"
                  className="rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-sm"
                />
                <input
                  value={bankHolder}
                  onChange={(e) => setBankHolder(e.target.value)}
                  placeholder="Atas Nama"
                  className="rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#74625A]">Batas RSVP</label>
                  <input
                    value={rsvpDeadline}
                    onChange={(e) => setRsvpDeadline(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#74625A]">
                    RSVP Google Sheets Webhook URL (Apps Script)
                  </label>
                  <input
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                    placeholder="https://script.google.com/macros/s/.../exec"
                    className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#74625A]">Catatan Dress Code</label>
                <input
                  value={dressNote}
                  onChange={(e) => setDressNote(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#3A2B26]/15 bg-[#FAF7F2] px-3 py-2 text-sm"
                />
              </div>
            </div>

            {/* Live JSON Preview */}
            <div className="flex flex-col rounded-3xl border border-[#3A2B26]/10 bg-[#231B18] p-6 text-[#FAF3EC] shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-xs text-[#E5B8C2]">data/clients/{computedSlug}.json</p>
                  <p className="text-[11px] text-white/60">
                    Live URL: /u/{computedSlug}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(jsonOutput, "json")}
                    className="rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold hover:bg-white/10"
                  >
                    {copiedId === "json" ? "Tersalin!" : "Copy JSON"}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadFile(`${computedSlug}.json`, jsonOutput + "\n", "application/json")}
                    className="rounded-full bg-[#9E5B68] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                  >
                    Download .json
                  </button>
                </div>
              </div>

              <pre className="mt-4 max-h-[580px] flex-1 overflow-auto rounded-2xl bg-black/30 p-4 font-mono text-[11px] leading-relaxed text-[#F5E9DD]">
                {jsonOutput}
              </pre>
            </div>
          </div>
        )}
      </main>
    </div>
    </>
  );
}

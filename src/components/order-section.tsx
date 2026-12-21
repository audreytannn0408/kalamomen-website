"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  EXPRESS_PRICE_LABEL,
  INSTAGRAM_URL,
  TURNAROUND,
  allInPackage,
  buildOrderMessage,
  eventTypes,
  illustrations,
  orderAddOns,
  kPrice,
  palettes,
  steps,
  templateById,
  templateImageSrc,
  templates,
  type EventType,
  type OrderAddOnId,
} from "@/data/site";
import { useTheme } from "@/components/theme-context";
import { GardenBand } from "@/components/garden";
import { WhatsAppIcon, whatsappLink } from "@/components/whatsapp";

export function OrderSection() {
  const params = useSearchParams();
  const { themeId, setThemeId } = useTheme();
  const [eventType, setEventType] = useState<EventType>("Wedding");
  const [palette, setPalette] = useState<(typeof palettes)[number]>("Ikuti palet tema");
  const [paletteNote, setPaletteNote] = useState("");
  const [illustration, setIllustration] = useState<(typeof illustrations)[number]>("Ikuti ilustrasi tema");
  const [customRequest, setCustomRequest] = useState("");
  const [date, setDate] = useState("");
  const [addOnIds, setAddOnIds] = useState<OrderAddOnId[]>([]);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    const tema = params.get("tema");
    if (tema && templates.some((template) => template.id === tema)) setThemeId(tema);
  }, [params, setThemeId]);

  const theme = templateById(themeId);
  const message = useMemo(
    () =>
      buildOrderMessage({
        eventType,
        themeId,
        palette,
        paletteNote,
        illustration,
        customRequest,
        date,
        addOnIds,
      }),
    [addOnIds, customRequest, date, eventType, illustration, palette, paletteNote, themeId],
  );

  const toggleAddOn = (id: OrderAddOnId) => {
    setCopied(false);
    setAddOnIds((current) => {
      const exists = current.includes(id);
      let next = exists ? current.filter((item) => item !== id) : [...current, id];
      if (!exists && id === "domain-myid") next = next.filter((item) => item !== "domain-com");
      if (!exists && id === "domain-com") next = next.filter((item) => item !== "domain-myid");
      return next;
    });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  return (
    <GardenBand id="cara-order" tone="sun" className="scroll-mt-36">
      <div className="shell py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="font-script text-4xl text-rose">pelan-pelan</p>
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">Lima langkah, lalu link-nya siap.</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
          Satu paket all-in Rp {kPrice(allInPackage.price)}, selesai dalam {TURNAROUND}. Express 24 Jam {EXPRESS_PRICE_LABEL} kalau tanggalnya mepet.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <ol className="space-y-4 lg:col-span-5">
          {steps.map((step) => (
            <li key={step.n} className="card flex gap-4 p-4 sm:p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blush font-display text-lg text-rose">
                {step.n}
              </span>
              <div>
                <h3 className="font-display text-2xl text-ink">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <form
          id="format-order"
          data-testid="format-order"
          className="card scroll-mt-36 p-5 sm:p-7 lg:col-span-7"
          onSubmit={(event) => {
            event.preventDefault();
            void copy();
          }}
        >
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-rose">Format Order</p>
          <h3 className="mt-1 font-display text-4xl text-ink">Tulis, salin, kirim.</h3>
          <p className="mt-2 text-sm text-ink/70">
            Pesan ini siap ditempel di DM {""}
            <a className="font-semibold text-rose underline-offset-2 hover:underline" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              @kalamomen.invites
            </a>
            , atau kirim langsung lewat WhatsApp.
          </p>

          <fieldset className="mt-6">
            <legend className="text-sm font-semibold">Jenis acara</legend>
            <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Jenis acara">
              {eventTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  role="radio"
                  aria-checked={eventType === type}
                  onClick={() => setEventType(type)}
                  className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
                    eventType === type ? "bg-rose text-paper" : "bg-white text-ink ring-1 ring-rose/15"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-sm font-semibold">Paket</legend>
            <div className="mt-2" role="radiogroup" aria-label="Paket">
              <button
                type="button"
                role="radio"
                aria-checked="true"
                data-testid="package-all-in"
                className="w-full rounded-2xl bg-rose px-4 py-4 text-left text-paper ring-1 ring-rose"
              >
                <span className="block text-sm font-semibold">{allInPackage.name}</span>
                <span className="mt-1 block text-xs text-paper/85">{allInPackage.themes}</span>
                <span className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-xs line-through text-paper/70">{kPrice(allInPackage.was)}</span>
                  <span className="font-display text-2xl leading-none">Rp {kPrice(allInPackage.price)}</span>
                  <span className="text-xs text-paper/85">{TURNAROUND}</span>
                </span>
              </button>
            </div>
          </fieldset>

          <label className="mt-5 block text-sm font-semibold" htmlFor="tema">
            Tema favorit
          </label>
          <select
            id="tema"
            className="field mt-2"
            value={themeId}
            onChange={(event) => setThemeId(event.target.value)}
          >
            <option value="">Belum dipilih</option>
            {templates.map((template) => (
              <option key={template.id} value={template.id}>
                {template.title} — {template.couple}
              </option>
            ))}
          </select>
          {theme ? (
            <div className="mt-3 flex items-center gap-3 rounded-2xl bg-blush/35 p-3">
              <img
                src={templateImageSrc(theme)}
                alt=""
                width={theme.width ?? 960}
                height={theme.height ?? 1706}
                className="h-20 w-auto rounded-lg"
              />
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-rose">Tema terpilih</p>
                <p className="font-display text-2xl text-ink">{theme.title}</p>
                <p className="text-sm text-ink/70">{theme.couple}</p>
              </div>
            </div>
          ) : (
            <p className="mt-2 text-xs text-ink/60">
              Belum ada tema.{" "}
              <a href="/designs" className="font-semibold text-rose underline-offset-2 hover:underline">
                Pilih di Pilihan Design
              </a>
              .
            </p>
          )}

          <label className="mt-5 block text-sm font-semibold" htmlFor="palet">
            Palet warna
          </label>
          <select
            id="palet"
            className="field mt-2"
            value={palette}
            onChange={(event) => setPalette(event.target.value as (typeof palettes)[number])}
          >
            {palettes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          {palette === "Custom" ? (
            <input
              className="field mt-2"
              value={paletteNote}
              onChange={(event) => setPaletteNote(event.target.value)}
              placeholder="Tulis palet yang kamu bayangkan"
              aria-label="Palet custom"
            />
          ) : null}

          <label className="mt-5 block text-sm font-semibold" htmlFor="ilustrasi">
            Ilustrasi
          </label>
          <select
            id="ilustrasi"
            className="field mt-2"
            value={illustration}
            onChange={(event) => setIllustration(event.target.value as (typeof illustrations)[number])}
          >
            {illustrations.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          {illustration === "Custom request" ? (
            <textarea
              className="field mt-2 min-h-24"
              value={customRequest}
              onChange={(event) => setCustomRequest(event.target.value)}
              placeholder="Ceritakan elemen yang kamu mau"
              aria-label="Custom request ilustrasi"
            />
          ) : null}

          <label className="mt-5 block text-sm font-semibold" htmlFor="tanggal">
            Tanggal acara
          </label>
          <input id="tanggal" className="field mt-2" type="date" value={date} onChange={(event) => setDate(event.target.value)} />

          <fieldset className="mt-5">
            <legend className="text-sm font-semibold">Add-on</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {orderAddOns.map((addOn) => {
                const active = addOnIds.includes(addOn.id);
                return (
                  <button
                    key={addOn.id}
                    type="button"
                    aria-pressed={active}
                    data-testid={addOn.id === "express" ? "order-express" : undefined}
                    onClick={() => toggleAddOn(addOn.id)}
                    className={`min-h-11 rounded-full px-3.5 text-left text-xs font-semibold sm:text-sm ${
                      active ? "bg-ink text-paper" : "bg-white text-ink ring-1 ring-rose/15"
                    }`}
                  >
                    {addOn.name} · {addOn.priceLabel}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6 rounded-[24px] bg-paper2 p-4 ring-1 ring-rose/10">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink/45">Siap disalin</p>
            <pre
              data-testid="order-message"
              className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink"
            >
              {message}
            </pre>
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button type="submit" className="btn-primary" data-testid="copy-order">
              {copied ? "Format tersalin" : "Copy Format Order"}
            </button>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              data-testid="order-whatsapp"
              style={{ background: "#6B2D3E", color: "#FDF9F4", borderColor: "#6B2D3E" }}
            >
              <WhatsAppIcon className="h-5 w-5" />
              Kirim via WhatsApp
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="btn-secondary">
              DM @kalamomen.invites
            </a>
          </div>
          <p className="mt-3 text-xs text-ink/55" aria-live="polite">
            {copied ? "Format order sudah di clipboard. Tempel di DM, ya." : null}
            {copyError ? "Clipboard lagi tertahan. Silakan salin teks di kotak di atas secara manual." : null}
          </p>
        </form>
      </div>
      </div>
    </GardenBand>
  );
}

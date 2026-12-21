import { useState } from 'react';
import { Check, Copy, ExternalLink, Sparkles, Wand2 } from 'lucide-react';
import {
  ADD_ON_OPTIONS,
  EVENT_OPTIONS,
  TIER_OPTIONS,
  VIBE_OPTIONS,
  ILLUSTRATION_OPTIONS,
  FORMAT_ORDER_TEMPLATE,
  formatIDR,
  type TierOption,
} from '../data/kalamomen';

interface CustomizerProps {
  selectedTierId: TierOption['id'];
  onSelectTierId: (id: TierOption['id']) => void;
}

export function Customizer({ selectedTierId, onSelectTierId }: CustomizerProps) {
  const [eventId, setEventId] = useState(EVENT_OPTIONS[0].id);
  const [vibeId, setVibeId] = useState(VIBE_OPTIONS[0].id);
  const [styleId, setStyleId] = useState(ILLUSTRATION_OPTIONS[0].id);
  const [customColor, setCustomColor] = useState('');
  const [customIllustration, setCustomIllustration] = useState('');
  const [formatCopied, setFormatCopied] = useState(false);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const selectedEvent = EVENT_OPTIONS.find((e) => e.id === eventId) ?? EVENT_OPTIONS[0];
  const selectedVibe = VIBE_OPTIONS.find((v) => v.id === vibeId) ?? VIBE_OPTIONS[0];
  const selectedStyle = ILLUSTRATION_OPTIONS.find((s) => s.id === styleId) ?? ILLUSTRATION_OPTIONS[0];

  const colorLabel =
    selectedVibe.id === 'custom-color'
      ? `Custom${customColor.trim() ? ` — ${customColor.trim()}` : ' (akan dikonfirmasi)'}`
      : selectedVibe.name;
  const illustrationLabel =
    selectedStyle.id === 'custom-illustration'
      ? `Custom${customIllustration.trim() ? ` — ${customIllustration.trim()}` : ' (akan dikonfirmasi)'}`
      : selectedStyle.label === 'Tanpa Ilustrasi'
        ? 'Tanpa ilustrasi (minimalis / foto prewed)'
        : selectedStyle.label;
  const selectedTier = TIER_OPTIONS.find((t) => t.id === selectedTierId) ?? TIER_OPTIONS[0];

  const toggleAddOn = (id: string) => {
    const target = ADD_ON_OPTIONS.find((a) => a.id === id);
    setSelectedAddOns((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      const filtered = target?.exclusiveGroup
        ? prev.filter(
            (item) =>
              ADD_ON_OPTIONS.find((a) => a.id === item)?.exclusiveGroup !== target.exclusiveGroup,
          )
        : prev;
      return [...filtered, id];
    });
  };

  const addOnItems = ADD_ON_OPTIONS.filter((a) => selectedAddOns.includes(a.id));
  const addOnsTotal = addOnItems.reduce((sum, item) => sum + item.price, 0);
  const totalPrice = selectedTier.price + addOnsTotal;

  const briefText = [
    'FORMAT ORDER — KALA MOMEN',
    'Halo Kala Momen! Aku tertarik bikin undangan digital interaktif dengan detail ini:',
    `• Jenis Acara: ${selectedEvent.label}`,
    `• Warna: ${colorLabel}`,
    `• Ilustrasi Watercolor: ${illustrationLabel}`,
    `• Paket: ${selectedTier.name} (${formatIDR(selectedTier.price)})`,
    `• Add-Ons: ${addOnItems.length > 0 ? addOnItems.map((a) => `${a.label} (+${formatIDR(a.price)})`).join(', ') : 'Tidak ada'}`,
    `• Total Harga: ${formatIDR(totalPrice)}`,
    '',
    'Boleh info ketersediaan slot & langkah selanjutnya ya? Terima kasih!',
  ].join('\n');

  const handleCopyAndOpenIG = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea');
      el.value = briefText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 4000);
    window.open('https://instagram.com/kalamomen.invites', '_blank', 'noopener,noreferrer');
  };

  const isDarkVibe = false;

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
  };

  const handleCopyFormat = async () => {
    await copyToClipboard(FORMAT_ORDER_TEMPLATE);
    setFormatCopied(true);
    setTimeout(() => setFormatCopied(false), 3000);
  };

  return (
    <section id="customizer" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A472]/40 bg-[#F4ECE1]/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#7B5D43] uppercase">
            <Wand2 className="h-3.5 w-3.5 text-[#C5A472]" />
            Interactive Customizer &amp; Price Estimator
          </span>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#3D2A1D] sm:text-5xl">
            Racik Nuansa Undanganmu, <span className="italic text-[#9C7A4C]">Lihat Estimasinya Langsung</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B5442] sm:text-base">
            Pilih jenis acara, palet warna, gaya visual, sampai add-ons. Preview kartu dan estimasi harga langsung menyesuaikan secara real-time.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: 4-Step Controls */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Event Type */}
            <div className="rounded-3xl border border-[#E5D7C3] bg-[#FDFBF7] p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3D2A1D] text-xs font-semibold text-[#FBF7F0]">
                  1
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#3D2A1D]">
                  Pilih Jenis Acara
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {EVENT_OPTIONS.map((ev) => {
                  const active = ev.id === eventId;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => setEventId(ev.id)}
                      className={`cursor-pointer rounded-2xl border px-3.5 py-3 text-left text-xs font-medium transition sm:text-sm ${
                        active
                          ? 'border-[#3D2A1D] bg-[#3D2A1D] text-[#FBF7F0] shadow-sm'
                          : 'border-[#E5D7C3] bg-[#FBF7F0] text-[#4E3929] hover:border-[#C5A472]'
                      }`}
                    >
                      {ev.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Color & Vibe */}
            <div className="rounded-3xl border border-[#E5D7C3] bg-[#FDFBF7] p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3D2A1D] text-xs font-semibold text-[#FBF7F0]">
                  2
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#3D2A1D]">
                  Pilih Warna
                </h3>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {VIBE_OPTIONS.map((v) => {
                  const active = v.id === vibeId;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVibeId(v.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? 'border-[#3D2A1D] bg-[#F4ECE1] ring-1 ring-[#3D2A1D]'
                          : 'border-[#E5D7C3] bg-[#FBF7F0] hover:border-[#C5A472]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#3D2A1D]">{v.name}</p>
                        <p className="text-xs text-[#7B6756]">{v.tagline}</p>
                      </div>
                      <div className="flex -space-x-1.5 pl-3">
                        {v.swatch.map((color, idx) => (
                          <span
                            key={idx}
                            className="h-5 w-5 rounded-full border border-black/15 shadow-xs"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
              {selectedVibe.id === 'custom-color' && (
                <input
                  type="text"
                  value={customColor}
                  onChange={(e) => setCustomColor(e.target.value)}
                  placeholder="Tulis warna / palet impianmu, mis. terracotta & cream"
                  className="mt-3 w-full rounded-2xl border border-[#C5A472]/60 bg-[#FBF7F0] px-4 py-3 text-sm text-[#3D2A1D] outline-none placeholder:text-[#9A8573] focus:border-[#3D2A1D]"
                />
              )}
            </div>

            {/* Step 3: Watercolor Illustration */}
            <div className="rounded-3xl border border-[#E5D7C3] bg-[#FDFBF7] p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3D2A1D] text-xs font-semibold text-[#FBF7F0]">
                  3
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#3D2A1D]">
                  Pilih Ilustrasi Watercolor
                </h3>
              </div>
              <p className="mt-2 text-xs text-[#7B6756]">
                Untuk paket <strong>02 · Watercolor / Illustrated</strong>. Pilih “Tanpa Ilustrasi” jika kamu ambil paket 01 · Minimalist / Plain.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {ILLUSTRATION_OPTIONS.map((st) => {
                  const active = st.id === styleId;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStyleId(st.id)}
                      className={`flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition ${
                        active
                          ? 'border-[#3D2A1D] bg-[#F4ECE1] ring-1 ring-[#3D2A1D]'
                          : 'border-[#E5D7C3] bg-[#FBF7F0] hover:border-[#C5A472]'
                      }`}
                    >
                      <div className="relative flex h-28 items-center justify-center overflow-hidden bg-gradient-to-br from-[#F7F1E8] to-[#E9DDCB]">
                        {st.image ? (
                          <img
                            src={st.image}
                            alt={`Preview ilustrasi ${st.label}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <span className="px-3 text-center font-serif text-lg text-[#9C7A4C] italic">
                            Request bebas ✎
                          </span>
                        )}
                        {active && (
                          <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#3D2A1D] text-[#FBF7F0]">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                      <div className="p-3">
                        <p className="text-sm font-semibold text-[#3D2A1D]">{st.label}</p>
                        <p className="mt-0.5 text-[11px] text-[#7B6756]">{st.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              {selectedStyle.id === 'custom-illustration' && (
                <textarea
                  value={customIllustration}
                  onChange={(e) => setCustomIllustration(e.target.value)}
                  rows={2}
                  placeholder="Tulis request ilustrasi bebas, mis. kebun lavender dengan dua kucing"
                  className="mt-3 w-full resize-none rounded-2xl border border-[#C5A472]/60 bg-[#FBF7F0] px-4 py-3 text-sm text-[#3D2A1D] outline-none placeholder:text-[#9A8573] focus:border-[#3D2A1D]"
                />
              )}
            </div>

            {/* Step 4: Package & Add-Ons */}
            <div className="rounded-3xl border border-[#E5D7C3] bg-[#FDFBF7] p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3D2A1D] text-xs font-semibold text-[#FBF7F0]">
                  4
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#3D2A1D]">
                  Pilih Paket &amp; Add-Ons
                </h3>
              </div>

              {/* Tier Selector */}
              <div className="mt-4 space-y-2.5">
                {TIER_OPTIONS.map((tier) => {
                  const active = tier.id === selectedTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => onSelectTierId(tier.id)}
                      className={`flex w-full cursor-pointer flex-col justify-between gap-2 rounded-2xl border p-4 text-left transition sm:flex-row sm:items-center ${
                        active
                          ? 'border-[#3D2A1D] bg-[#F4ECE1] ring-1 ring-[#3D2A1D]'
                          : 'border-[#E5D7C3] bg-[#FBF7F0] hover:border-[#C5A472]'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-serif text-xl font-semibold text-[#3D2A1D]">
                            <span className="mr-1.5 font-normal text-[#9C7A4C] italic">{tier.number}</span>
                            {tier.name}
                          </span>
                          {tier.badge && (
                            <span className="rounded-full bg-[#C5A472]/20 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#7A592F] uppercase">
                              {tier.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-[#7B6756]">
                          Estimasi {tier.timeline} • {tier.revisions} • {tier.activePeriod}
                          <span className="mt-1 block">{tier.styleDetail}</span>
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        {tier.normalPrice && (
                          <p className="text-[11px] text-[#9A8573]">
                            Normal <span className="line-through">{formatIDR(tier.normalPrice)}</span>
                          </p>
                        )}
                        <p className="text-sm font-bold text-[#3D2A1D]">
                          {formatIDR(tier.price)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Add-Ons */}
              <div className="mt-6 border-t border-[#E5D7C3] pt-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7B6756] uppercase">
                  Optional Add-Ons
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {ADD_ON_OPTIONS.map((addon) => {
                    const checked = selectedAddOns.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddOn(addon.id)}
                        className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                          checked
                            ? 'border-[#7D8E70] bg-[#7D8E70]/10'
                            : 'border-[#E5D7C3] bg-[#FBF7F0] hover:border-[#C5A472]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                            checked
                              ? 'border-[#7D8E70] bg-[#7D8E70] text-white'
                              : 'border-[#C5B39B] bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-semibold text-[#3D2A1D]">
                              {addon.label}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] leading-snug text-[#7B6756]">
                            {addon.detail}
                          </p>
                          <p className="mt-1 text-xs font-semibold text-[#7A592F]">
                            +{formatIDR(addon.price)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Live Visual Card Preview & Estimator */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#DFCBB0] bg-[#FDFBF7] p-5 shadow-[0_24px_60px_-24px_rgba(61,42,29,0.22)] sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#7B6756] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#C5A472]" />
                  Live Visual Preview
                </span>
                <span className="rounded-full bg-[#F4ECE1] px-2.5 py-1 text-[10px] font-medium text-[#6B5442]">
                  {selectedEvent.shortLabel}
                </span>
              </div>

              {/* Dynamic Invitation Card */}
              <div
                className="relative overflow-hidden rounded-2xl p-6 text-center transition-all duration-500 sm:p-8"
                style={{
                  backgroundColor: selectedVibe.bg,
                  color: selectedVibe.text,
                  border: `1px solid ${selectedVibe.accent}55`,
                }}
              >
                {/* Decorative corner filigree */}
                <div
                  className="pointer-events-none absolute inset-3 rounded-xl border transition-colors duration-500"
                  style={{ borderColor: `${selectedVibe.accent}45` }}
                />

                {/* Top decorative motif */}
                <div className="relative z-10 flex flex-col items-center">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors duration-500"
                    style={{
                      backgroundColor: selectedVibe.surface,
                      color: isDarkVibe ? selectedVibe.accent : selectedVibe.muted,
                    }}
                  >
                    {selectedStyle.badge}
                  </span>

                  {/* Visual style preview medallion */}
                  <div
                    className="mt-5 flex h-16 w-16 items-center justify-center rounded-full border transition-all duration-500"
                    style={{
                      backgroundColor: selectedVibe.surface,
                      borderColor: `${selectedVibe.accent}66`,
                    }}
                  >
                    {selectedStyle.image ? (
                      <img
                        src={selectedStyle.image}
                        alt=""
                        className="h-[60px] w-[60px] rounded-full object-cover object-top"
                      />
                    ) : selectedVibe.motif === 'custom' ? (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#7E2634] font-serif text-sm font-semibold text-[#F7E5C8] shadow-sm">
                        KM
                      </div>
                    ) : (
                      <svg
                        className="h-8 w-8 transition-colors duration-500"
                        style={{ color: selectedVibe.accent }}
                        viewBox="0 0 36 36"
                        fill="none"
                      >
                        <path
                          d="M18 30V10M18 18C13 18 9 14 9 9C14 9 18 13 18 18ZM18 22C23 22 27 18 27 13C22 13 18 17 18 22Z"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="18" cy="7" r="2" fill="currentColor" />
                      </svg>
                    )}
                  </div>

                  <p
                    className="mt-5 text-[10px] font-medium tracking-[0.22em] uppercase transition-colors duration-500"
                    style={{ color: selectedVibe.muted }}
                  >
                    {selectedEvent.previewEyebrow}
                  </p>

                  <h4 className="mt-2 font-serif text-4xl font-medium tracking-wide transition-colors duration-500">
                    {selectedEvent.previewTitle}
                  </h4>

                  <p
                    className="mx-auto mt-2.5 max-w-[260px] text-xs leading-relaxed transition-colors duration-500"
                    style={{ color: selectedVibe.muted }}
                  >
                    {selectedEvent.previewSubtitle}
                  </p>

                  <div
                    className="my-5 h-px w-16 transition-colors duration-500"
                    style={{ backgroundColor: `${selectedVibe.accent}70` }}
                  />

                  <p className="text-xs font-medium">{selectedEvent.previewDate}</p>
                  <p
                    className="mt-1 text-[11px]"
                    style={{ color: selectedVibe.muted }}
                  >
                    {selectedEvent.previewVenue}
                  </p>

                  <div
                    className="mt-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium tracking-wide transition-colors duration-500"
                    style={{
                      backgroundColor: selectedVibe.accent,
                      color: isDarkVibe ? '#2A1E17' : '#FBF7F0',
                    }}
                  >
                    Buka Undangan • RSVP
                  </div>
                </div>
              </div>

              {/* Price Summary Box */}
              <div className="mt-5 rounded-2xl border border-[#E5D7C3] bg-[#FBF7F0] p-4">
                <div className="flex items-center justify-between text-xs text-[#7B6756]">
                  <span>Paket dipilih</span>
                  <span className="font-semibold text-[#3D2A1D]">{selectedTier.name}</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-xs text-[#7B6756]">
                  <span>Add-ons ({addOnItems.length})</span>
                  <span className="font-medium text-[#3D2A1D]">
                    {addOnsTotal > 0 ? `+${formatIDR(addOnsTotal)}` : '—'}
                  </span>
                </div>
                <div className="mt-3 border-t border-[#E5D7C3] pt-3">
                  <p className="text-[11px] font-medium tracking-wider text-[#7B6756] uppercase">
                    Total Harga
                  </p>
                  <p className="mt-0.5 font-serif text-3xl font-semibold text-[#3D2A1D]">
                    {formatIDR(totalPrice)}
                  </p>
                  <p className="mt-1 text-[11px] text-[#7D8E70]">
                    ✓ Termasuk Self-Service Client Google Sheet (auto-link ?to= &amp; rekap RSVP)
                  </p>
                </div>
              </div>

              {/* Copy Brief + DM IG Button */}
              <button
                type="button"
                onClick={handleCopyAndOpenIG}
                className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#3D2A1D] px-5 py-3.5 text-sm font-semibold text-[#FBF7F0] shadow-md transition hover:bg-[#523928]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#C5A472]" />
                    Brief Tersalin! Lanjut ke DM @kalamomen.invites
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#C5A472]" />
                    Copy Brief &amp; Kirim ke DM IG @kalamomen.invites
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </>
                )}
              </button>
              <p className="mt-2.5 text-center text-[11px] text-[#8A715B]">
                Brief otomatis tersalin ke clipboard—tinggal paste di DM Instagram kami.
              </p>
            </div>
          </div>
        </div>

        {/* Format Order + 5-Step Flow Order */}
        <div id="format-order" className="mt-16 scroll-mt-24 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="rounded-3xl border border-[#E5D7C3] bg-[#FDFBF7] p-6 shadow-xs sm:p-8 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A472]/40 bg-[#F4ECE1]/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#7B5D43] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C5A472]" />
              Cara Order di Kala Momen
            </span>
            <h3 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#3D2A1D] sm:text-4xl">
              5 Langkah Mudah <span className="italic text-[#9C7A4C]">Sampai Undangan Live</span>
            </h3>
            <ol className="mt-6 space-y-4">
              {[
                ['Pilih Vibe & Kirim Format Order', 'Pilih warna, ilustrasi watercolor, dan paket di atas, lalu kirim Format Order ke DM / WhatsApp kami.'],
                ['Konfirmasi & DP 50%', 'Kami konfirmasi konsep, slot, dan total harga. DP 50% untuk mengamankan slot pengerjaan.'],
                ['Kirim Data Acara, Foto & Lagu', 'Kirim detail acara, foto prewed (jika ada), dan lagu favorit untuk musik latar.'],
                ['Cek Preview & Revisi', 'Kamu dapat link preview interaktif untuk dicek di HP, lalu ajukan revisi minor sesuai kuota paket.'],
                ['Pelunasan 50% & Link Live', 'Setelah preview disetujui dan dilunasi, link undangan final langsung live + Self-Service Guest Sheet.'],
              ].map(([title, desc], idx) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3D2A1D] font-serif text-sm font-semibold text-[#FBF7F0]">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#3D2A1D] sm:text-base">{title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#6B5442] sm:text-sm">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col rounded-3xl border border-[#3D2A1D] bg-[#3D2A1D] p-6 text-[#FBF7F0] shadow-md sm:p-8 lg:col-span-5">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#C5A472] uppercase">
              Format Order · Siap Copy-Paste
            </span>
            <h3 className="mt-3 font-serif text-3xl font-medium">
              Tinggal Salin &amp; Kirim ke DM / WA
            </h3>
            <pre className="mt-5 flex-1 rounded-2xl border border-[#C5A472]/30 bg-[#2E1F15] p-4 font-sans text-[12px] leading-relaxed whitespace-pre-wrap text-[#F1E6D6]">
              {FORMAT_ORDER_TEMPLATE}
            </pre>
            <button
              type="button"
              onClick={handleCopyFormat}
              className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C5A472] px-5 py-3 text-sm font-semibold text-[#2E1F15] transition hover:bg-[#D4B788]"
            >
              {formatCopied ? (
                <>
                  <Check className="h-4 w-4" /> Format Order Tersalin!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" /> Salin Format Order
                </>
              )}
            </button>
            <p className="mt-2.5 text-center text-[11px] text-[#D8C6AE]">
              Atau pakai tombol “Copy Brief” di atas—pilihanmu di customizer otomatis terisi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

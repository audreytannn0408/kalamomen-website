import { useState } from 'react';
import { Check, Copy, ExternalLink, Sparkles, Wand2 } from 'lucide-react';
import {
  ADD_ON_OPTIONS,
  EVENT_OPTIONS,
  TIER_OPTIONS,
  VIBE_OPTIONS,
  VISUAL_STYLES,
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
  const [styleId, setStyleId] = useState(VISUAL_STYLES[0].id);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const selectedEvent = EVENT_OPTIONS.find((e) => e.id === eventId) ?? EVENT_OPTIONS[0];
  const selectedVibe = VIBE_OPTIONS.find((v) => v.id === vibeId) ?? VIBE_OPTIONS[0];
  const selectedStyle = VISUAL_STYLES.find((s) => s.id === styleId) ?? VISUAL_STYLES[0];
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
  const totalMin = selectedTier.priceMin + addOnsTotal;
  const totalMax = selectedTier.priceMax + addOnsTotal;

  const briefText = [
    'Halo Kala Momen! Aku tertarik bikin undangan digital interaktif dengan brief ini:',
    `• Jenis Acara: ${selectedEvent.label}`,
    `• Warna & Vibe: ${selectedVibe.name} (${selectedVibe.tagline})`,
    `• Gaya Visual: ${selectedStyle.label} (${selectedStyle.subtitle})`,
    `• Paket: ${selectedTier.name} (${formatIDR(selectedTier.priceMin)} – ${formatIDR(selectedTier.priceMax)})`,
    `• Add-Ons: ${addOnItems.length > 0 ? addOnItems.map((a) => `${a.label} (+${formatIDR(a.price)})`).join(', ') : 'Tidak ada'}`,
    `• Estimasi Total: ${formatIDR(totalMin)} – ${formatIDR(totalMax)}`,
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

  const isDarkVibe = selectedVibe.id === 'minimalist-espresso';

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
                  Pilih Warna, Nuansa &amp; Vibe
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
            </div>

            {/* Step 3: Visual Style */}
            <div className="rounded-3xl border border-[#E5D7C3] bg-[#FDFBF7] p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3D2A1D] text-xs font-semibold text-[#FBF7F0]">
                  3
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#3D2A1D]">
                  Pilih Gaya Visual
                </h3>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {VISUAL_STYLES.map((st) => {
                  const active = st.id === styleId;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStyleId(st.id)}
                      className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                        active
                          ? 'border-[#3D2A1D] bg-[#3D2A1D] text-[#FBF7F0] shadow-sm'
                          : 'border-[#E5D7C3] bg-[#FBF7F0] text-[#3D2A1D] hover:border-[#C5A472]'
                      }`}
                    >
                      <p className="text-sm font-semibold">{st.label}</p>
                      <p
                        className={`mt-1 text-xs ${
                          active ? 'text-[#E3D3BE]' : 'text-[#7B6756]'
                        }`}
                      >
                        {st.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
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
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        {tier.normalMin && tier.normalMax && (
                          <p className="text-[11px] text-[#9A8573] line-through">
                            {formatIDR(tier.normalMin)} – {formatIDR(tier.normalMax)}
                          </p>
                        )}
                        <p className="text-sm font-bold text-[#3D2A1D]">
                          {formatIDR(tier.priceMin)} – {formatIDR(tier.priceMax)}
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
                    {selectedVibe.motif === 'burgundy' ? (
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
                    Estimasi Investasi
                  </p>
                  <p className="mt-0.5 font-serif text-3xl font-semibold text-[#3D2A1D]">
                    {formatIDR(totalMin)} <span className="text-lg font-normal text-[#8A715B]">–</span>{' '}
                    {formatIDR(totalMax)}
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
      </div>
    </section>
  );
}

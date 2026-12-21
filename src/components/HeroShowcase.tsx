import { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

type HeroStyle = 'swans' | 'garden' | 'castle';

const STYLES: { id: HeroStyle; label: string; number: string; caption: string; tier: string }[] = [
  {
    id: 'swans',
    label: 'Watercolor Swans',
    number: '01',
    caption: 'Ketuk "Buka Cerita Kami" untuk membuka undangan watercolor angsa.',
    tier: 'Paket 02 · Watercolor / Illustrated',
  },
  {
    id: 'garden',
    label: 'Floral Garden',
    number: '02',
    caption: 'Ketuk "Buka Undangan" untuk membuka undangan taman floral watercolor.',
    tier: 'Paket 02 · Watercolor / Illustrated',
  },
  {
    id: 'castle',
    label: 'Fairytale Castle',
    number: '03',
    caption: 'Ketuk "Buka Undangan" untuk membuka undangan istana fairytale watercolor.',
    tier: 'Paket 02 · Watercolor / Illustrated',
  },
];

function StatusBar() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 pt-[13px] text-[10px] font-semibold text-[#4A3321]">
      <span>9:41</span>
      <span className="absolute top-[9px] left-1/2 h-[20px] w-[68px] -translate-x-1/2 rounded-full bg-[#0b0b0c]" />
      <span className="flex items-end gap-[2px]">
        <span className="h-[4px] w-[2.5px] rounded-[1px] bg-[#4A3321]" />
        <span className="h-[6px] w-[2.5px] rounded-[1px] bg-[#4A3321]" />
        <span className="h-[8px] w-[2.5px] rounded-[1px] bg-[#4A3321]" />
        <span className="h-[10px] w-[2.5px] rounded-[1px] bg-[#4A3321]" />
        <span className="ml-1.5 h-[8px] w-[14px] rounded-[2px] border border-[#4A3321]/70 p-[1px]">
          <span className="block h-full w-[70%] rounded-[1px] bg-[#4A3321]" />
        </span>
      </span>
    </div>
  );
}

function Ornament() {
  return (
    <div className="mt-3 flex items-center justify-center gap-2.5">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A472]" />
      <span className="block h-1.5 w-1.5 rotate-45 border border-[#C5A472]" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A472]" />
    </div>
  );
}

interface PhoneProps {
  variant: HeroStyle;
}

function WatercolorPhone({ variant }: PhoneProps) {
  const [opened, setOpened] = useState(false);
  const isSwans = variant === 'swans';
  const CONF = {
    swans: {
      art: '/images/hero/swans.webp',
      alt: 'Ilustrasi watercolor dua angsa membentuk hati di danau dengan willow dan mawar',
      pos: 'center 32%',
      glow: 'radial-gradient(60% 55% at 50% 40%, rgba(190,205,170,0.38), rgba(244,236,225,0) 75%)',
      venue: 'Taman Botani, Bandung',
    },
    garden: {
      art: '/images/hero-floral-garden.webp',
      alt: 'Ilustrasi watercolor gazebo taman dikelilingi peony dan dedaunan sage',
      pos: 'center center',
      glow: 'radial-gradient(60% 55% at 50% 40%, rgba(196,205,170,0.36), rgba(244,236,225,0) 75%)',
      venue: 'Bloomshire Garden, Bandung',
    },
    castle: {
      art: '/images/hero-fairytale-castle.webp',
      alt: 'Ilustrasi watercolor istana fairytale di antara awan dengan peony blush',
      pos: 'center center',
      glow: 'radial-gradient(60% 55% at 50% 40%, rgba(226,181,190,0.40), rgba(244,236,225,0) 75%)',
      venue: 'Rosewood Castle Garden, Jakarta',
    },
  } as const;
  const conf = CONF[variant];
  const art = conf.art;

  return (
    <div className="relative mx-auto flex w-full max-w-[420px] flex-col items-center">
      {/* Editorial backdrop */}
      <div
        className="pointer-events-none absolute -inset-x-4 top-6 bottom-10 rounded-[44px] opacity-90"
        style={{ background: conf.glow }}
      />

      <div className="relative animate-float-slow">
        {/* Phone frame */}
        <div
          className="relative h-[560px] w-[272px] rounded-[46px] p-[9px] shadow-[0_40px_70px_-28px_rgba(61,42,29,0.45),0_10px_22px_-10px_rgba(61,42,29,0.25)] sm:h-[590px] sm:w-[286px]"
          style={{ background: 'linear-gradient(145deg,#3a3a3c,#111 40%,#2a2a2c)' }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-[#FBF7F0]">
            <StatusBar />

            {/* Watercolor artwork */}
            <img
              src={art}
              alt={conf.alt}
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out ${
                opened ? 'scale-[1.08] -translate-y-3' : 'scale-100'
              }`}
              style={{ objectPosition: conf.pos }}
              loading="eager"
              decoding="async"
            />
            {isSwans && (
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FBF7F0]/50 to-transparent" />
            )}

            {/* New art: soft ivory halo behind the cover text only (no blur, art stays crisp) */}
            {!isSwans && (
              <div
                className={`pointer-events-none absolute inset-x-0 z-[5] transition-opacity duration-700 ${
                  variant === 'castle' ? 'top-0 h-[52%]' : 'top-[24%] h-[56%]'
                } ${opened ? 'opacity-0' : 'opacity-100'}`}
                style={{
                  background:
                    variant === 'castle'
                      ? 'radial-gradient(70% 60% at 50% 42%, rgba(253,249,242,0.72) 0%, rgba(253,249,242,0.45) 55%, rgba(253,249,242,0) 100%)'
                      : 'radial-gradient(72% 58% at 50% 52%, rgba(253,249,242,0.78) 0%, rgba(253,249,242,0.5) 55%, rgba(253,249,242,0) 100%)',
                }}
              />
            )}

            {/* Closed state: scrim + cover content */}
            <div
              className={`absolute z-10 transition-all duration-700 ease-out ${
                isSwans
                  ? 'inset-x-0 bottom-0'
                  : variant === 'castle'
                    ? 'inset-x-0 top-[9%]'
                    : 'inset-x-0 top-[33%]'
              } ${
                opened ? 'pointer-events-none translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
              }`}
            >
              <div
                className={`px-5 text-center ${
                  isSwans
                    ? 'bg-gradient-to-b from-[#FBF7F0]/0 via-[#FBF7F0]/90 to-[#FBF7F0] pt-24 pb-7'
                    : 'pt-2 pb-2'
                }`}
              >
                {isSwans ? (
                  <>
                    <div className="mx-auto inline-block rounded-xl border border-[#C5A472]/70 bg-white/70 px-4 py-1.5">
                      <p className="text-[8.5px] font-semibold tracking-[0.28em] text-[#9A7B4F]">KEPADA YTH.</p>
                      <p className="font-serif text-[19px] leading-tight font-semibold text-[#3D2A1D]">
                        Bapak &amp; Ibu Wijaya
                      </p>
                    </div>
                    <h3 className="mt-3 font-serif text-[34px] leading-none font-medium text-[#3D2A1D]">
                      Clara <em className="px-0.5 font-normal text-[#9A7B4F]">&amp;</em> Daniel
                    </h3>
                    <p className="mt-2 text-[9.5px] font-medium tracking-[0.22em] text-[#7A6552]">
                      TAMAN BOTANI, BANDUNG
                    </p>
                  </>
                ) : (
                  <div style={{ textShadow: '0 1px 0 rgba(255,253,248,0.9), 0 0 10px rgba(253,249,242,0.85)' }}>
                    <p className="text-[10px] font-semibold tracking-[0.32em] text-[#4A3321]">THE WEDDING OF</p>
                    <h3 className="mt-1.5 font-serif text-[36px] leading-none font-medium text-[#33231A]">
                      Clara <em className="px-0.5 font-normal text-[#8A6A3E]">&amp;</em> Daniel
                    </h3>
                    <Ornament />
                    <div className="mx-auto mt-3 inline-block rounded-xl border border-[#C5A472]/70 bg-[#FFFDF8]/75 px-4 py-1.5 shadow-[0_4px_14px_-8px_rgba(61,42,29,0.35)]">
                      <p className="text-[8.5px] font-semibold tracking-[0.28em] text-[#8A6A3E]" style={{ textShadow: 'none' }}>KEPADA YTH.</p>
                      <p className="font-serif text-[18px] leading-tight font-semibold text-[#33231A]" style={{ textShadow: 'none' }}>
                        Bapak &amp; Ibu Wijaya
                      </p>
                    </div>
                  </div>
                )}

                {isSwans && <Ornament />}

                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#7E8B6C] px-5 py-2.5 text-[12px] font-semibold text-[#FBF7F0] shadow-[0_6px_14px_rgba(74,51,33,0.2)] transition hover:bg-[#6C7A5B]"
                >
                  {isSwans ? 'Buka Cerita Kami' : 'Buka Undangan'} <span aria-hidden>→</span>
                </button>
              </div>
            </div>

            {/* Opened state: story card slides up */}
            <div
              className={`absolute inset-x-0 bottom-0 z-20 transition-all duration-[800ms] ease-out ${
                opened ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-10 opacity-0'
              }`}
            >
              <div className="bg-gradient-to-b from-[#FBF7F0]/0 via-[#FBF7F0]/95 to-[#FBF7F0] px-5 pt-20 pb-6 text-center">
                <div className="rounded-2xl border border-[#C5A472]/50 bg-[#FFFDF9]/90 px-4 py-4 shadow-[0_14px_30px_-18px_rgba(61,42,29,0.35)]">
                  <p className="text-[9px] tracking-[0.3em] text-[#7A6552]">THE WEDDING OF</p>
                  <h3 className="mt-1 font-serif text-[30px] leading-none font-medium text-[#3D2A1D]">
                    Clara <em className="px-0.5 font-normal text-[#9A7B4F]">&amp;</em> Daniel
                  </h3>
                  <Ornament />
                  <div className="mt-3 space-y-2">
                    <div>
                      <p className="text-[9px] font-semibold tracking-[0.24em] text-[#7D8E70] uppercase">
                        Holy Matrimony
                      </p>
                      <p className="text-[11px] text-[#5E4531]">Sabtu, 12 Juni 2027 · 09.00 WIB</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-semibold tracking-[0.24em] text-[#7D8E70] uppercase">
                        Reception
                      </p>
                      <p className="text-[11px] text-[#5E4531]">Sabtu, 12 Juni 2027 · 18.00 WIB</p>
                    </div>
                  </div>
                  <p className="mt-2.5 font-serif text-[14px] text-[#5E4531] italic">
                    {conf.venue}
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <span className="rounded-full bg-[#7E8B6C] px-3.5 py-1.5 text-[10.5px] font-semibold text-[#FBF7F0]">
                      RSVP
                    </span>
                    <span className="rounded-full border border-[#C5A472]/70 px-3.5 py-1.5 text-[10.5px] font-semibold text-[#5E4531]">
                      Lihat Lokasi
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="mt-3 inline-flex cursor-pointer items-center gap-1 text-[10.5px] font-medium tracking-wide text-[#7A6552] transition hover:text-[#3D2A1D]"
                >
                  <RotateCcw className="h-3 w-3" /> Tutup kembali
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroShowcase() {
  const [style, setStyle] = useState<HeroStyle>('swans');
  const active = STYLES.find((s) => s.id === style) ?? STYLES[0];

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      {/* Style switcher */}
      <div className="relative z-10 flex flex-col items-center">
        <span className="mb-2.5 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#8A715B] uppercase">
          <Sparkles className="h-3 w-3 text-[#C5A472]" />
          Coba 3 Gaya Watercolor
        </span>
        <div
          role="tablist"
          aria-label="Pilih gaya undangan"
          className="flex w-full max-w-[440px] items-center gap-1 rounded-full border border-[#DFCBB0] bg-[#F4ECE1]/85 p-1 shadow-xs"
        >
          {STYLES.map((s) => {
            const isActive = s.id === style;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setStyle(s.id)}
                className={`flex-1 cursor-pointer rounded-full px-1.5 py-2 text-center text-[10px] leading-tight font-semibold tracking-wide whitespace-nowrap transition sm:px-2 sm:text-[11.5px] ${
                  isActive
                    ? 'bg-[#3D2A1D] text-[#FBF7F0] shadow-sm'
                    : 'text-[#5B4535] hover:bg-[#FBF7F0]'
                }`}
              >
                <span
                  className={`mr-1 font-serif italic ${isActive ? 'text-[#C5A472]' : 'text-[#9C7A4C]'}`}
                >
                  {s.number}
                </span>
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive stage */}
      <div key={style} className="km-fade-in mt-2">
        <div className="pt-5 pb-2">
          <WatercolorPhone variant={style} />
        </div>
      </div>

      {/* Caption */}
      <div className="mt-3 text-center">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7D8E70] uppercase">
          {active.tier}
        </p>
        <p className="mt-1 text-xs text-[#7B6756]">{active.caption}</p>
      </div>
    </div>
  );
}

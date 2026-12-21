import { useState } from 'react';
import { Calendar, MapPin, RotateCcw, Sparkles } from 'lucide-react';

export function HeroEnvelope() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[420px] select-none">
      {/* Subtle halo behind envelope */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-60 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(197, 164, 114, 0.28), rgba(125, 142, 112, 0.12) 55%, transparent 75%)',
        }}
      />

      <div className="relative pt-10 pb-4">
        {/* Floating hint badge */}
        <div className="mb-4 flex items-center justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A472]/40 bg-[#FBF7F0]/90 px-3.5 py-1 text-[11px] font-medium tracking-[0.14em] text-[#6B5442] uppercase shadow-xs">
            <Sparkles className="h-3 w-3 text-[#C5A472]" />
            {opened ? 'Undangan Terbuka • Interaktif' : 'Ketuk Segel Lilin untuk Membuka'}
          </span>
        </div>

        {/* Envelope Container */}
        <div className="relative mx-auto h-[370px] w-full max-w-[380px] sm:h-[390px]">
          {/* Back of Envelope */}
          <div className="absolute inset-x-0 bottom-0 h-[250px] rounded-2xl border border-[#D8C5A8] bg-gradient-to-b from-[#EDE1CE] to-[#E6D6BE] shadow-[0_24px_60px_-20px_rgba(61,42,29,0.28)]" />

          {/* Animated Mini Invitation Card sliding out */}
          <div
            className={`absolute inset-x-4 rounded-xl border border-[#C5A472]/50 bg-[#FBF7F0] p-5 text-center shadow-[0_18px_40px_-15px_rgba(61,42,29,0.25)] transition-all duration-700 ease-out ${
              opened
                ? 'bottom-[95px] z-30 translate-y-0 opacity-100 scale-100'
                : 'bottom-[34px] z-10 translate-y-6 opacity-90 scale-[0.96]'
            }`}
          >
            {/* Inner gold hairline frame */}
            <div className="relative rounded-lg border border-[#C5A472]/35 px-4 py-5">
              {/* Botanical corner accents */}
              <svg
                className="pointer-events-none absolute top-2 left-2 h-6 w-6 text-[#7D8E70]/60"
                viewBox="0 0 32 32"
                fill="none"
              >
                <path d="M4 26C6 16 14 8 26 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M10 18C7 14 8 10 12 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                <path d="M16 12C15 8 18 5 22 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              </svg>
              <svg
                className="pointer-events-none absolute right-2 bottom-2 h-6 w-6 rotate-180 text-[#7D8E70]/60"
                viewBox="0 0 32 32"
                fill="none"
              >
                <path d="M4 26C6 16 14 8 26 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M10 18C7 14 8 10 12 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                <path d="M16 12C15 8 18 5 22 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              </svg>

              <p className="text-[10px] font-medium tracking-[0.24em] text-[#8A715B] uppercase">
                The Wedding Of
              </p>
              <h3 className="mt-1.5 font-serif text-3xl font-medium tracking-wide text-[#3D2A1D] sm:text-[34px]">
                Clara <span className="italic text-[#C5A472]">&amp;</span> Daniel
              </h3>
              <p className="mt-1 text-[11px] tracking-[0.12em] text-[#7D8E70] uppercase">
                Kepada Yth. Tamu Undangan
              </p>

              <div className="mx-auto my-3 h-px w-16 bg-gradient-to-r from-transparent via-[#C5A472]/70 to-transparent" />

              <div className="space-y-1.5 text-xs text-[#5B4535]">
                <div className="flex items-center justify-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#C5A472]" />
                  <span>Sabtu, 18 Oktober 2026 • 18.00 WIB</span>
                </div>
                <div className="flex items-center justify-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C5A472]" />
                  <span>Glasshouse Garden, Jakarta</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2">
                <a
                  href="#customizer"
                  className="rounded-full bg-[#3D2A1D] px-4 py-1.5 text-[11px] font-medium tracking-wide text-[#FBF7F0] transition hover:bg-[#523928]"
                >
                  Buat Versi Kamu
                </a>
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#D8C5A8] bg-[#F4ECE1] px-3 py-1.5 text-[11px] font-medium text-[#5B4535] transition hover:border-[#C5A472]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Tutup
                </button>
              </div>
            </div>
          </div>

          {/* Envelope Top Flap */}
          <div
            onClick={() => !opened && setOpened(true)}
            className={`absolute inset-x-0 bottom-[125px] h-[125px] origin-top transition-all duration-700 ease-out ${
              opened ? 'z-0 -translate-y-[122px] scale-y-[-0.85] opacity-75' : 'z-20 cursor-pointer translate-y-0 scale-y-100'
            }`}
          >
            <svg viewBox="0 0 380 125" className="h-full w-full drop-shadow-sm" preserveAspectRatio="none">
              <path
                d="M0 12 C0 5 5 0 12 0 L368 0 C375 0 380 5 380 12 L190 122 Z"
                fill="#F4ECE1"
                stroke="#D8C5A8"
                strokeWidth="1.5"
              />
              <path
                d="M14 6 L190 108 L366 6"
                fill="none"
                stroke="#C5A472"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Envelope Front Pocket (Bottom + Side Folds) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[250px] overflow-hidden rounded-2xl border border-[#D8C5A8]">
            <svg viewBox="0 0 380 250" className="h-full w-full" preserveAspectRatio="none">
              {/* Left wing */}
              <path d="M0 0 L190 130 L0 250 Z" fill="#F2E7D8" />
              {/* Right wing */}
              <path d="M380 0 L190 130 L380 250 Z" fill="#EFE3D2" />
              {/* Bottom fold */}
              <path d="M0 250 L190 116 L380 250 Z" fill="#F7EFE4" stroke="#DECBB0" strokeWidth="1.2" />
              {/* Subtle gold V-line */}
              <path d="M18 248 L190 126 L362 248" fill="none" stroke="#C5A472" strokeOpacity="0.35" strokeWidth="1" />
            </svg>

            {/* Printed subtle brand mark on lower pocket */}
            <div className="absolute inset-x-0 bottom-4 text-center">
              <p className="font-serif text-xs tracking-[0.26em] text-[#8A715B]/80 uppercase">
                Kala Momen • Jakarta
              </p>
            </div>
          </div>

          {/* Clickable Burgundy Wax Seal */}
          <button
            type="button"
            onClick={() => setOpened((prev) => !prev)}
            aria-label={opened ? 'Tutup amplop undangan' : 'Buka amplop undangan'}
            className={`group absolute left-1/2 z-40 flex h-[68px] w-[68px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#A24352]/70 bg-gradient-to-br from-[#982F3F] via-[#7E2634] to-[#561620] text-[#FBF7F0] transition-all duration-500 ${
              opened
                ? 'bottom-[38px] scale-90 opacity-90 hover:scale-95'
                : 'bottom-[104px] animate-seal-pulse hover:scale-105'
            }`}
          >
            {/* Inner embossed ring */}
            <span className="flex h-[52px] w-[52px] flex-col items-center justify-center rounded-full border border-[#E6C596]/45 bg-[#731F2C]/40 shadow-inner">
              <span className="font-serif text-lg leading-none font-semibold tracking-wider text-[#F7E5C8]">
                C&amp;D
              </span>
              <span className="mt-0.5 text-[7px] tracking-[0.22em] text-[#E6C596]/90 uppercase">
                {opened ? 'Tutup' : 'Buka'}
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

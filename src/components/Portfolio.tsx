import { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/kalamomen';

const CATEGORIES = ['Semua', 'Wedding', 'Birthday', 'Custom'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

function DemoVignette({ item }: { item: PortfolioItem }) {
  const styles: Record<
    PortfolioItem['theme'],
    { bg: string; accent: string; text: string; badge: string }
  > = {
    bloomshire: {
      bg: 'from-[#EFF4EA] via-[#E4ECDD] to-[#D6E2CE]',
      accent: '#5E7254',
      text: '#263524',
      badge: 'Watercolor Sage',
    },
    gazebo: {
      bg: 'from-[#F6F3EE] via-[#ECE7F0] to-[#E2DDEA]',
      accent: '#7D6D8C',
      text: '#342A3D',
      badge: 'Marble & Wisteria',
    },
    blush: {
      bg: 'from-[#FDF4F6] via-[#F9E6EA] to-[#F3D8DE]',
      accent: '#B97885',
      text: '#4A262E',
      badge: 'Blush Fairytale',
    },
    curtains: {
      bg: 'from-[#FBF0F2] via-[#F2D5DC] to-[#E9BECA]',
      accent: '#9E4D60',
      text: '#471F2A',
      badge: 'Parting Silk',
    },
    embossed: {
      bg: 'from-[#F9F3EC] via-[#EFE3D4] to-[#E5D3BE]',
      accent: '#7E2634',
      text: '#3A1A20',
      badge: 'Burgundy Wax Seal',
    },
    sweet17: {
      bg: 'from-[#2D2129] via-[#402B38] to-[#261B23]',
      accent: '#E2B887',
      text: '#FAF3EB',
      badge: 'Modern Glam',
    },
  };

  const s = styles[item.theme];
  const isDark = item.theme === 'sweet17';

  return (
    <div
      className={`relative flex h-56 flex-col items-center justify-center overflow-hidden bg-gradient-to-br p-6 text-center ${s.bg}`}
    >
      {/* Decorative inner frame */}
      <div
        className="pointer-events-none absolute inset-3 rounded-xl border"
        style={{ borderColor: `${s.accent}40` }}
      />

      {/* Theme-specific subtle visual art */}
      {item.theme === 'curtains' && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#D48B9B]/45 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#D48B9B]/45 to-transparent" />
        </>
      )}

      {item.theme === 'embossed' && (
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C596]/50 bg-[#7E2634] font-serif text-xs font-semibold text-[#F7E5C8] shadow-md">
          C&amp;D
        </div>
      )}

      {item.theme === 'gazebo' && (
        <div
          className="pointer-events-none absolute bottom-0 h-44 w-40 rounded-t-full border-x border-t opacity-40"
          style={{ borderColor: s.accent }}
        />
      )}

      <span
        className="relative z-10 rounded-full px-3 py-0.5 text-[10px] font-semibold tracking-[0.16em] uppercase"
        style={{
          backgroundColor: isDark ? 'rgba(226,184,135,0.16)' : 'rgba(255,255,255,0.72)',
          color: s.accent,
        }}
      >
        {s.badge}
      </span>

      <p
        className="relative z-10 mt-3 font-serif text-3xl font-medium tracking-wide"
        style={{ color: s.text }}
      >
        {item.sampleName}
      </p>

      <p
        className="relative z-10 mt-1 text-[11px] tracking-[0.18em] uppercase opacity-75"
        style={{ color: s.text }}
      >
        Interactive Demo
      </p>
    </div>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState<CategoryFilter>('Semua');

  const filtered =
    filter === 'Semua'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-y border-[#E8DBC8] bg-[#F4ECE1]/65 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A472]/40 bg-[#FBF7F0] px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#7B5D43] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C5A472]" />
              Curated Portfolio Demos
            </span>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#3D2A1D] sm:text-5xl">
              Coba Buka Sendiri <span className="italic text-[#9C7A4C]">Demo Interaktif Kami</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6B5442] sm:text-base">
              Setiap tema dirancang dengan micro-interaction khas—dari tirai sutra yang tersibak, amplop segel lilin, hingga watercolor fairytale.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = cat === filter;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                    active
                      ? 'bg-[#3D2A1D] text-[#FBF7F0] shadow-xs'
                      : 'border border-[#DECBB0] bg-[#FBF7F0] text-[#5B4535] hover:border-[#C5A472]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5D7C3] bg-[#FBF7F0] shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-20px_rgba(61,42,29,0.22)]"
            >
              <DemoVignette item={item} />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#7D8E70] uppercase">
                    {item.category}
                  </span>
                  <span className="text-[11px] text-[#9A8573]">{item.subtitle}</span>
                </div>

                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#3D2A1D]">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#6B5442] sm:text-sm">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-[#E5D7C3] bg-[#F4ECE1]/70 px-2.5 py-1 text-[10px] font-medium text-[#6B5442]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#3D2A1D] bg-[#3D2A1D] px-4 py-2.5 text-xs font-semibold text-[#FBF7F0] transition group-hover:bg-[#523928]"
                  >
                    Buka Demo Interaktif
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A472]" />
                  </a>
                </div>
              </div>
            </article>
          ))}

          {/* Show Custom Bespoke Card when filter is Custom or Semua */}
          {(filter === 'Custom' || filter === 'Semua') && (
            <article className="flex flex-col justify-between overflow-hidden rounded-3xl border border-dashed border-[#C5A472] bg-gradient-to-br from-[#FBF7F0] to-[#F4ECE1] p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C5A472]/20 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#7A592F] uppercase">
                  Custom Event Website
                </span>
                <h3 className="mt-4 font-serif text-3xl font-medium text-[#3D2A1D]">
                  Punya Konsep Impian Sendiri?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6B5442]">
                  Untuk Lamaran / Sangjit, Bridal &amp; Baby Shower, Private Dinner, hingga Brand Launch—kami bisa rancang undangan digital 100% sesuai moodboard dan palet acaramu.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href="#customizer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#3D2A1D] px-4 py-2.5 text-xs font-semibold text-[#3D2A1D] transition hover:bg-[#3D2A1D] hover:text-[#FBF7F0]"
                >
                  Coba Customizer Sekarang
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

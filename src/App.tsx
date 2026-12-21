import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  FileSpreadsheet,
  Instagram,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { HeroShowcase } from './components/HeroShowcase';
import { Customizer } from './components/Customizer';
import { Portfolio } from './components/Portfolio';
import {
  FAQ_ITEMS,
  TIER_OPTIONS,
  WORKFLOW_STEPS,
  formatIDR,
  type TierOption,
} from './data/kalamomen';

const NAV_LINKS = [
  { href: '#customizer', label: 'Customizer' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#pricelist', label: 'Pricelist' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#faq', label: 'T&C & FAQ' },
];

export default function App() {
  const [selectedTierId, setSelectedTierId] = useState<TierOption['id']>('watercolor');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleChooseTier = (id: TierOption['id']) => {
    setSelectedTierId(id);
    const el = document.getElementById('customizer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF7F0] text-[#3D2A1D]">
      {/* Sticky Editorial Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#E8DBC8]/80 bg-[#FBF7F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/avatar.jpg"
              alt="Kala Momen Monogram"
              className="h-10 w-10 rounded-full border border-[#DECBB0] object-cover shadow-xs"
            />
            <div>
              <p className="font-serif text-lg leading-none font-semibold tracking-[0.14em] text-[#3D2A1D] uppercase">
                Kala Momen
              </p>
              <p className="mt-0.5 text-[10px] tracking-[0.16em] text-[#8A715B] uppercase">
                Interactive Invitations
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-wide text-[#5B4535] transition hover:text-[#3D2A1D]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://instagram.com/kalamomen.invites"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#3D2A1D] px-4 py-2 text-xs font-semibold text-[#FBF7F0] transition hover:bg-[#523928]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#C5A472]" />
              @kalamomen.invites
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DECBB0] text-[#3D2A1D] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E8DBC8] bg-[#FBF7F0] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 text-sm font-medium text-[#4E3929]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://instagram.com/kalamomen.invites"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#3D2A1D] px-4 py-2.5 text-xs font-semibold text-[#FBF7F0]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#C5A472]" />
                DM @kalamomen.invites
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="paper-grain relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
          {/* Hero Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#DFCBB0] bg-[#F4ECE1]/85 py-1.5 pr-4 pl-2 shadow-xs">
              <img
                src="/avatar.jpg"
                alt="KM"
                className="h-7 w-7 rounded-full border border-[#C5A472]/50 object-cover"
              />
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#6B5442] uppercase">
                Kala Momen • Interactive Digital Invitations
              </span>
            </div>

            <h1 className="mt-6 font-serif text-[44px] leading-[1.06] font-medium tracking-tight text-[#3D2A1D] sm:text-6xl lg:text-[64px]">
              Bukan Sekadar Link.{' '}
              <span className="italic text-[#9C7A4C]">Undangan Digital Interaktif</span> yang
              Beneran Bisa Dibuka.
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#624C3B] sm:text-base">
              Dirancang dengan sentuhan luxury boutique untuk momen paling berkesan—mulai dari{' '}
              <strong className="font-semibold text-[#3D2A1D]">
                Wedding, Lamaran &amp; Sangjit, Birthday / Sweet 17, Bridal &amp; Baby Shower
              </strong>
              , hingga <strong className="font-semibold text-[#3D2A1D]">Custom Event Website</strong>.
              Buka amplop, sibak tirai, rasakan kehangatannya sebelum hari-H tiba.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#customizer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#3D2A1D] px-6 py-3.5 text-sm font-semibold text-[#FBF7F0] shadow-md transition hover:bg-[#523928]"
              >
                Coba Customizer &amp; Estimasi Harga
                <ArrowRight className="h-4 w-4 text-[#C5A472]" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-[#C5A472] bg-[#FBF7F0] px-6 py-3.5 text-sm font-semibold text-[#3D2A1D] transition hover:bg-[#F4ECE1]"
              >
                Lihat Portfolio Demo
              </a>
            </div>

            {/* Subtle Trust Strip */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[#E5D7C3] pt-6">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#3D2A1D]">1–2 Hari</p>
                <p className="mt-0.5 text-[11px] text-[#7B6756]">Minimalist siap tayang</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#3D2A1D]">Open to All</p>
                <p className="mt-0.5 text-[11px] text-[#7B6756]">Tanpa login, cepat di HP</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#3D2A1D]">Self-Service</p>
                <p className="mt-0.5 text-[11px] text-[#7B6756]">Guest Sheet + RSVP</p>
              </div>
            </div>
          </div>

          {/* Hero Interactive Style Showcase */}
          <div className="lg:col-span-5">
            <HeroShowcase />
          </div>
        </div>
      </section>

      {/* INTERACTIVE CUSTOMIZER & LIVE PRICE ESTIMATOR */}
      <Customizer selectedTierId={selectedTierId} onSelectTierId={setSelectedTierId} />

      {/* PORTFOLIO DEMO SHOWCASE */}
      <Portfolio />

      {/* PRICELIST COMPARISON */}
      <section id="pricelist" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A472]/40 bg-[#F4ECE1]/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#7B5D43] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C5A472]" />
              Transparent Boutique Pricelist
            </span>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#3D2A1D] sm:text-5xl">
              Pilih Paket yang Paling Pas untuk <span className="italic text-[#9C7A4C]">Ceritamu</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6B5442] sm:text-base">
              Harga transparan tanpa biaya tersembunyi. Promo Soft-Launch tersedia terbatas untuk slot bulan ini.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 md:gap-8">
            {TIER_OPTIONS.map((tier) => (
              <div
                key={tier.id}
                className={`relative flex flex-col overflow-hidden rounded-3xl border transition ${
                  tier.highlighted
                    ? 'border-[#C5A472] bg-gradient-to-b from-[#3D2A1D] to-[#2F2016] text-[#FBF7F0] shadow-[0_24px_60px_-20px_rgba(61,42,29,0.45)]'
                    : 'border-[#E5D7C3] bg-[#FDFBF7] text-[#3D2A1D] shadow-xs'
                }`}
              >
                {/* Visual preview thumbnail */}
                <div
                  className={`relative flex h-[300px] items-center justify-center overflow-hidden sm:h-[330px] ${
                    tier.highlighted
                      ? 'bg-gradient-to-br from-[#4A3526] via-[#3D2A1D] to-[#2A1C13]'
                      : 'bg-gradient-to-br from-[#F7F1E8] via-[#F1E8DA] to-[#E9DDCB]'
                  }`}
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-70"
                    style={{
                      background: tier.highlighted
                        ? 'radial-gradient(55% 60% at 50% 55%, rgba(197,164,114,0.28), transparent 75%)'
                        : 'radial-gradient(55% 60% at 50% 55%, rgba(255,255,255,0.55), transparent 75%)',
                    }}
                  />
                  {tier.thumbnails.length === 1 ? (
                    <img
                      src={tier.thumbnails[0].src}
                      alt={tier.thumbnails[0].alt}
                      loading="lazy"
                      className="relative h-[250px] w-[250px] rounded-2xl object-cover shadow-[0_24px_45px_-20px_rgba(61,42,29,0.45)] ring-1 ring-[#C5A472]/30 sm:h-[280px] sm:w-[280px]"
                    />
                  ) : (
                    <div className="relative flex items-end justify-center gap-4 pt-4">
                      {tier.thumbnails.map((thumb, idx) => (
                        <div
                          key={thumb.src}
                          className={`relative w-[124px] rounded-[24px] bg-gradient-to-br from-[#3a3a3c] via-[#111] to-[#2a2a2c] p-[5px] shadow-[0_24px_45px_-18px_rgba(0,0,0,0.55)] sm:w-[138px] ${
                            idx === 0 ? '-rotate-3 translate-y-2' : 'rotate-3'
                          }`}
                        >
                          <div className="relative aspect-[9/18.5] overflow-hidden rounded-[20px] bg-[#FBF7F0]">
                            <img
                              src={thumb.src}
                              alt={thumb.alt}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                            <span className="absolute top-2 left-1/2 h-[9px] w-[36px] -translate-x-1/2 rounded-full bg-[#0b0b0c]" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  <span
                    className={`absolute top-4 left-4 rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase ${
                      tier.highlighted ? 'bg-[#C5A472] text-[#2A1C13]' : 'bg-[#FBF7F0]/90 text-[#8A673B]'
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-serif text-2xl italic ${
                        tier.highlighted ? 'text-[#C5A472]' : 'text-[#9C7A4C]'
                      }`}
                    >
                      {tier.number}
                    </span>
                    <span className={`h-px flex-1 ${tier.highlighted ? 'bg-[#C5A472]/35' : 'bg-[#E5D7C3]'}`} />
                  </div>
                  <h3 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">{tier.name}</h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                      tier.highlighted ? 'text-[#DFD0BE]' : 'text-[#6B5442]'
                    }`}
                  >
                    {tier.description}
                  </p>

                  <div
                    className={`mt-4 rounded-2xl border p-3.5 ${
                      tier.highlighted
                        ? 'border-[#C5A472]/40 bg-[#C5A472]/10'
                        : 'border-[#E5D7C3] bg-[#F4ECE1]/70'
                    }`}
                  >
                    <p
                      className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${
                        tier.highlighted ? 'text-[#D4B788]' : 'text-[#7D8E70]'
                      }`}
                    >
                      {tier.styleLabel}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        tier.highlighted ? 'text-[#F2E9DD]' : 'text-[#4E3929]'
                      }`}
                    >
                      {tier.styleDetail}
                    </p>
                  </div>

                  <div className="mt-6 border-y border-current/15 py-5">
                    {tier.normalPrice && (
                      <p
                        className={`text-xs ${
                          tier.highlighted ? 'text-[#B9A48D]' : 'text-[#9A8573]'
                        }`}
                      >
                        Soft-Launch Promo · Normal{' '}
                        <span className="line-through">{formatIDR(tier.normalPrice)}</span>
                      </p>
                    )}
                    <p className="mt-1 font-serif text-4xl font-semibold">{formatIDR(tier.price)}</p>
                    <p
                      className={`mt-1.5 text-xs ${
                        tier.highlighted ? 'text-[#D4B788]' : 'text-[#7D8E70]'
                      }`}
                    >
                      {tier.timeline} • {tier.activePeriod}
                    </p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.highlighted ? 'text-[#C5A472]' : 'text-[#7D8E70]'
                          }`}
                        />
                        <span className={tier.highlighted ? 'text-[#F2E9DD]' : 'text-[#4E3929]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleChooseTier(tier.id)}
                    className={`mt-8 w-full cursor-pointer rounded-full px-5 py-3 text-xs font-semibold tracking-wide transition ${
                      tier.highlighted
                        ? 'bg-[#C5A472] text-[#2A1C13] hover:bg-[#D4B788]'
                        : 'bg-[#3D2A1D] text-[#FBF7F0] hover:bg-[#523928]'
                    }`}
                  >
                    Simulasikan Paket Ini di Customizer
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Self-Service Client Google Sheet Highlight Banner */}
          <div className="mt-10 rounded-3xl border border-[#7D8E70]/35 bg-[#7D8E70]/10 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#7D8E70] text-[#FBF7F0] shadow-xs">
                  <FileSpreadsheet className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#4E6143] uppercase">
                    Included in Every Package
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#2E3B27]">
                    Self-Service Client Google Sheet — Bebas Kelola Daftar Tamu Sendiri
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#46573D] sm:text-sm">
                    Setiap pasangan langsung dapat 1 template Google Sheet pribadi berisi{' '}
                    <strong>auto-generator link personal (?to=Nama+Tamu)</strong>,{' '}
                    <strong>template chat WhatsApp siap kirim</strong>, dan{' '}
                    <strong>tab rekap RSVP real-time</strong>. Praktis, fleksibel kapan saja. Butuh dibantu
                    input &amp; manage tamu? Tersedia add-on <em>Admin Guest List &amp; WA Blast</em> (+Rp 200.000).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALUR PEMESANAN & TIMELINE PENGERJAAN */}
      <section
        id="timeline"
        className="scroll-mt-20 border-y border-[#E8DBC8] bg-[#F4ECE1]/65 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A472]/40 bg-[#FBF7F0] px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#7B5D43] uppercase">
              <Clock className="h-3.5 w-3.5 text-[#C5A472]" />
              Alur Pemesanan &amp; Timeline
            </span>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#3D2A1D] sm:text-5xl">
              Cara Order di Kala Momen: <span className="italic text-[#9C7A4C]">5 Langkah Mudah</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-3xl border border-[#E5D7C3] bg-[#FBF7F0] p-6 shadow-xs"
              >
                <span className="font-serif text-4xl font-semibold text-[#C5A472]/80">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#3D2A1D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6B5442] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Estimated Timelines Strip */}
          <div className="mt-10 grid gap-4 rounded-3xl border border-[#DFCBB0] bg-[#FDFBF7] p-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#FBF7F0] p-4">
              <p className="text-[11px] font-semibold tracking-wider text-[#8A715B] uppercase">
                01 · Minimalist / Plain
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#3D2A1D]">
                1–2 Hari Kerja
              </p>
            </div>
            <div className="rounded-2xl bg-[#FBF7F0] p-4">
              <p className="text-[11px] font-semibold tracking-wider text-[#8A715B] uppercase">
                02 · Watercolor / Illustrated
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#3D2A1D]">
                3–5 Hari Kerja
              </p>
            </div>
            <div className="rounded-2xl border border-[#C5A472]/45 bg-[#C5A472]/12 p-4">
              <p className="text-[11px] font-semibold tracking-wider text-[#7A592F] uppercase">
                Butuh Cepat?
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#3D2A1D]">
                Express 24 Jam
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TERMS & CONDITIONS + FAQ ACCORDION */}
      <section id="faq" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A472]/40 bg-[#F4ECE1]/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#7B5D43] uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C5A472]" />
              Terms &amp; Conditions • FAQ
            </span>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#3D2A1D] sm:text-5xl">
              Hal Penting yang <span className="italic text-[#9C7A4C]">Perlu Kamu Tahu</span>
            </h2>
            <p className="mt-3 text-sm text-[#6B5442] sm:text-base">
              Ringkas, jelas, dan transparan—supaya persiapan acaramu terasa tenang dari awal sampai hari-H.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#E5D7C3] bg-[#FDFBF7] transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-serif text-xl font-medium text-[#3D2A1D] sm:text-2xl">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9C7A4C] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#EFE5D8] px-6 pt-4 pb-5 text-sm leading-relaxed text-[#624C3B]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E5D7C3] bg-[#3D2A1D] text-[#FBF7F0]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <img
                src="/avatar.jpg"
                alt="Kala Momen Monogram"
                className="h-14 w-14 rounded-full border border-[#C5A472]/60 object-cover"
              />
              <div>
                <p className="font-serif text-2xl font-medium tracking-[0.12em] uppercase">
                  Kala Momen
                </p>
                <p className="mt-0.5 text-xs tracking-[0.12em] text-[#D7C4AE]">
                  Interactive Digital Invitations • @kalamomen.invites
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#customizer"
                className="rounded-full border border-[#C5A472]/50 px-5 py-2.5 text-xs font-semibold text-[#FBF7F0] transition hover:bg-[#C5A472]/15"
              >
                Coba Customizer
              </a>
              <a
                href="https://instagram.com/kalamomen.invites"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C5A472] px-5 py-2.5 text-xs font-semibold text-[#2A1C13] transition hover:bg-[#D4B788]"
              >
                <Instagram className="h-4 w-4" />
                DM @kalamomen.invites
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#C7B39C] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Kala Momen. Crafted with warmth in Jakarta.</p>
            <div className="flex flex-wrap gap-5">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-[#FBF7F0]">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

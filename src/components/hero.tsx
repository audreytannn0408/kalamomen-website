"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { heroTemplates } from "@/data/site";
import { Sprig } from "@/components/garden";
import { Motif } from "@/components/watercolor-motifs";

const styles = heroTemplates();
const ROTATE_MS = 3500;

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (styles.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % styles.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  const current = styles[active];

  return (
    <section className="garden-hero overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-[28rem] w-[28rem] rounded-full bg-[#D7E3CD] opacity-30 blur-3xl" />
        <div className="absolute -right-16 top-8 h-[22rem] w-[22rem] rounded-full bg-[#F4D7DD] opacity-30 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-64 w-[28rem] rounded-full bg-[#F8ECD4] opacity-30 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-[#EAF0E3] opacity-30 blur-3xl" />
        <img src="/images/08-manor-garden.jpg" alt="" className="garden-manor-wash" />
        <div className="garden-hero-veil" />
        <Sprig className="sprig-tr" />
        <Sprig className="sprig-bl" />
      </div>

      {/* Hand-painted watercolor vignettes on the left side of the hero */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <Motif kind="roses" motion="bloom" className="hero-motif-roses" />
        <Motif kind="fountain" motion="sway" delay={-2.5} className="hero-motif-fountain" />
        <Motif kind="leaves" motion="drift" delay={-5} flip className="hero-motif-leaves" />
      </div>

      <div className="shell relative z-[1] grid items-center gap-10 pb-8 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-16 lg:pt-14">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-blush bg-white/70 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-rose shadow-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden="true" />
          Soft-Launch Batch · Slot Terbatas
        </p>
        <p className="mt-5 font-script text-4xl text-rose sm:text-5xl">dengan lembut</p>
        <h1 className="mt-1 max-w-xl font-display text-[2.65rem] leading-[1.05] text-ink sm:text-6xl lg:text-[4.6rem]">
          Ceritamu, <em className="italic text-rose">dilukis</em> jadi undangan.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
          Undangan digital selembut lukisan cat air — handcrafted untuk wedding, Sweet 17, dan momen spesial yang nggak mau template kaku.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link href="/designs" className="btn-primary">
            Lihat 15 Koleksi
          </Link>
          <Link href="/#format-order" className="btn-secondary">
            Format Order
          </Link>
        </div>
        <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-[0.14em] text-ink/55">
          <li>15 koleksi asli</li>
          <li>RSVP ke Google Sheets</li>
          <li>All-in Rp 199k</li>
          <li>1–2 hari kerja</li>
        </ul>
      </div>

      <div className="relative mx-auto w-full max-w-[380px]">
        <div className="absolute -left-10 top-10 -z-10 h-40 w-40 rounded-full bg-[#F4D7DD]/80 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-8 bottom-16 -z-10 h-40 w-40 rounded-full bg-[#D7E3CD]/90 blur-3xl" aria-hidden="true" />
        <div className="absolute left-10 top-1/2 -z-10 h-28 w-28 rounded-full bg-[#F8ECD4]/90 blur-3xl" aria-hidden="true" />

        <div className="floaty">
          <div className="rounded-[2.6rem] border-[10px] border-white bg-white shadow-[0_30px_80px_rgba(59,49,46,0.16)]">
            <div className="relative aspect-[9/19] overflow-hidden rounded-[1.9rem] bg-paper2">
              <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#3B312E]/85" aria-hidden="true" />
              {styles.map((style, index) => (
                <img
                  key={style.id}
                  src={"/images/hero-covers/" + style.id + ".webp"}
                  alt={index === active ? "Cover undangan " + style.title + ", " + style.couple : ""}
                  aria-hidden={index !== active}
                  width={780}
                  height={1646}
                  className={"hero-cover-fade absolute inset-0 h-full w-full object-cover " + (index === active ? "opacity-100" : "opacity-0")}
                />
              ))}
            </div>
          </div>
        </div>

        <p className="mt-5 text-center font-display text-2xl italic text-ink/60" aria-live="polite">
          {current.title}
        </p>
      </div>
      </div>
    </section>
  );
}

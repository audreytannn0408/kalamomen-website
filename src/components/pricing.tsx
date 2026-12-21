import Link from "next/link";
import { GardenBand } from "@/components/garden";
import {
  EXPRESS_PRICE_LABEL,
  PDF_PRICE_LABEL,
  TURNAROUND,
  addOnCards,
  allInPackage,
  kPrice,
  valueRows,
} from "@/data/site";

export function Pricing() {
  return (
    <GardenBand id="harga" tone="sage" className="scroll-mt-36">
      <div className="shell py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="font-script text-4xl text-rose">soft-launch</p>
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">Pricelist Soft-Launch</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
          Satu harga all-in untuk semua tema, selesai dalam {TURNAROUND}. Slot batch ini terbatas.
        </p>
      </div>

      <div className="mt-8 grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <Comparison />
        <PriceCard />
      </div>

      <div className="mt-10">
        <h3 className="font-display text-3xl text-ink">Add-on, kalau kamu butuh</h3>
        <p className="mt-2 max-w-2xl text-sm text-ink/70">
          Express 24 Jam {EXPRESS_PRICE_LABEL}. Interactive PDF tetap {PDF_PRICE_LABEL}.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {addOnCards.map((addOn) => (
            <article
              key={addOn.id}
              data-testid={addOn.id === "express" ? "addon-express" : undefined}
              className={`card p-5 ${addOn.id === "express" ? "!bg-[#F8ECD4]/80" : ""}`}
            >
              <h4 className="font-semibold text-ink">{addOn.name}</h4>
              <div className="mt-2 space-y-1">
                {addOn.prices.map((price) => (
                  <p key={price} className="font-display text-2xl text-ink">
                    {price}
                  </p>
                ))}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{addOn.detail}</p>
            </article>
          ))}
        </div>
      </div>
      </div>
    </GardenBand>
  );
}

function Comparison() {
  return (
    <article data-testid="value-comparison" className="card p-5 sm:p-7">
      <p className="font-script text-3xl text-rose">nilai yang terasa</p>
      <h3 className="mt-1 font-display text-3xl leading-tight text-ink sm:text-4xl">Kenapa Rp 199k?</h3>
      <p className="mt-2 text-sm text-ink/70">Undangan 50k-an vs Kala Invites</p>
      <div className="mt-5 overflow-hidden rounded-[22px] ring-1 ring-rose/10">
        <table className="w-full table-fixed border-collapse text-left text-[13px] leading-snug sm:text-sm">
          <caption className="sr-only">Perbandingan undangan 50k-an dan Kala Invites</caption>
          <thead>
            <tr>
              <th className="w-1/2 bg-[#EAF0E3] px-3 py-3 text-xs font-semibold text-[#5A6E53] sm:px-4">
                Undangan 50k-an
              </th>
              <th className="w-1/2 bg-[#7A4252] px-3 py-3 text-xs font-semibold text-paper sm:px-4">
                Kala Invites
              </th>
            </tr>
          </thead>
          <tbody>
            {valueRows.map((row) => (
              <tr key={row.market} className="border-t border-rose/10">
                <td className="break-words bg-[rgba(253,249,244,0.55)] px-3 py-3 align-top text-ink/60 sm:px-4">{row.market}</td>
                <td className="break-words bg-[#F4D7DD]/45 px-3 py-3 align-top font-medium text-ink sm:px-4">
                  <KalaCell text={row.kala} emphasize={row.emphasize} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

function KalaCell({ text, emphasize }: { text: string; emphasize?: "curated" }) {
  if (emphasize !== "curated") return text;
  const [before, after] = text.split("curated");
  return (
    <>
      {before}
      <em className="font-display italic">curated</em>
      {after}
    </>
  );
}

function PriceCard() {
  const pack = allInPackage;
  return (
    <article
      data-testid="price-all-in"
      data-turnaround={TURNAROUND}
      className="card relative flex flex-col bg-[linear-gradient(180deg,rgba(253,249,244,0.94),rgba(244,215,221,0.55))] p-6 sm:p-8"
    >
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-rose">Soft-Launch</p>
      <h3 className="mt-2 font-display text-4xl leading-tight text-ink">{pack.name}</h3>
      <p className="mt-2 text-sm font-medium text-rose">{pack.themes}</p>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">{pack.blurb}</p>
      <p className="mt-6 text-sm text-ink/45">
        <span className="sr-only">Harga sebelumnya </span>
        <span className="line-through">{kPrice(pack.was)}</span>
      </p>
      <p className="font-display text-5xl text-ink">Rp {kPrice(pack.price)}</p>
      <p className="mt-1 text-sm font-semibold text-rose">Pengerjaan {pack.turnaround}</p>
      <ul className="mt-6 space-y-2 text-sm text-ink/80">
        {pack.includes.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-0.5 text-rose" aria-hidden="true">
              ✓
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <Link href="/#format-order" className="btn-primary mt-8">
        Pakai paket ini
      </Link>
    </article>
  );
}

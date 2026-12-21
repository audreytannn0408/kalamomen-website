import { rsvpRows } from "@/data/site";
import { GardenBand } from "@/components/garden";

const statusTone: Record<string, string> = {
  Hadir: "bg-sage/80 text-ink",
  Belum: "bg-butter text-ink",
  "Tidak hadir": "bg-blush text-ink",
};

export function Features() {
  return (
    <GardenBand id="fitur" tone="blush">
      <div className="shell scroll-mt-36 py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="font-script text-4xl text-rose">yang paling disayang</p>
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">Kenapa Kala Invites?</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
          Yang paling sering dicari calon pengantin — sudah termasuk di paket All-In Rp 199k. Interactive PDF tetap opsional, {"< 500k"}.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-6">
        <article className="card min-w-0 p-5 sm:p-6 lg:col-span-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-3xl text-ink">RSVP Auto-Sync ke Google Sheets</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/70">
                Tamu isi kehadiran di undangan, barisnya masuk spreadsheet kamu. Nggak perlu salin-tempel tengah malam.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-sage/70 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink">
              Live
            </span>
          </div>
          <div className="mt-5 overflow-hidden rounded-2xl border border-sage/80 bg-white">
            <div className="flex items-center justify-between bg-sage/50 px-3 py-2 text-xs font-semibold">
              <span>RSVP · Google Sheets</span>
              <span className="rounded-full bg-white/80 px-2 py-0.5 text-rose">contoh tampilan</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <caption className="sr-only">Contoh tabel RSVP yang tersinkron ke Google Sheets</caption>
                <thead className="text-[0.68rem] uppercase tracking-[0.14em] text-ink/50">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Nama</th>
                    <th className="px-3 py-2 font-semibold">Status</th>
                    <th className="px-3 py-2 font-semibold">Pax</th>
                  </tr>
                </thead>
                <tbody>
                  {rsvpRows.map((row) => (
                    <tr key={row.name} className="border-t border-sage/40">
                      <td className="px-3 py-2.5">{row.name}</td>
                      <td className="px-3 py-2.5">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusTone[row.status]}`}>{row.status}</span>
                      </td>
                      <td className="px-3 py-2.5 tabular-nums">{row.pax}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>

        <article className="card flex min-w-0 flex-col justify-between bg-blush/30 p-5 sm:p-6 lg:col-span-2">
          <p className="font-display text-7xl leading-none text-rose">∞</p>
          <div>
            <h3 className="font-display text-3xl text-ink">Unlimited Nama Tamu</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Satu undangan, sebanyak tamu yang kamu mau. Nama di amplop digital nggak kena kuota kaku.
            </p>
          </div>
        </article>

        <article className="card min-w-0 p-5 sm:p-6 lg:col-span-3">
          <h3 className="font-display text-3xl text-ink">Musik & Love Story Interaktif</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            Lagu pilihan kalian, timeline cerita, dan bagian yang bisa dibaca pelan — undangannya terasa hidup.
          </p>
          <div className="mt-5 flex items-center gap-4 rounded-2xl bg-paper2 p-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-rose text-paper" aria-hidden="true">
              ▶
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">Lagu kalian</p>
              <p className="text-xs text-ink/55">Love story · dibaca pelan</p>
              <div className="mt-2 flex h-8 items-end gap-1" aria-hidden="true">
                {[4, 7, 5, 9, 6, 8, 4, 7, 5, 8, 6].map((bar, index) => (
                  <span key={index} className="w-1.5 rounded-full bg-rose/70" style={{ height: `${bar * 3}px` }} />
                ))}
              </div>
            </div>
          </div>
        </article>

        <article className="card min-w-0 p-5 sm:p-6 lg:col-span-3">
          <h3 className="font-display text-3xl text-ink">Google Maps & Amplop Digital</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            Lokasi acara tinggal diketuk. Amplop digital untuk yang mau kirim tanda kasih, rapi dan sopan.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="relative h-28 overflow-hidden rounded-2xl bg-sage/45">
              <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-rose" aria-hidden="true" />
              <div className="absolute left-1/2 top-[42%] h-5 w-5 -translate-x-1/2 -translate-y-full rounded-full bg-rose shadow-soft" aria-hidden="true" />
              <p className="absolute bottom-2 left-2 rounded-full bg-white/85 px-2.5 py-1 text-[0.68rem] font-semibold">Google Maps</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-butter/50 p-4">
              <span className="font-script text-4xl leading-none text-rose" aria-hidden="true">
                K
              </span>
              <p className="text-sm leading-snug">Amplop digital, tanda kasih yang lembut.</p>
            </div>
          </div>
        </article>

        <article className="flex flex-col gap-4 rounded-[28px] border border-[#7E9474]/30 bg-[#243128] px-5 py-6 text-paper shadow-card sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:col-span-6">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-butter">Tersedia juga</p>
            <h3 className="mt-1 font-display text-3xl sm:text-4xl">Interactive PDF Invite</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/75">
              Untuk yang butuh filenya, bukan cuma link web. Tetap terasa interaktif, harganya {"< 500k"}.
            </p>
          </div>
          <a href="#harga" className="inline-flex min-h-11 items-center justify-center rounded-full bg-butter px-6 text-sm font-semibold text-ink">
            Lihat di pricelist
          </a>
        </article>
      </div>
      </div>
    </GardenBand>
  );
}

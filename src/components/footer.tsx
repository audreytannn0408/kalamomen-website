import Link from "next/link";
import { HANDLE, INSTAGRAM_URL, THREADS_URL, whatsappLink } from "@/data/site";
import { Sprig } from "@/components/garden";

export function Footer() {
  return (
    <footer className="garden-band tone-sage border-t border-[#7E9474]/25">
      <Sprig className="sprig-tr" />
      <Sprig className="sprig-bl" />
      <div className="shell relative z-[1] grid gap-8 py-12 sm:grid-cols-[1.4fr_1fr] sm:py-16">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/images/kala-invites-logo-circle.png"
              alt=""
              width={512}
              height={512}
              className="h-14 w-14"
            />
            <div>
              <p className="font-script text-4xl leading-none text-ink">Kala Invites</p>
              <p className="mt-1 text-sm text-ink/65">Ceritamu, dilukis jadi undangan.</p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
            Studio undangan digital untuk wedding, Sweet 17, dan perayaan intim. Cat air, kertas kapas, dan kalimat yang pelan.
          </p>
        </div>
        <div className="grid gap-6 sm:justify-items-end">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink/45">Ikuti studio</p>
            <p className="mt-2 font-display text-2xl text-ink">{HANDLE}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="btn-secondary min-h-10 px-4 text-xs">
                Instagram
              </a>
              <a href={THREADS_URL} target="_blank" rel="noreferrer" className="btn-secondary min-h-10 px-4 text-xs">
                Threads
              </a>
              <a
                href={whatsappLink("Halo Kala Invites, aku mau tanya soal undangan digitalnya ya!")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-10 px-4 text-xs"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink/70" aria-label="Footer">
            <Link href="/designs" className="hover:text-rose">
              Pilihan Design
            </Link>
            <Link href="/#harga" className="hover:text-rose">
              Harga
            </Link>
            <Link href="/#cara-order" className="hover:text-rose">
              Cara Order
            </Link>
            <Link href="/#faq" className="hover:text-rose">
              FAQ
            </Link>
          </nav>
        </div>
      </div>
      <div className="shell relative z-[1] border-t border-[#7E9474]/20 py-5 text-xs text-ink/50">
        © {new Date().getFullYear()} Kala Invites. Undangan digital, dilukis pelan-pelan.
      </div>
    </footer>
  );
}

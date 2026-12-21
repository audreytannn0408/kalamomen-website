"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#koleksi", label: "Koleksi" },
  { href: "/#fitur", label: "Fitur" },
  { href: "/#harga", label: "Harga" },
  { href: "/#cara-order", label: "Cara Order" },
  { href: "/#faq", label: "FAQ" },
];

export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const home = path === "/";
  const designs = path.startsWith("/designs");

  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header className="glass-nav sticky top-0 z-50">
      <div className="shell flex flex-wrap items-center gap-x-3 gap-y-3 py-3">
        <Link href="/" className="order-1 flex min-w-0 items-center gap-2">
          <img
            src="/images/kala-invites-logo-circle.png"
            alt=""
            width={512}
            height={512}
            className="h-10 w-10 shrink-0 sm:h-11 sm:w-11"
          />
          <span className="truncate font-script text-[1.65rem] leading-none text-ink sm:text-[2rem]">
            Kala Invites
          </span>
        </Link>

        <div className="order-2 ml-auto flex items-center gap-2 xl:hidden">
          <Link href="/#format-order" className="btn-primary min-h-10 px-3.5 text-xs" aria-label="Pesan Sekarang">
            Pesan
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-rose/15 bg-white/80 text-ink"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" />
              ) : (
                <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        <nav className="order-4 basis-full xl:order-2 xl:basis-auto" aria-label="Halaman">
          <div className="grid grid-cols-2 rounded-full border border-blush bg-white/80 p-1 shadow-soft xl:flex">
            <PageTab href="/" active={home}>
              Beranda
            </PageTab>
            <PageTab href="/designs" active={designs} emphasize testId="nav-designs">
              Pilihan Design
            </PageTab>
          </div>
        </nav>

        <nav className="order-3 hidden items-center gap-5 text-sm font-medium text-ink/75 xl:flex" aria-label="Bagian">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="whitespace-nowrap transition hover:text-rose">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/#format-order" className="btn-primary order-3 ml-auto hidden xl:inline-flex">
          Pesan Sekarang
        </Link>
      </div>

      {open ? (
        <div id="mobile-menu" className="shell pb-4 xl:hidden">
          <nav className="grid gap-1 rounded-[24px] border border-white bg-white/85 p-3 shadow-soft" aria-label="Menu">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-2xl px-3 py-3 text-sm font-medium hover:bg-blush/40">
                {link.label}
              </Link>
            ))}
            <Link href="/#format-order" className="btn-primary mt-2">
              Pesan Sekarang
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function PageTab({
  href,
  active,
  emphasize = false,
  testId,
  children,
}: {
  href: string;
  active: boolean;
  emphasize?: boolean;
  testId?: string;
  children: React.ReactNode;
}) {
  const idle = emphasize ? "bg-blush/90 text-rose" : "text-ink/80 hover:bg-blush/40";
  return (
    <Link
      href={href}
      data-testid={testId}
      aria-current={active ? "page" : undefined}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-4 text-center text-sm font-semibold transition ${
        active ? "bg-rose text-paper shadow-soft" : idle
      }`}
    >
      {children}
    </Link>
  );
}

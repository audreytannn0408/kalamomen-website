import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-28 text-center">
      <p className="font-script text-5xl text-rose">halaman ini menghilang</p>
      <h1 className="mt-3 font-display text-4xl text-ink">Nggak ketemu, nih.</h1>
      <p className="mx-auto mt-3 max-w-md text-ink/75">
        Mungkin linknya sudah pindah. Balik ke beranda, atau lihat lima belas lookbook-nya.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">
          Beranda
        </Link>
        <Link href="/designs" className="btn-secondary">
          Pilihan Design
        </Link>
      </div>
    </div>
  );
}

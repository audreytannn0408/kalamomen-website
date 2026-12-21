import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { GardenBand } from "@/components/garden";

export const metadata: Metadata = {
  title: "Pilihan Design",
  description:
    "Lima belas lookbook undangan Kala Invites. Poster utuh untuk Whimsical Watercolor, Korean, Editorial & Photobooth, dan Classic Romance.",
};

export default function DesignsPage() {
  return (
    <GardenBand tone="sage" className="pb-6">
      <header className="shell relative z-[1] pb-2 pt-10 sm:pt-14">
        <p className="font-script text-5xl text-rose sm:text-6xl">Pilihan Design</p>
        <h1 className="mt-2 max-w-3xl font-display text-4xl italic leading-tight text-ink sm:text-6xl">
          Lima belas lookbook, siap dipilih.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
          Filter suasana, lihat poster utuhnya, lalu pilih tema yang paling terasa kayak harimu. Wedding, Sweet 17, atau perayaan yang lebih intim — ceritanya tetap kamu.
        </p>
      </header>
      <Gallery variant="lookbook" />
    </GardenBand>
  );
}

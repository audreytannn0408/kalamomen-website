"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { filters, filterTemplates, templateImageSrc, type FilterId, type Template } from "@/data/site";
import { useTheme } from "@/components/theme-context";
import { Lightbox } from "@/components/lightbox";
import { GardenBand } from "@/components/garden";

type GalleryProps = {
  variant: "strip" | "lookbook";
};

export function Gallery({ variant }: GalleryProps) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { chooseTheme, themeId } = useTheme();
  const visible = useMemo(() => filterTemplates(filter), [filter]);

  const choose = (id: string) => {
    setOpenIndex(null);
    chooseTheme(id);
  };

  return (
    <GardenBand
      id={variant === "strip" ? "koleksi" : undefined}
      tone={variant === "strip" ? "mist" : "ivory"}
      testId={variant === "lookbook" ? "gallery-lookbook" : "gallery-strip"}
      className="scroll-mt-36"
    >
      <div className="shell py-14 sm:py-20">
      {variant === "strip" ? (
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="font-script text-4xl text-rose">lookbook</p>
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">Lima belas cerita, satu meja gambar.</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
              Geser koleksinya di sini, atau buka halaman Pilihan Design buat melihat setiap poster utuh, dari ujung ke ujung.
            </p>
          </div>
          <Link href="/designs" className="btn-primary shrink-0">
            Buka Pilihan Design
          </Link>
        </div>
      ) : null}

      <FilterBar filter={filter} onChange={(next) => { setFilter(next); setOpenIndex(null); }} />

      {variant === "strip" ? (
        <Strip templates={visible} selectedId={themeId} onOpen={setOpenIndex} onChoose={choose} />
      ) : (
        <Lookbook templates={visible} selectedId={themeId} onOpen={setOpenIndex} onChoose={choose} />
      )}

      <Lightbox
        templates={visible}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndex={setOpenIndex}
        onChoose={choose}
      />
      </div>
    </GardenBand>
  );
}

function FilterBar({ filter, onChange }: { filter: FilterId; onChange: (id: FilterId) => void }) {
  return (
    <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter koleksi">
      {filters.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={filter === item.id}
          onClick={() => onChange(item.id)}
          className={`min-h-10 rounded-full px-4 text-xs font-semibold sm:text-sm ${
            filter === item.id ? "bg-[#7A4252] text-paper" : "bg-[rgba(253,249,244,0.88)] text-ink ring-1 ring-[#7E9474]/35 hover:bg-paper"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function Strip({
  templates,
  selectedId,
  onOpen,
  onChoose,
}: {
  templates: Template[];
  selectedId: string;
  onOpen: (index: number) => void;
  onChoose: (id: string) => void;
}) {
  if (!templates.length) return <Empty />;
  return (
    <div className="scroller -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
      {templates.map((template, index) => (
        <article
          key={template.id}
          className={`w-[78%] shrink-0 snap-start sm:w-[280px] ${selectedId === template.id ? "rounded-[28px] ring-2 ring-rose" : ""}`}
        >
          <Card template={template} onOpen={() => onOpen(index)} onChoose={() => onChoose(template.id)} selected={selectedId === template.id} />
        </article>
      ))}
    </div>
  );
}

function Lookbook({
  templates,
  selectedId,
  onOpen,
  onChoose,
}: {
  templates: Template[];
  selectedId: string;
  onOpen: (index: number) => void;
  onChoose: (id: string) => void;
}) {
  if (!templates.length) return <Empty />;
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
      {templates.map((template, index) => (
        <article key={template.id} className={selectedId === template.id ? "rounded-[32px] ring-2 ring-rose" : ""}>
          <Card
            template={template}
            large
            onOpen={() => onOpen(index)}
            onChoose={() => onChoose(template.id)}
            selected={selectedId === template.id}
          />
        </article>
      ))}
    </div>
  );
}

function Card({
  template,
  large = false,
  selected,
  onOpen,
  onChoose,
}: {
  template: Template;
  large?: boolean;
  selected: boolean;
  onOpen: () => void;
  onChoose: () => void;
}) {
  return (
    <div className="card flex h-full flex-col overflow-hidden">
      <button type="button" onClick={onOpen} className="block bg-paper2 p-3 text-left sm:p-4">
        <img
          src={templateImageSrc(template)}
          alt={`Lookbook ${template.title}, ${template.couple}`}
          width={template.width ?? 960}
          height={template.height ?? 1706}
          loading="lazy"
          className="h-auto w-full rounded-[18px]"
        />
      </button>
      <div className={`flex flex-1 flex-col gap-3 ${large ? "p-5 sm:p-6" : "p-4"}`}>
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-rose">{template.vibe}</p>
        <div>
          <h3 className={`font-display leading-tight text-ink ${large ? "text-4xl" : "text-2xl"}`}>{template.title}</h3>
          <p className="mt-1 text-sm text-ink/70">{template.couple}</p>
        </div>
        <p className="text-sm leading-relaxed text-ink/70">{template.blurb}</p>
        {selected ? <p className="text-xs font-semibold text-rose">Tema ini sudah masuk Format Order.</p> : null}
        <div className={`mt-auto grid gap-2 ${large ? "sm:grid-cols-2" : ""}`}>
          <button type="button" className="btn-secondary px-3 text-xs sm:text-sm" onClick={onOpen}>
            Preview Full Lookbook
          </button>
          <button type="button" className="btn-primary px-3 text-xs sm:text-sm" onClick={onChoose}>
            Pilih Tema Ini
          </button>
        </div>
      </div>
    </div>
  );
}

function Empty() {
  return <p className="rounded-3xl bg-white/70 px-5 py-8 text-sm text-ink/70">Belum ada tema di kategori ini.</p>;
}

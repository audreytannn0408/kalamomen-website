"use client";

import { useEffect, useRef } from "react";
import { templateImageSrc, type Template } from "@/data/site";

type LightboxProps = {
  templates: Template[];
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
  onChoose: (id: string) => void;
};

export function Lightbox({ templates, index, onClose, onIndex, onChoose }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const template = index !== null ? templates[index] : undefined;

  useEffect(() => {
    if (!template || index === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((index + 1) % templates.length);
      if (event.key === "ArrowLeft") onIndex((index - 1 + templates.length) % templates.length);
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>("button, a");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, onClose, onIndex, template, templates.length]);

  if (!template || index === null) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
      <div className="absolute inset-0 bg-[#3B312E]/50 backdrop-blur-md" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lookbook-title"
        className="relative z-10 flex max-h-[96vh] w-full max-w-5xl flex-col items-center gap-4"
      >
        <div className="flex w-full items-center justify-between gap-3 text-paper">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
            {index + 1} / {templates.length}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center rounded-full bg-white/90 px-4 text-sm font-semibold text-ink"
          >
            Tutup
          </button>
        </div>

        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
          <button
            type="button"
            aria-label="Lookbook sebelumnya"
            onClick={() => onIndex((index - 1 + templates.length) % templates.length)}
            className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-white/90 text-ink sm:grid"
          >
            <span aria-hidden="true">←</span>
          </button>
          <img
            src={templateImageSrc(template)}
            alt={`Lookbook utuh ${template.title}, ${template.couple}`}
            width={template.width ?? 960}
            height={template.height ?? 1706}
            className="max-h-[72vh] w-auto max-w-[92vw] rounded-[22px] object-contain shadow-card sm:max-w-[440px]"
          />
          <button
            type="button"
            aria-label="Lookbook berikutnya"
            onClick={() => onIndex((index + 1) % templates.length)}
            className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-white/90 text-ink sm:grid"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="w-full max-w-xl rounded-[24px] bg-paper/95 p-4 shadow-card sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-rose">{template.vibe}</p>
              <h2 id="lookbook-title" className="font-display text-3xl text-ink">
                {template.title}
              </h2>
              <p className="text-sm text-ink/70">{template.couple}</p>
            </div>
            <button type="button" className="btn-primary" onClick={() => onChoose(template.id)}>
              Pilih Tema Ini
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onIndex((index - 1 + templates.length) % templates.length)}
            >
              Sebelumnya
            </button>
            <button type="button" className="btn-secondary" onClick={() => onIndex((index + 1) % templates.length)}>
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

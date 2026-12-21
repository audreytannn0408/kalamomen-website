import { faqs } from "@/data/site";
import { GardenBand } from "@/components/garden";

export function Faq() {
  return (
    <GardenBand id="faq" tone="mist" className="scroll-mt-36">
      <div className="shell py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="font-script text-4xl text-rose">dengan santai</p>
        <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">Pertanyaan yang sering ditanya.</h2>
      </div>
      <div className="mt-8 grid gap-3">
        {faqs.map((item) => (
          <details key={item.q} className="group card px-5 py-4 sm:px-6">
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-1 font-semibold text-ink">
              <span>{item.q}</span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blush text-lg text-rose transition group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="max-w-3xl pb-2 pt-3 text-sm leading-relaxed text-ink/75">{item.a}</p>
          </details>
        ))}
      </div>
      </div>
    </GardenBand>
  );
}

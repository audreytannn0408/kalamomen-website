type MotifKind = "fountain" | "roses" | "leaves";
type Motion = "sway" | "drift" | "bloom";

const SRC: Record<MotifKind, string> = {
  fountain: "/images/motif-watercolor-fountain.webp",
  roses: "/images/motif-watercolor-roses.webp",
  leaves: "/images/motif-watercolor-leaves.webp",
};

/** Hand-painted watercolor vignette that multiplies onto the paper background. Decorative only. */
export function Motif({
  kind,
  motion = "sway",
  delay = 0,
  flip = false,
  className = "",
}: {
  kind: MotifKind;
  motion?: Motion;
  delay?: number;
  flip?: boolean;
  className?: string;
}) {
  return (
    <img
      src={SRC[kind]}
      alt=""
      aria-hidden="true"
      draggable={false}
      loading="lazy"
      decoding="async"
      className={"wc-motif wc-" + motion + " pointer-events-none select-none " + (flip ? "wc-flip " : "") + className}
      style={{ animationDelay: delay + "s" }}
    />
  );
}

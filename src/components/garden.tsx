import { Motif } from "@/components/watercolor-motifs";
import type { ReactNode } from "react";

export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 280 280" fill="none" aria-hidden="true">
      <path
        d="M46 246c28-38 48-62 78-86 26-21 48-34 86-58"
        stroke="#5A6E53"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M118 164c-6 22-2 40 14 54" stroke="#7E9474" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M156 132c18 10 28 28 24 48" stroke="#5A6E53" strokeWidth="1.15" strokeLinecap="round" />
      <path
        d="M122 162c-26 2-52 22-58 44 22-6 46-22 58-44Z"
        fill="#7E9474"
        opacity="0.88"
      />
      <path d="M120 166c-6 20 2 40 16 52-18-8-30-30-16-52Z" fill="#D7E3CD" />
      <path
        d="M154 134c6-24 28-40 50-38-8 22-26 38-50 38Z"
        fill="#5A6E53"
        opacity="0.78"
      />
      <path d="M168 128c18-8 36-4 48 8-20 2-36-2-48-8Z" fill="#EAF0E3" />
      <path
        d="M96 214c-20 8-30 26-28 42 16-10 28-24 28-42Z"
        fill="#7E9474"
        opacity="0.7"
      />
      <g transform="translate(196 78)">
        <ellipse rx="36" ry="16" fill="#F4D7DD" transform="rotate(18)" />
        <ellipse rx="34" ry="15" fill="#F8E4E8" transform="rotate(58)" />
        <ellipse rx="32" ry="14" fill="#E7C3CB" transform="rotate(98)" />
        <ellipse rx="33" ry="14" fill="#F4D7DD" transform="rotate(142)" />
        <ellipse rx="28" ry="12" fill="#F8ECD4" opacity="0.95" transform="rotate(176)" />
        <ellipse rx="22" ry="11" fill="#F7E7EA" transform="rotate(36)" />
        <ellipse rx="18" ry="9" fill="#E8C9CF" transform="rotate(96)" />
        <circle r="8" fill="#7A4252" opacity="0.55" />
        <circle r="3.2" fill="#F8ECD4" />
      </g>
      <g transform="translate(78 108)">
        <ellipse rx="16" ry="8" fill="#F8ECD4" transform="rotate(20)" />
        <ellipse rx="15" ry="7" fill="#F4D7DD" transform="rotate(70)" />
        <ellipse rx="14" ry="7" fill="#E7C3CB" transform="rotate(120)" />
        <ellipse rx="12" ry="6" fill="#F8ECD4" transform="rotate(160)" />
        <circle r="4" fill="#7A4252" opacity="0.4" />
      </g>
      <circle cx="214" cy="46" r="5" fill="#F4D7DD" />
      <circle cx="214" cy="46" r="2" fill="#7A4252" opacity="0.45" />
      <circle cx="232" cy="118" r="3.5" fill="#D7E3CD" />
      <path d="M188 96c10-16 14-18 22-16" stroke="#5A6E53" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function GardenBand({
  id,
  tone,
  className = "",
  testId,
  children,
}: {
  id?: string;
  tone: "sage" | "blush" | "mist" | "sun" | "ivory";
  className?: string;
  testId?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} data-testid={testId} className={`garden-band tone-${tone} ${className}`}>
      <Sprig className="sprig-tr" />
      {tone === "blush" || tone === "sun" ? (
        <Motif kind="roses" motion="bloom" delay={-3} className="margin-motif-left" />
      ) : (
        <Motif kind="leaves" motion="drift" delay={-4} className="margin-motif-left" />
      )}
      {tone === "sage" || tone === "mist" ? (
        <Motif kind="roses" motion="sway" delay={-1.5} flip className="margin-motif-right" />
      ) : (
        <Motif kind="leaves" motion="sway" delay={-6} flip className="margin-motif-right" />
      )}
      <Sprig className="sprig-bl" />
      <div className="relative z-[1]">{children}</div>
    </section>
  );
}

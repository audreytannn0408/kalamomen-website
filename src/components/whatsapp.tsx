import { WHATSAPP_URL, whatsappLink } from "@/data/site";

export function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16.04 3C8.86 3 3.02 8.84 3.02 16.02c0 2.3.6 4.54 1.75 6.52L3 29l6.63-1.74a13 13 0 0 0 6.4 1.64h.01c7.18 0 13.02-5.84 13.02-13.02C29.06 8.84 23.22 3 16.04 3Zm0 23.72h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-3.93 1.03 1.05-3.83-.26-.4a10.78 10.78 0 0 1-1.66-5.76c0-5.97 4.86-10.83 10.72-10.83a10.83 10.83 0 0 1 10.71 10.84c0 5.97-4.86 10.69-10.72 10.69Zm5.93-8.1c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.21.32-.84 1.06-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6a9.8 9.8 0 0 1-1.8-2.24c-.19-.32-.02-.5.14-.66.15-.14.32-.38.49-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.11-1.13 2.7s1.16 3.13 1.32 3.35c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.03.13.62-.09 1.92-.78 2.19-1.54.27-.76.27-1.41.19-1.54-.08-.13-.3-.21-.62-.37Z" />
    </svg>
  );
}

export { WHATSAPP_URL, whatsappLink };

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Halo Kala Invites, aku mau tanya soal undangan digitalnya ya!")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Kala Invites"
      data-testid="floating-whatsapp"
      className="wa-float group fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center gap-2 rounded-full text-paper transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B2D3E] sm:w-auto sm:pl-4 sm:pr-5"
      style={{
        background: "linear-gradient(145deg, #7A3A4C 0%, #6B2D3E 55%, #55232F 100%)",
        boxShadow: "0 14px 34px rgba(85, 35, 47, 0.30), 0 0 0 1px rgba(253, 249, 244, 0.55), inset 0 1px 0 rgba(255,255,255,0.14)",
      }}
    >
      <WhatsAppIcon className="h-7 w-7 shrink-0" />
      <span className="hidden text-sm font-semibold tracking-wide sm:inline">Chat WhatsApp</span>
    </a>
  );
}

import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Pinyon_Script, Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { HashScroller } from "@/components/hash-scroller";
import { Navbar } from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-context";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});

const description =
  "Kala Invites melukis undangan digital selembut cat air untuk wedding, Sweet 17, dan perayaan intim. Soft-launch all-in Rp 199k, selesai 1–2 hari kerja.";

export const metadata: Metadata = {
  title: {
    default: "Kala Invites — Ceritamu, dilukis jadi undangan.",
    template: "%s · Kala Invites",
  },
  description,
  applicationName: "Kala Invites",
  openGraph: {
    title: "Kala Invites — Ceritamu, dilukis jadi undangan.",
    description,
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kala Invites — Ceritamu, dilukis jadi undangan.",
    description,
  },
  icons: {
    icon: "/images/kala-invites-logo-square.png",
    apple: "/images/kala-invites-logo-square.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FDF9F4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${instrument.variable} ${pinyon.variable}`}>
      <head>
        <meta property="og:image" content="/images/kala-invites-logo-square.png" />
        <meta name="twitter:image" content="/images/kala-invites-logo-square.png" />
      </head>
      <body className="font-sans text-ink antialiased">
        <div className="garden-canvas pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="wash wash-blush" />
          <div className="wash wash-sage" />
          <div className="wash wash-sun" />
          <div className="wash wash-mist" />
          <div className="wash wash-rose" />
          <div className="paper-tooth" />
        </div>
        <ThemeProvider>
          <Suspense fallback={null}>
            <HashScroller />
          </Suspense>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

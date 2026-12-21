import type { Metadata } from "next";
import { StudioApp } from "@/components/studio/studio-app";
import { getAllClients } from "@/lib/clients";

export const metadata: Metadata = {
  title: "Kala Studio — Internal Workflow Tools",
  description: "Internal guest link generator, WA blast composer, and client JSON builder for Kala Invites.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudioPage() {
  const existingClients = getAllClients().map((c) => ({
    slug: c.slug,
    displayNames: c.couple.displayNames,
    lang: c.lang,
    eventType: c.eventType,
    themeId: c.themeId,
  }));

  return <StudioApp existingClients={existingClients} />;
}

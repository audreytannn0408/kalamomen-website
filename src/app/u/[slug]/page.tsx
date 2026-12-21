import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ClientInvite } from "@/components/invite/client-invite";
import { getAllClientSlugs, getClientBySlug } from "@/lib/clients";
import { resolveTheme } from "@/lib/theme-presets";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllClientSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) {
    return { title: "Undangan Tidak Ditemukan" };
  }

  const theme = resolveTheme(client.themeId, client.customColors);
  const title =
    client.lang === "en"
      ? `${client.couple.displayNames} — Digital Wedding Invitation`
      : `Undangan Pernikahan ${client.couple.displayNames}`;
  const description = `${client.event.dateDisplay} · ${client.event.ceremony.venueName}, ${client.event.city}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: theme.heroImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [theme.heroImage],
    },
  };
}

export default async function ClientInvitationPage({ params }: PageProps) {
  const { slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) notFound();

  const theme = resolveTheme(client.themeId, client.customColors);

  return (
    <Suspense fallback={<div className="min-h-screen" style={{ backgroundColor: theme.bg }} />}>
      <ClientInvite config={client} theme={theme} />
    </Suspense>
  );
}

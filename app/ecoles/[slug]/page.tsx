import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EcolePageView } from "@/components/content/ecole-page";
import { ECOLE_PAGES, ecoleMetadata, getEcolePage } from "@/lib/content/ecoles";

export function generateStaticParams() {
  return ECOLE_PAGES.map((ecole) => ({ slug: ecole.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ecole = getEcolePage(slug);
  if (!ecole) return {};

  return ecoleMetadata(slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ecole = getEcolePage(slug);
  if (!ecole) notFound();

  return <EcolePageView slug={slug} />;
}

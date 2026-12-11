import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BIKES, getBikeBySlug } from "@/data/bikes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BikeDetailClient from "@/components/bike/BikeDetailClient";

export function generateStaticParams() {
  return BIKES.map((bike) => ({ slug: bike.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bike = getBikeBySlug(slug);
  if (!bike) return { title: "Model Not Found" };
  return {
    title: `${bike.name} (${bike.code}) — Podium`,
    description: `${bike.tagline} — Explore specifications and color finishes on the SRM Motors Yamaha Podium.`,
  };
}

export default async function BikeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bike = getBikeBySlug(slug);
  if (!bike) notFound();

  return (
    <div className="min-h-screen bg-[var(--bg-obsidian)]">
      <Navbar />
      <main>
        <Suspense fallback={null}>
          <BikeDetailClient bike={bike} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

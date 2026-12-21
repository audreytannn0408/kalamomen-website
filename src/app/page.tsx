import { Suspense } from "react";
import { Faq } from "@/components/faq";
import { Features } from "@/components/features";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { OrderSection } from "@/components/order-section";
import { Pricing } from "@/components/pricing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Gallery variant="strip" />
      <Features />
      <Pricing />
      <Suspense fallback={<section id="format-order" className="shell py-24" />}>
        <OrderSection />
      </Suspense>
      <Faq />
    </>
  );
}

import { Footer } from "@/components/footer";
import { HeroWorkspace } from "@/components/hero-workspace";
import { Navbar } from "@/components/navbar";
import { PricingSection } from "@/components/pricing-section";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroWorkspace />
      <PricingSection />
      <Footer />
    </main>
  );
}

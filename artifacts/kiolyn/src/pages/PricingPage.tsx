import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Pricing } from "@/components/sections/Pricing";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function PricingPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-1 pt-20">
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

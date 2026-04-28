import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { KitchenClaritySection } from "@/components/sections/KitchenClaritySection";

export default function KioskHowItWorksPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-1">
        <KitchenClaritySection withTopPadding />
      </main>
      <Footer />
    </div>
  );
}

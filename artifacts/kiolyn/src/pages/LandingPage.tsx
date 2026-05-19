import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { DashboardHero } from "@/components/sections/DashboardHero";
import { IntegrationsSection } from "@/components/sections/IntegrationsSection";
import { SelfServiceKiosk } from "@/components/sections/SelfServiceKiosk";
import { Customer } from "@/components/sections/Customer";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function LandingPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <DashboardHero />
        <IntegrationsSection />
        <SelfServiceKiosk />
        {/* <Customer /> */}
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

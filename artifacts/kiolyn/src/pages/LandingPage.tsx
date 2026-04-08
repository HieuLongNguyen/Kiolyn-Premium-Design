import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { DashboardHero } from "@/components/sections/DashboardHero";
import { BusinessTypes } from "@/components/sections/BusinessTypes";
import { Platform } from "@/components/sections/Platform";
import { Customer } from "@/components/sections/Customer";
import { Pricing } from "@/components/sections/Pricing";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function LandingPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <DashboardHero />
        <BusinessTypes />
        <Platform />
        <Customer />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

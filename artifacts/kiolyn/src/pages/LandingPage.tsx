import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { KiolynAI } from "@/components/sections/KiolynAI";
import { Platform } from "@/components/sections/Platform";
import { Customer } from "@/components/sections/Customer";
import { Pricing } from "@/components/sections/Pricing";
import { Resource } from "@/components/sections/Resource";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function LandingPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <KiolynAI />
        <Platform />
        <Customer />
        <Pricing />
        <Resource />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

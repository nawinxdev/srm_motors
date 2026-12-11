import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import LineupSection from "@/components/sections/LineupSection";
import TelemetrySection from "@/components/sections/TelemetrySection";
import AboutSection from "@/components/sections/AboutSection";
import ServiceSection from "@/components/sections/ServiceSection";
import EmiCalculatorSection from "@/components/sections/EmiCalculatorSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-obsidian)]">
      <Navbar />
      <main>
        <HeroSection />
        <LineupSection />
        <TelemetrySection />
        <AboutSection />
        <ServiceSection />
        <EmiCalculatorSection />
      </main>
      <Footer />
    </div>
  );
}

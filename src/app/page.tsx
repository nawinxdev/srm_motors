import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import LineupSection from "@/components/sections/LineupSection";
import TelemetrySection from "@/components/sections/TelemetrySection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#05070B]">
      <Navbar />
      <main>
        <HeroSection />
        <LineupSection />
        <TelemetrySection />
      </main>
    </div>
  );
}

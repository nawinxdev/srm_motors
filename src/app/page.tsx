import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import LineupSection from "@/components/sections/LineupSection";
import TelemetrySection from "@/components/sections/TelemetrySection";
import AboutSection from "@/components/sections/AboutSection";
import ServiceSection from "@/components/sections/ServiceSection";
import EmiCalculatorSection from "@/components/sections/EmiCalculatorSection";
import FlowWaveBackground from "@/components/three/FlowWaveBackground";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      {/* Fixed Full-Page Black & White Flow Wave Particle Sea */}
      <FlowWaveBackground />

      <div className="relative z-10">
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
    </div>
  );
}

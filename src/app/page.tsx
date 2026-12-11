import { SHOWROOM } from "@/config/showroom";
import { BIKES } from "@/data/bikes";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#05070B] px-6 text-center">
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-white">
        {SHOWROOM.fullName}
      </h1>
      <p className="mt-3 text-slate-400">
        Phase 1 foundation ready — {BIKES.length} Yamaha models configured.
      </p>
    </main>
  );
}

export type BikeCategory =
  | "Supersport"
  | "Hyper Naked"
  | "Street"
  | "Maxi-Scooter";

export interface BikeColorVariant {
  name: string;
  hex: string;
  /** Public path under `/bikes/...` or null when awaiting user asset drop-in */
  image: string | null;
}

export interface BikeModel {
  slug: string;
  name: string;
  code: string;
  tagline: string;
  category: BikeCategory;
  featured?: boolean;
  heroFlagship?: boolean;
  exShowroomPrice: number; // INR
  specs: {
    engine: string;
    displacementCc: number;
    maxPower: string;
    maxTorque: string;
    transmission: string;
    kerbWeightKg: number;
    fuelCapacityL: number;
    abs: string;
  };
  telemetry: {
    power: number; // 0-100
    torque: number;
    agility: number;
    tech: number;
  };
  highlights: string[];
  colors: BikeColorVariant[];
}

export const BIKE_CATEGORIES: Array<"All" | BikeCategory> = [
  "All",
  "Supersport",
  "Hyper Naked",
  "Street",
  "Maxi-Scooter",
];

/**
 * Drop new bike `.webp` renders into `bikes/<model>/` and run `npm run sync:bikes`,
 * then point `image` below to `/bikes/<model>/<color>.webp`.
 */
export const BIKES: BikeModel[] = [
  {
    slug: "yamaha-r2",
    name: "Yamaha R2",
    code: "YZF-R2",
    tagline: "Aero-Sculpted Supersport Precision",
    category: "Supersport",
    featured: true,
    heroFlagship: true,
    exShowroomPrice: 245000,
    specs: {
      engine: "Liquid-cooled, 4-stroke, DOHC, 4-valve",
      displacementCc: 249,
      maxPower: "35.5 PS @ 12,000 rpm",
      maxTorque: "22.6 Nm @ 10,000 rpm",
      transmission: "6-Speed Constant Mesh + Assist & Slipper Clutch",
      kerbWeightKg: 162,
      fuelCapacityL: 14,
      abs: "Dual-Channel ABS + Traction Control",
    },
    telemetry: {
      power: 91,
      torque: 84,
      agility: 94,
      tech: 92,
    },
    highlights: [
      "Bi-functional Class-D LED aerodynamic fairing",
      "Inverted USD front forks tuned for track precision",
      "Full-color TFT telemetry cluster with Y-Connect",
      "Dual-channel ABS & switchable Traction Control",
    ],
    colors: [
      {
        name: "Racing Blue",
        hex: "#0033FF",
        image: "/bikes/R2/R2/racing-blue.webp",
      },
      {
        name: "Dark Bluish Gray",
        hex: "#334155",
        image: "/bikes/R2/R2/Dark-Bluish-Gray.webp",
      },
      {
        name: "Metallic Black",
        hex: "#181C24",
        image: "/bikes/R2/R2/metallic-black.webp",
      },
      {
        name: "Pearl White",
        hex: "#E2E8F0",
        image: "/bikes/R2/R2/white.webp",
      },
    ],
  },
  {
    slug: "yamaha-r2m",
    name: "Yamaha R2M",
    code: "YZF-R2M",
    tagline: "Factory-Spec Track Telemetry Edition",
    category: "Supersport",
    featured: true,
    heroFlagship: true,
    exShowroomPrice: 268000,
    specs: {
      engine: "Liquid-cooled, 4-stroke, DOHC, 4-valve",
      displacementCc: 249,
      maxPower: "36.2 PS @ 12,250 rpm",
      maxTorque: "23.0 Nm @ 10,000 rpm",
      transmission: "6-Speed + Quick Shifter (Up) + Slipper Clutch",
      kerbWeightKg: 160,
      fuelCapacityL: 14,
      abs: "Dual-Channel ABS + Track Mode TCS",
    },
    telemetry: {
      power: 96,
      torque: 88,
      agility: 97,
      tech: 98,
    },
    highlights: [
      "Factory Quick Shifter for clutchless full-throttle upshifts",
      "Carbon-inspired M-series racing livery & machined triple clamp",
      "Lap-timer & lean-angle TFT track display mode",
      "Lightweight forged-style alloy wheels with sticky radial rubber",
    ],
    colors: [
      {
        name: "Icon Performance Racing Blue",
        hex: "#0033FF",
        image: "/bikes/R2/R2M/racing-blue.webp",
      },
    ],
  },
  {
    slug: "yamaha-r15-v4",
    name: "Yamaha R15 V4",
    code: "YZF-R15",
    tagline: "Born on the Racetrack, Built for the Street",
    category: "Supersport",
    featured: true,
    exShowroomPrice: 184500,
    specs: {
      engine: "Liquid-cooled, 4-stroke, SOHC, 4-valve, VVA",
      displacementCc: 155,
      maxPower: "18.4 PS @ 10,000 rpm",
      maxTorque: "14.2 Nm @ 7,500 rpm",
      transmission: "6-Speed + Assist & Slipper Clutch",
      kerbWeightKg: 141,
      fuelCapacityL: 11,
      abs: "Dual-Channel ABS + TCS",
    },
    telemetry: {
      power: 78,
      torque: 74,
      agility: 95,
      tech: 88,
    },
    highlights: [
      "Variable Valve Actuation (VVA) for linear top-end pull",
      "Deltabox frame with aluminum swingarm",
      "Track & Street dual display modes",
      "Traction Control System standard",
    ],
    colors: [
      { name: "Racing Blue", hex: "#0033FF", image: null },
      { name: "Dark Knight", hex: "#1E293B", image: null },
      { name: "Metallic Red", hex: "#DC2626", image: null },
    ],
  },
  {
    slug: "yamaha-mt-15-v2",
    name: "Yamaha MT-15 V2",
    code: "MT-15",
    tagline: "Dark Side of Japan — Streetfighter Agility",
    category: "Hyper Naked",
    featured: true,
    exShowroomPrice: 169900,
    specs: {
      engine: "Liquid-cooled, 4-stroke, SOHC, 4-valve, VVA",
      displacementCc: 155,
      maxPower: "18.4 PS @ 10,000 rpm",
      maxTorque: "14.1 Nm @ 7,500 rpm",
      transmission: "6-Speed + Assist & Slipper Clutch",
      kerbWeightKg: 141,
      fuelCapacityL: 10,
      abs: "Dual-Channel ABS + TCS",
    },
    telemetry: {
      power: 76,
      torque: 82,
      agility: 96,
      tech: 84,
    },
    highlights: [
      "Bi-functional LED predator headlamp",
      "37mm Upside-Down front forks for sharp urban turn-in",
      "Ultra-light 141 kg kerb weight with upright street ergonomics",
      "Y-Connect Bluetooth smartphone telemetry",
    ],
    colors: [
      { name: "Cyan Storm", hex: "#00E5FF", image: null },
      { name: "Racing Blue", hex: "#0033FF", image: null },
      { name: "Metallic Black", hex: "#111827", image: null },
    ],
  },
  {
    slug: "yamaha-fzs-fi-v4",
    name: "Yamaha FZ-S FI V4",
    code: "FZ-S V4",
    tagline: "Muscular Urban Street Presence",
    category: "Street",
    exShowroomPrice: 130700,
    specs: {
      engine: "Air-cooled, 4-stroke, SOHC, 2-valve, Blue Core",
      displacementCc: 149,
      maxPower: "12.4 PS @ 7,250 rpm",
      maxTorque: "13.3 Nm @ 5,500 rpm",
      transmission: "5-Speed Constant Mesh",
      kerbWeightKg: 136,
      fuelCapacityL: 13,
      abs: "Single-Channel ABS + TCS",
    },
    telemetry: {
      power: 62,
      torque: 76,
      agility: 89,
      tech: 78,
    },
    highlights: [
      "Refined Blue Core 149cc engine built for city torque & mileage",
      "Class-leading Traction Control System in 150cc street segment",
      "LED flashers, sculpted tank shrouds & chrome duct plating",
      "Two-level single seat for all-day commuter comfort",
    ],
    colors: [
      { name: "Cyber Green", hex: "#10B981", image: null },
      { name: "Majesty Red", hex: "#B91C1C", image: null },
      { name: "Metallic Grey", hex: "#475569", image: null },
    ],
  },
  {
    slug: "yamaha-aerox-155",
    name: "Yamaha Aerox 155",
    code: "AEROX-155",
    tagline: "Maxi-Sports Scooter with R15 DNA",
    category: "Maxi-Scooter",
    featured: true,
    exShowroomPrice: 149200,
    specs: {
      engine: "Liquid-cooled, 4-stroke, SOHC, 4-valve, VVA",
      displacementCc: 155,
      maxPower: "15.0 PS @ 8,000 rpm",
      maxTorque: "13.9 Nm @ 6,500 rpm",
      transmission: "V-Belt Automatic",
      kerbWeightKg: 126,
      fuelCapacityL: 5.5,
      abs: "Single-Channel ABS + TCS",
    },
    telemetry: {
      power: 72,
      torque: 79,
      agility: 90,
      tech: 86,
    },
    highlights: [
      "155cc liquid-cooled VVA engine derived from the R15",
      "Smart Key system with answer-back & immobilizer (Version S)",
      "14-inch wide sports wheels with 140mm rear tire",
      "24.5L under-seat storage + front USB charging socket",
    ],
    colors: [
      { name: "Racing Blue", hex: "#0033FF", image: null },
      { name: "Metallic Black", hex: "#18181B", image: null },
      { name: "Silver", hex: "#94A3B8", image: null },
    ],
  },
];

export function getBikeBySlug(slug: string): BikeModel | undefined {
  return BIKES.find((b) => b.slug === slug);
}

export function getHeroBikes(): BikeModel[] {
  return BIKES.filter((b) => b.heroFlagship);
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

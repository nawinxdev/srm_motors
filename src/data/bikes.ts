import generatedBikes from "./bikes.generated.json";

export type BikeCategory =
  | "Supersport"
  | "Hyper Naked & Street"
  | "Scooters"
  | "Electric EV";

export type BikePowertrain = "ICE" | "Hybrid" | "EV";

export interface BikeColorVariant {
  name: string;
  hex: string;
  /** Public path under `/bikes/...` or null when awaiting user asset drop-in */
  image: string | null;
}

export interface BikeSpecRow {
  label: string;
  value: string;
}

export interface BikeSpecSection {
  title: string;
  rows: BikeSpecRow[];
}

export interface BikeModel {
  slug: string;
  name: string;
  code: string;
  tagline: string;
  overview: string;
  category: BikeCategory;
  sourceCategory: string;
  powertrain: BikePowertrain;
  badgeStat: string;
  featured?: boolean;
  heroFlagship?: boolean;
  exShowroomPrice: number; // INR (used internally for finance/EMI calculations)
  officialUrl?: string;
  spin360?: {
    folder: string;
    frames: string[];
  };
  specs: {
    engine: string;
    displacementCc: number;
    maxPower: string;
    maxTorque: string;
    transmission: string;
    kerbWeightKg: number;
    fuelCapacityL: number;
    abs: string;
    batteryCapacity?: string;
    range?: string;
    chargingTime?: string;
    topSpeed?: string;
  };
  specSections: BikeSpecSection[];
  telemetry: {
    power: number; // 0-100
    torque: number;
    agility: number;
    tech: number;
  };
  highlights: string[];
  colors: BikeColorVariant[];
}

export const BIKE_CATEGORIES: BikeCategory[] = [
  "Supersport",
  "Hyper Naked & Street",
  "Scooters",
  "Electric EV",
];

/**
 * Generated from `bikes_info/*.md` and `bikes_new/` via `npm run sync:bikes`.
 */
export const BIKES: BikeModel[] = generatedBikes as BikeModel[];

const BIKE_BY_SLUG = new Map<string, BikeModel>(
  BIKES.map((bike) => [bike.slug, bike])
);

const HERO_BIKES: BikeModel[] = BIKES.filter((b) => b.heroFlagship);

export function getBikeBySlug(slug: string): BikeModel | undefined {
  return BIKE_BY_SLUG.get(slug);
}

export function getHeroBikes(): BikeModel[] {
  return HERO_BIKES;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

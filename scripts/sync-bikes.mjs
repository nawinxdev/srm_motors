import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BIKES_NEW_DIR = path.join(ROOT, "bikes_new");
const BIKES_360_DIR = path.join(ROOT, "bikes_360");
const BIKES_INFO_DIR = path.join(ROOT, "bikes_info");
const PUBLIC_BIKES_DIR = path.join(ROOT, "public", "bikes");
const PUBLIC_BIKES_360_DIR = path.join(ROOT, "public", "bikes_360");
const OUTPUT_JSON = path.join(ROOT, "src", "data", "bikes.generated.json");

/**
 * Curated showroom metadata keyed by markdown filename (without .md).
 * Keeps display order, refined showroom categories, short podium codes,
 * taglines, and telemetry scores consistent across automated re-syncs.
 */
const MODEL_META = {
  R2: {
    order: 1,
    slug: "yamaha-r2",
    code: "YZF-R2",
    category: "Supersport",
    tagline: "204cc Liquid-Cooled Aero-Sculpted Supersport",
    featured: true,
    heroFlagship: true,
    powertrain: "ICE",
    telemetry: { power: 92, torque: 86, agility: 95, tech: 94 },
  },
  R2M: {
    order: 2,
    slug: "yamaha-r2m",
    code: "YZF-R2M",
    category: "Supersport",
    tagline: "Factory-Spec Track Telemetry Edition",
    featured: true,
    heroFlagship: true,
    powertrain: "ICE",
    telemetry: { power: 94, torque: 88, agility: 97, tech: 98 },
  },
  R15M: {
    order: 3,
    slug: "yamaha-r15m",
    code: "YZF-R15M",
    category: "Supersport",
    tagline: "M-Series Racing DNA with Quick Shifter & Color TFT",
    featured: true,
    powertrain: "ICE",
    telemetry: { power: 82, torque: 76, agility: 96, tech: 95 },
  },
  "R15-V4": {
    order: 4,
    slug: "yamaha-r15-v4",
    code: "YZF-R15",
    category: "Supersport",
    tagline: "Born on the Racetrack, Built for the Street",
    featured: true,
    powertrain: "ICE",
    telemetry: { power: 80, torque: 75, agility: 95, tech: 90 },
  },
  R15S: {
    order: 5,
    slug: "yamaha-r15s",
    code: "YZF-R15S",
    category: "Supersport",
    tagline: "Supersport VVA Performance with Unibody Comfort",
    powertrain: "ICE",
    telemetry: { power: 79, torque: 75, agility: 93, tech: 82 },
  },
  "MT-15-Ver-2.0": {
    order: 6,
    slug: "yamaha-mt-15-v2",
    code: "MT-15",
    category: "Hyper Naked & Street",
    tagline: "Dark Side of Japan — Streetfighter Agility",
    featured: true,
    powertrain: "ICE",
    telemetry: { power: 80, torque: 82, agility: 96, tech: 88 },
  },
  "XSR-155": {
    order: 7,
    slug: "yamaha-xsr-155",
    code: "XSR-155",
    category: "Hyper Naked & Street",
    tagline: "Neo-Retro Sport Heritage with 155cc VVA Punch",
    featured: true,
    powertrain: "ICE",
    telemetry: { power: 79, torque: 80, agility: 94, tech: 86 },
  },
  "FZ-S-FI-Hybrid": {
    order: 8,
    slug: "yamaha-fzs-fi-hybrid",
    code: "FZ-S HYBRID",
    category: "Hyper Naked & Street",
    tagline: "Smart Motor Generator Hybrid Street Performance",
    featured: true,
    powertrain: "Hybrid",
    telemetry: { power: 68, torque: 80, agility: 90, tech: 90 },
  },
  "FZ-S-FI": {
    order: 9,
    slug: "yamaha-fzs-fi",
    code: "FZ-S FI",
    category: "Hyper Naked & Street",
    tagline: "Muscular Urban Street Presence with Traction Control",
    powertrain: "ICE",
    telemetry: { power: 64, torque: 76, agility: 89, tech: 80 },
  },
  "FZ-Rave": {
    order: 10,
    slug: "yamaha-fz-rave",
    code: "FZ-RAVE",
    category: "Hyper Naked & Street",
    tagline: "Bold Street Styling Tuned for Everyday Torque",
    powertrain: "ICE",
    telemetry: { power: 64, torque: 76, agility: 89, tech: 78 },
  },
  "FZ-Blue-Flex": {
    order: 11,
    slug: "yamaha-fz-blue-flex",
    code: "FZ-FLEX",
    category: "Hyper Naked & Street",
    tagline: "Flex-Fuel Ready Blue Core Street Commuter",
    powertrain: "ICE",
    telemetry: { power: 64, torque: 75, agility: 88, tech: 82 },
  },
  "FZ-FI": {
    order: 12,
    slug: "yamaha-fz-fi",
    code: "FZ-FI",
    category: "Hyper Naked & Street",
    tagline: "Pure Lightweight 149cc Streetfighter Essentials",
    powertrain: "ICE",
    telemetry: { power: 62, torque: 74, agility: 90, tech: 74 },
  },
  "FZ-X-Hybrid": {
    order: 13,
    slug: "yamaha-fz-x-hybrid",
    code: "FZ-X HYBRID",
    category: "Hyper Naked & Street",
    tagline: "Neo-Retro Crossover with Hybrid Power Assist",
    powertrain: "Hybrid",
    telemetry: { power: 67, torque: 79, agility: 87, tech: 89 },
  },
  "FZ-X": {
    order: 14,
    slug: "yamaha-fz-x",
    code: "FZ-X",
    category: "Hyper Naked & Street",
    tagline: "Ride Free — Tough Neo-Retro Urban Crossover",
    powertrain: "ICE",
    telemetry: { power: 63, torque: 75, agility: 86, tech: 80 },
  },
  "Aerox-155-Version-S": {
    order: 15,
    slug: "yamaha-aerox-155-version-s",
    code: "AEROX S",
    category: "Scooters",
    tagline: "Maxi-Sports Scooter with Smart Key & R15 DNA",
    featured: true,
    powertrain: "ICE",
    telemetry: { power: 74, torque: 80, agility: 91, tech: 90 },
  },
  "Aerox-155": {
    order: 16,
    slug: "yamaha-aerox-155",
    code: "AEROX-155",
    category: "Scooters",
    tagline: "155cc Liquid-Cooled VVA Maxi-Sports Scooter",
    powertrain: "ICE",
    telemetry: { power: 74, torque: 80, agility: 91, tech: 85 },
  },
  "RayZR-Street-Rally-125-Fi": {
    order: 17,
    slug: "yamaha-rayzr-street-rally-125",
    code: "RAYZR RALLY",
    category: "Scooters",
    tagline: "Armored Street-Rally Hybrid 125cc Agility",
    powertrain: "Hybrid",
    telemetry: { power: 58, torque: 72, agility: 93, tech: 82 },
  },
  "RayZR-125-Fi": {
    order: 18,
    slug: "yamaha-rayzr-125-fi",
    code: "RAYZR 125",
    category: "Scooters",
    tagline: "Featherweight 99 kg Hybrid City Performer",
    powertrain: "Hybrid",
    telemetry: { power: 58, torque: 72, agility: 94, tech: 80 },
  },
  "New-Fascino-125-Fi": {
    order: 19,
    slug: "yamaha-fascino-125-fi",
    code: "FASCINO 125",
    category: "Scooters",
    tagline: "European-Inspired Styling with Hybrid Assist & TFT",
    powertrain: "Hybrid",
    telemetry: { power: 57, torque: 71, agility: 92, tech: 83 },
  },
  "Aerox-E": {
    order: 20,
    slug: "yamaha-aerox-e",
    code: "AEROX-E",
    category: "Electric EV",
    tagline: "9.4 kW Dual-Battery Electric Maxi-Sport Performance",
    featured: true,
    powertrain: "EV",
    telemetry: { power: 86, torque: 96, agility: 90, tech: 95 },
  },
  "EC-06": {
    order: 21,
    slug: "yamaha-ec-06",
    code: "EC-06",
    category: "Electric EV",
    tagline: "4 kWh Long-Range 169 km Urban Electric Mobility",
    featured: true,
    powertrain: "EV",
    telemetry: { power: 76, torque: 90, agility: 91, tech: 92 },
  },
};

const COLOR_NAME_OVERRIDES = {
  "color 06": "Dark Matte Blue",
  "color 04": "Metallic Black",
  silvercyan: "Silver Cyan",
  icestorm: "Ice Storm",
  motogp: "MotoGP Edition",
  mattblack: "Matte Black",
  "mettalic black": "Metallic Black",
  cybergreen: "Cyber Green",
  "ec06 3qtr": "Electric Metallic Silver",
  "aeroxe 3qtr": "Racing Blue Electric",
  "yamaha r15v4 motogp edition": "MotoGP Edition",
  "matte black spl": "Matte Black Special",
  "orange grey spl": "Orange Grey Special",
};

function cleanColorName(raw) {
  let name = raw.trim().replace(/^in\s+/i, "").replace(/\s+/g, " ");
  const lower = name.toLowerCase();
  if (COLOR_NAME_OVERRIDES[lower]) {
    return COLOR_NAME_OVERRIDES[lower];
  }
  return name;
}

function guessHexForColor(name) {
  const n = name.toLowerCase();
  if (n.includes("motogp") || n.includes("monster")) return "#1D4ED8";
  if (n.includes("racing blue") || n.includes("blue flex")) return "#0033FF";
  if (n.includes("cyan") || n.includes("icestorm") || n.includes("ice storm"))
    return "#06B6D4";
  if (n.includes("cool blue") || n.includes("light blue")) return "#38BDF8";
  if (n.includes("dark matte blue") || n.includes("matte blue"))
    return "#1E3A8A";
  if (n.includes("blue")) return "#2563EB";
  if (n.includes("vermillion") || n.includes("red") || n.includes("crimson"))
    return "#DC2626";
  if (n.includes("orange") || n.includes("copper")) return "#EA580C";
  if (n.includes("yellow") || n.includes("gold")) return "#EAB308";
  if (n.includes("cyber green") || n.includes("light green")) return "#10B981";
  if (n.includes("green")) return "#15803D";
  if (n.includes("violet") || n.includes("purple")) return "#7C3AED";
  if (n.includes("titanium") || n.includes("titan")) return "#64748B";
  if (n.includes("dark bluish gray") || n.includes("dark gray"))
    return "#334155";
  if (n.includes("silver") || n.includes("icon") || n.includes("carbon"))
    return "#94A3B8";
  if (n.includes("grey") || n.includes("gray")) return "#475569";
  if (n.includes("white") || n.includes("pearl")) return "#E2E8F0";
  if (n.includes("matte black") || n.includes("dark knight")) return "#18181B";
  if (n.includes("black")) return "#111827";
  return "#475569";
}

function parsePriceInr(raw) {
  if (!raw) return 0;
  // Take first price if slash-separated (e.g. "Rs. 2,56,000 / Rs. 2,58,000")
  const firstSegment = raw.split("/")[0];
  const digits = firstSegment.replace(/[^\d]/g, "");
  return digits ? Number.parseInt(digits, 10) : 0;
}

function parseFirstNumber(str) {
  if (!str) return 0;
  const match = str.replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
  return match ? Number.parseFloat(match[1]) : 0;
}

/**
 * Fix known scraped line-wrap merges in R2 / R2M tables where the previous
 * value's trailing words got prepended to the next row's key.
 */
const SPEC_REPAIR_PREFIXES = [
  { prefix: "DOHC, 4-Valve ", appendToPrev: " DOHC, 4-Valve" },
  { prefix: "Tube Diamond Frame) ", appendToPrev: " Tube Diamond Frame)" },
  { prefix: "Fork) ", appendToPrev: " Fork)" },
  { prefix: "Monocross Suspension ", appendToPrev: " Monocross Suspension" },
  { prefix: "Tubeless ", appendToPrev: " Tubeless" },
  { prefix: "Vehicle Weight) ", appendToPrev: " Vehicle Weight)" },
];

function repairSpecRows(rows) {
  const repaired = [];
  for (const row of rows) {
    let label = row.label.trim();
    let value = row.value.trim();
    for (const rule of SPEC_REPAIR_PREFIXES) {
      if (label.startsWith(rule.prefix) && repaired.length > 0) {
        repaired[repaired.length - 1].value = (
          repaired[repaired.length - 1].value + rule.appendToPrev
        ).replace(/\s+/g, " ");
        label = label.slice(rule.prefix.length).trim();
        break;
      }
    }
    // Clean up footnote clutter in fuel tank capacity
    value = value.replace(/\s*\*\(Kerb Weight.*$/i, "").trim();
    if (label && value) {
      repaired.push({ label, value });
    }
  }
  return repaired;
}

function normalizeSpecSectionKey(heading, isEv) {
  const h = heading.trim().toLowerCase();
  if (h === "powerhouse") return "Powerhouse";
  if (h === "engine") return isEv ? "Powerhouse" : "Engine";
  if (h === "chassis") return "Chassis & Brakes";
  if (h === "dimensions") return "Dimensions";
  return "Features & Electronics";
}

const SKIP_HIGHLIGHT_EXACT = new Set([
  "core specs and features",
  "design",
  "be among the first. ride smarter.",
  "charging",
  "torque & power",
  "led headlight",
  "riding modes",
  "boot space",
  "spacious footspace",
]);

function cleanHighlights(rawBullets) {
  const filtered = rawBullets
    .map((b) => b.trim())
    .filter((b) => b.length > 3)
    .filter((b) => !SKIP_HIGHLIGHT_EXACT.has(b.toLowerCase()));

  // Merge short title bullets (< 48 chars, no trailing period) with their following sentence
  const merged = [];
  for (let i = 0; i < filtered.length; i++) {
    const curr = filtered[i];
    const next = filtered[i + 1];
    const looksLikeTitle =
      curr.length <= 46 && !/[.!?]$/.test(curr) && next && next.length > 35;
    if (looksLikeTitle) {
      merged.push(`${curr} — ${next}`);
      i++;
    } else {
      merged.push(curr);
    }
  }

  // Deduplicate and cap at 8 crisp highlights
  return Array.from(new Set(merged)).slice(0, 8);
}

function parseBikeMarkdown(filePath) {
  const fileKey = path.basename(filePath, ".md");
  const meta = MODEL_META[fileKey];
  if (!meta) {
    throw new Error(`Missing MODEL_META entry for ${fileKey}`);
  }

  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split(/\r?\n/);

  let name = `Yamaha ${fileKey}`;
  let sourceCategory = "";
  let priceRaw = "";
  let officialUrl = "";
  let overview = "";
  const colors = [];
  const rawHighlights = [];
  const specSectionsMap = new Map();

  let section = "";
  let specSubSection = "";

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (line.startsWith("# ") && !line.startsWith("## ")) {
      name = line.slice(2).trim();
      continue;
    }

    if (line.startsWith("- **Category:**")) {
      sourceCategory = line.replace("- **Category:**", "").trim();
      continue;
    }
    if (line.startsWith("- **Ex-Showroom Price (Delhi):**")) {
      priceRaw = line.replace("- **Ex-Showroom Price (Delhi):**", "").trim();
      continue;
    }
    if (line.startsWith("- **Official Product Page:**")) {
      officialUrl = line.replace("- **Official Product Page:**", "").trim();
      continue;
    }

    if (line.startsWith("## ")) {
      section = line.slice(3).trim().toLowerCase();
      specSubSection = "";
      continue;
    }

    if (line.startsWith("### ")) {
      specSubSection = line.slice(4).trim();
      continue;
    }

    if (section === "overview" && line && !line.startsWith("|")) {
      overview = overview ? `${overview} ${line}` : line;
      continue;
    }

    if (section === "available colors & images" && line.startsWith("|")) {
      const cells = line
        .split("|")
        .slice(1, -1)
        .map((c) => c.trim());
      if (
        cells.length >= 4 &&
        /^\d+$/.test(cells[0]) &&
        cells[3].includes("bikes_new/")
      ) {
        const cleanName = cleanColorName(cells[1]);
        const relPath = cells[3].replace(/`/g, "").replace(/^bikes_new\//, "");
        const publicPath = `/bikes/${relPath}`;
        const localFile = path.join(BIKES_NEW_DIR, relPath);
        if (fs.existsSync(localFile)) {
          colors.push({
            name: cleanName,
            hex: guessHexForColor(cleanName),
            image: publicPath,
          });
        }
      }
      continue;
    }

    if (section === "key highlights & features" && line.startsWith("- ")) {
      rawHighlights.push(line.slice(2).trim());
      continue;
    }

    if (
      section === "technical specifications" &&
      specSubSection &&
      line.startsWith("|")
    ) {
      const cells = line
        .split("|")
        .slice(1, -1)
        .map((c) => c.trim());
      if (
        cells.length >= 2 &&
        cells[0].toLowerCase() !== "specification" &&
        !/^-+$/.test(cells[0])
      ) {
        const bucket = normalizeSpecSectionKey(
          specSubSection,
          meta.powertrain === "EV"
        );
        if (!specSectionsMap.has(bucket)) {
          specSectionsMap.set(bucket, []);
        }
        specSectionsMap.get(bucket).push({
          label: cells[0],
          value: cells[1],
        });
      }
    }
  }

  // Repair & assemble categorized technical spec sections
  const specSections = [];
  for (const [title, rows] of specSectionsMap.entries()) {
    const cleaned = repairSpecRows(rows);
    if (cleaned.length > 0) {
      specSections.push({ title, rows: cleaned });
    }
  }

  // Flatten lookup map for summary specs
  const flatSpecs = new Map();
  for (const sec of specSections) {
    for (const row of sec.rows) {
      flatSpecs.set(row.label.toLowerCase(), row.value);
    }
  }

  const findSpec = (...patterns) => {
    for (const pat of patterns) {
      for (const [k, v] of flatSpecs.entries()) {
        if (k.includes(pat)) return v;
      }
    }
    return "";
  };

  const isEv = meta.powertrain === "EV";
  const displacementStr = findSpec("displacement");
  const displacementCc = isEv ? 0 : Math.round(parseFirstNumber(displacementStr));
  const kerbWeightKg = Math.round(parseFirstNumber(findSpec("kerb weight")));
  const fuelCapacityL = isEv
    ? 0
    : parseFirstNumber(findSpec("fuel tank capacity"));

  const batteryCapacity = isEv ? findSpec("battery capacity") : undefined;
  const range = isEv ? findSpec("range") : undefined;
  const chargingTime = isEv ? findSpec("charging time") : undefined;
  const topSpeed = isEv ? findSpec("top speed") : undefined;

  const engineLabel = isEv
    ? findSpec("motor type") || "Electric Synchronous Motor"
    : findSpec("engine type") || "4-stroke Blue Core";

  const maxPower = isEv
    ? findSpec("peak power") || "Electric Drive"
    : findSpec("maximum horse power", "maximum horsepower") || "—";

  const maxTorque = findSpec("maximum torque", "max torque") || "—";
  const transmission = isEv
    ? "Direct Drive Electric"
    : findSpec("transmission") || "Automatic";

  const absRaw = findSpec("abs", "ubs", "braking");
  const abs = absRaw
    ? absRaw.toLowerCase() === "equipped"
      ? "UBS Equipped"
      : absRaw
    : "Standard";

  let badgeStat = `${displacementCc} cc`;
  if (isEv) {
    const shortRange = range ? `${Math.round(parseFirstNumber(range))} km` : "";
    badgeStat = [batteryCapacity, shortRange].filter(Boolean).join(" · ");
  } else if (meta.powertrain === "Hybrid") {
    badgeStat = `${displacementCc} cc · Hybrid`;
  }

  // Deduplicate color names safely
  const seenColorNames = new Set();
  const uniqueColors = colors.map((c, idx) => {
    let finalName = c.name;
    if (seenColorNames.has(finalName.toLowerCase())) {
      finalName = `${finalName} ${idx + 1}`;
    }
    seenColorNames.add(finalName.toLowerCase());
    return { ...c, name: finalName };
  });

  const highlights = cleanHighlights(rawHighlights);
  const fallbackHighlights =
    highlights.length > 0
      ? highlights
      : [
          `${badgeStat} ${meta.powertrain === "EV" ? "Electric Powertrain" : "Yamaha Engine"}`,
          `${maxPower} peak output · ${maxTorque} torque`,
          `Lightweight ${kerbWeightKg} kg kerb weight`,
        ];

  const spinDir = path.join(BIKES_360_DIR, fileKey);
  let spin360;
  if (fs.existsSync(spinDir)) {
    const frameFiles = fs
      .readdirSync(spinDir)
      .filter((f) => /\.(webp|png|jpg|jpeg)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (frameFiles.length > 0) {
      spin360 = {
        folder: `/bikes_360/${fileKey}`,
        frames: frameFiles.map((f) => `/bikes_360/${fileKey}/${f}`),
      };
    }
  }

  return {
    order: meta.order,
    slug: meta.slug,
    name,
    code: meta.code,
    tagline: meta.tagline,
    overview: overview || meta.tagline,
    category: meta.category,
    sourceCategory,
    powertrain: meta.powertrain,
    badgeStat,
    featured: Boolean(meta.featured),
    heroFlagship: Boolean(meta.heroFlagship),
    exShowroomPrice: parsePriceInr(priceRaw),
    officialUrl,
    ...(spin360 ? { spin360 } : {}),
    specs: {
      engine: engineLabel,
      displacementCc,
      maxPower,
      maxTorque,
      transmission,
      kerbWeightKg,
      fuelCapacityL,
      abs,
      ...(isEv
        ? {
            batteryCapacity,
            range,
            chargingTime,
            topSpeed,
          }
        : {}),
    },
    specSections,
    telemetry: meta.telemetry,
    highlights: fallbackHighlights,
    colors: uniqueColors,
  };
}

function main() {
  if (!fs.existsSync(BIKES_NEW_DIR) || !fs.existsSync(BIKES_INFO_DIR)) {
    throw new Error("Expected bikes_new/ and bikes_info/ directories in project root.");
  }

  // 1. Clean sync bikes_new/ -> public/bikes/ and bikes_360/ -> public/bikes_360/
  fs.rmSync(PUBLIC_BIKES_DIR, { recursive: true, force: true });
  fs.cpSync(BIKES_NEW_DIR, PUBLIC_BIKES_DIR, { recursive: true, force: true });

  if (fs.existsSync(BIKES_360_DIR)) {
    fs.rmSync(PUBLIC_BIKES_360_DIR, { recursive: true, force: true });
    fs.cpSync(BIKES_360_DIR, PUBLIC_BIKES_360_DIR, { recursive: true, force: true });
  }

  // 2. Parse all markdown files in bikes_info/
  const mdFiles = fs
    .readdirSync(BIKES_INFO_DIR)
    .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "index.md");

  const bikes = mdFiles
    .map((f) => parseBikeMarkdown(path.join(BIKES_INFO_DIR, f)))
    .sort((a, b) => a.order - b.order)
    .map(({ order, ...bike }) => bike);

  fs.writeFileSync(OUTPUT_JSON, JSON.stringify(bikes, null, 2) + "\n", "utf8");

  const totalImages = bikes.reduce((sum, b) => sum + b.colors.length, 0);
  const models360 = bikes.filter((b) => b.spin360?.frames?.length).length;
  const frames360 = bikes.reduce((sum, b) => sum + (b.spin360?.frames?.length ?? 0), 0);
  console.log(
    `Synced ${bikes.length} Yamaha models (${totalImages} color images, ${models360} models with ${frames360} 360° frames) -> public/bikes/, public/bikes_360/, and src/data/bikes.generated.json`
  );
}

main();

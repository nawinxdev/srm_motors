const SHOWROOM_START_YEAR = 2018;
const YEARS_OF_EXPERIENCE = Math.max(
  1,
  new Date().getFullYear() - SHOWROOM_START_YEAR
);

export const SHOWROOM = {
  brand: "SRM Motors (Sendurai)",
  fullName: "SRM Motors (Sendurai) — Authorized Yamaha Showroom",
  tagline: "Revs Your Heart · Engineered for Tomorrow",
  startedYear: SHOWROOM_START_YEAR,
  description:
    "New Yamaha bike and scooter sales, test drives, mechanical and two-wheeler repairs, flexible loan options, and UPI/card/cash payments — with wheelchair-accessible entrance and parking available.",
  contact: {
    phoneDisplay: "078259 14040 / 078259 24040",
    phoneHref: "tel:+917825914040",
    secondaryPhoneHref: "tel:+917825924040",
    salesEmail: "sales@srmmotors.example",
    serviceEmail: "service@srmmotors.example",
  },
  location: {
    line1: "No 2/89 C, Near Fire Station, Anna Nagar, Jayan Kondam Main Road",
    cityState: "Sendurai, Ariyalur, Tamil Nadu 621714",
    landmark: "Near Fire Station, Anna Nagar",
    mapUrl:
      "https://www.google.com/maps?q=11.25624697063425,79.18017542539017",
    embedMapUrl:
      "https://maps.google.com/maps?q=11.25624697063425,79.18017542539017&z=16&output=embed",
  },
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 8:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  facilities: [
    "New Yamaha bike & scooter sales",
    "Test drives",
    "Mechanical & two-wheeler repairs",
    "Loan options",
    "UPI, card & cash payments",
    "Wheelchair-accessible entrance & parking",
  ],
  stats: [
    { label: "Happy Riders", value: "14,500+" },
    { label: "Certified YTA Technicians", value: "28" },
    { label: "Express Service Turnaround", value: "45 min" },
    {
      label: `Years of Experience (Since ${SHOWROOM_START_YEAR})`,
      value: `${YEARS_OF_EXPERIENCE}+`,
    },
  ],
  socials: {
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    facebook: "https://facebook.com",
  },
} as const;

export const SHOWROOM = {
  brand: "SRM Motors",
  fullName: "SRM Motors — Authorized Yamaha Blue Square",
  tagline: "Revs Your Heart · Engineered for Tomorrow",
  description:
    "Authorized Yamaha Blue Square dealership offering the complete Supersport, Hyper Naked, Street, and Maxi-Scooter lineup, certified YTA servicing, genuine Yamalube & parts, and tailored finance.",
  contact: {
    phoneDisplay: "+91 98400 00000",
    phoneHref: "tel:+919840000000",
    salesEmail: "sales@srmmotors.example",
    serviceEmail: "service@srmmotors.example",
  },
  location: {
    line1: "No. 42, Grand Trunk Road, Blue Square Pavilion",
    cityState: "Chennai, Tamil Nadu 600001",
    landmark: "Opposite Tech Park Metro Station",
    mapUrl: "https://maps.google.com/?q=Yamaha+Blue+Square+Showroom",
  },
  hours: [
    { days: "Monday – Saturday", time: "9:30 AM – 8:00 PM" },
    { days: "Sunday", time: "10:00 AM – 5:00 PM" },
    { days: "Service Bay (Mon – Sat)", time: "8:30 AM – 6:30 PM" },
  ],
  stats: [
    { label: "Happy Riders", value: "14,500+" },
    { label: "Certified YTA Technicians", value: "28" },
    { label: "Express Service Turnaround", value: "45 min" },
    { label: "Years of Yamaha Excellence", value: "18+" },
  ],
  socials: {
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    facebook: "https://facebook.com",
  },
} as const;

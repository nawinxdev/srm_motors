# SRM Motors (Sendurai) — Authorized Yamaha Showroom

A modern web experience for **SRM Motors (Sendurai)**, an authorized Yamaha two-wheeler showroom in Sendurai, Ariyalur, Tamil Nadu. Built with Next.js 15, React 19, Tailwind CSS v4, Three.js, and GSAP.

## Features

- **Interactive Model Lineup** — Browse Yamaha motorcycles and scooters with variant/color selectors, specifications, and dedicated detail pages (`/bikes/[slug]`).
- **360° Bike Viewer & 3D Showroom Stage** — Interactive 360-degree spin views (`BikeSpin360`) and Three.js / React Three Fiber stage visuals.
- **EMI Calculator** — Estimate monthly installments with adjustable down payment, tenure, and interest rate.
- **Test Ride & Service Booking** — Interactive booking and contact modals with Zod validation and configurable mail delivery (Resend, SMTP, or safe local preview mode).
- **Showroom & Service Showcase** — Highlights authorized YTA service bays, express turnaround, facilities, working hours, and embedded location map.
- **Motion & Theme Support** — Smooth scrolling with Lenis, GSAP staggered navigation menu, Framer Motion transitions, and Dark / Light Yamaha Blue theme toggle.

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Turbopack) & [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **3D & Animation:** [Three.js](https://threejs.org/), `@react-three/fiber`, `@react-three/drei`, [GSAP](https://gsap.com/), [Framer Motion](https://www.framer.com/motion/), [Lenis](https://lenis.darkroom.engineering/)
- **Icons & Validation:** `lucide-react`, `@hugeicons/react`, [Zod](https://zod.dev/)

## Project Structure

```text
├── public/                 # Static assets
├── scripts/
│   └── sync-bikes.mjs      # Generates bike catalog data from local assets
├── src/
│   ├── app/                # Next.js App Router pages (/, /bikes/[slug])
│   ├── components/
│   │   ├── bike/           # Bike cards, detail view, 360° spin & stage images
│   │   ├── layout/         # Navbar, StaggeredMenu, Footer, Theme & SmoothScroll
│   │   ├── modals/         # Booking & contact modal providers
│   │   ├── sections/       # Hero, Lineup, Telemetry, EMI, Service, About
│   │   ├── three/          # 3D ShowroomStage component
│   │   └── ui/             # Reusable visual cards and effects
│   ├── config/             # Showroom details & mail configuration
│   ├── data/               # Bike catalog definitions & generated data
│   └── lib/                # EMI calculation & utility helpers
└── .env.example            # Mail provider environment template
```

## Getting Started

### Prerequisites

- **Node.js** 20+
- **npm** (or compatible package manager)

### Installation

```bash
git clone https://github.com/nawinxdev/srm_motors.git
cd srm_motors
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and configure your mail provider if you want live booking emails. Leave `MAIL_PROVIDER=none` to run in safe local/preview mode.

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `MAIL_PROVIDER` | `resend`, `smtp`, or `none` (default: `none`) |
| `MAIL_FROM` | Sender address for showroom notifications |
| `MAIL_TO_SALES` | Sales inquiry recipient address |
| `MAIL_TO_SERVICE` | Service booking recipient address |
| `RESEND_API_KEY` | API key when using `MAIL_PROVIDER=resend` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Credentials when using `MAIL_PROVIDER=smtp` |

### Available Scripts

```bash
npm run dev         # Start development server with Turbopack
npm run build       # Build for production
npm run start       # Start production server
npm run lint        # Run ESLint
npm run sync:bikes  # Sync bike image assets into src/data/bikes.generated.json
```

## Showroom Details

- **Name:** SRM Motors (Sendurai) — Authorized Yamaha Showroom
- **Address:** No 2/89 C, Near Fire Station, Anna Nagar, Jayan Kondam Main Road, Sendurai, Ariyalur, Tamil Nadu 621714
- **Hours:** Monday – Saturday, 9:00 AM – 8:00 PM (Sunday Closed)
- **Phone:** 078259 14040 / 078259 24040

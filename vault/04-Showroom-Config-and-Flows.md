---
title: Showroom Config & Interactive Flows
date: 2026-12-11
tags:
  - showroom
  - forms
  - ux-flows
status: review
---

# Showroom Config & Interactive Flows

Back to [[00-Dashboard]] · Architecture: [[01-Architecture-Plan]]

## 1. Centralized Showroom & Mail Config

All dealership details live in `src/config/showroom.ts` and email delivery settings live in `src/config/mail.ts` + `.env.example`:

- **Brand Name:** SRM Motors — Authorized Yamaha Blue Square Showroom
- **Tagline:** *Revs Your Heart · Engineered for Tomorrow*
- **Contact:** Placeholder phone, showroom sales/service email (`sales@srmmotors.example`, `service@srmmotors.example`)
- **Location:** Placeholder showroom address + map coordinates
- **Working Hours:** Mon–Sat `9:30 AM – 8:00 PM`, Sun `10:00 AM – 5:00 PM`
- **Mail Config (`src/config/mail.ts` + `.env.example`):**
  - Ready-to-plug environment variables for SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO_SALES`, `MAIL_TO_SERVICE`) or Resend (`RESEND_API_KEY`).
  - `/api/booking` validates submissions with Zod, checks if mail credentials are configured, sends via provider when configured, or returns a clean confirmation + pre-filled `mailto:` fallback when running without credentials.

## 2. Test Ride Booking Drawer (`TestRideDrawer.tsx`)

- **Entry Points:** Navbar CTA, Hero CTA, Bike Card quick action, `/bikes/[slug]` primary CTA (auto-selects that bike & color!).
- **Fields:**
  - Full Name
  - Email Address & Mobile Number
  - Preferred Bike Model (dropdown, pre-filled if triggered from a bike)
  - Preferred Date & Time Slot (Morning / Afternoon / Evening)
  - Valid Driving License checkbox
- **Submission Flow:**
  1. Client-side + server-side Zod validation via `POST /api/booking`.
  2. Instant cyber-HUD confirmation card with a generated booking reference ID (e.g., `SRM-TR-4821`).
  3. One-click **"Open in Email App"** (`mailto:`) fallback button with the full booking summary pre-filled.

## 3. Service Center & Booking Drawer (`ServiceBookingDrawer.tsx`)

- **Service Section Content:**
  - Periodic Maintenance Packages (Express Service, Full Synthetic Yamalube Service, R-Series Track Inspection).
  - Genuine Yamaha Parts & Accessories highlights.
  - Certified Yamaha Technical Academy (YTA) Technicians & Pickup/Drop badge.
- **Booking Fields:**
  - Owner Name, Email & Mobile Number
  - Bike Model & Registration Number (optional)
  - Service Type (Free Service / Paid Periodic / General Repair / Express Wash & Polish)
  - Preferred Date & Pickup/Drop toggle
- **Submission Flow:** Instant confirmation card (`SRM-SV-xxxx`) via `POST /api/booking` + optional **Open in Email App** button.

## 4. Interactive EMI Calculator (`EmiCalculatorSection.tsx`)

- **Controls:**
  - Bike selector (auto-populates Ex-Showroom price; locked/pre-selected on `/bikes/[slug]`)
  - Down Payment slider (10% to 60% of bike price)
  - Interest Rate slider (7.5% to 15% p.a., default `9.99%`)
  - Tenure selector pills (`12`, `24`, `36`, `48`, `60` months)
- **Formula:**
  $$EMI = \frac{P \cdot r \cdot (1+r)^n}{(1+r)^n - 1}$$
  where $P$ is loan principal, $r = \frac{\text{annual rate}}{12 \times 100}$, and $n$ is tenure in months.
- **Output:** Live animated monthly EMI readout, total interest payable, total amount payable, visual principal-vs-interest bar, and a **"Email Finance Quote"** CTA.

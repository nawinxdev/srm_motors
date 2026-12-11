---
title: T09 — Test Ride & Service Booking Drawers + Mail Config
tags:
  - task
  - srm-motors
status: Backlog
milestone: M5 - Conversion & Polish
priority: 2
area: Forms
---

# T09 — Test Ride & Service Booking Drawers + Mail Config

Parent: [[00-Dashboard]] · Spec: [[04-Showroom-Config-and-Flows]]

## Checklist

- [ ] Build `src/config/mail.ts`, `.env.example`, and `src/app/api/booking/route.ts` with configurable SMTP/Resend slot and safe fallback
- [ ] Build `BookingContext.tsx` so any button on the site can open Test Ride or Service drawer pre-filled with the active bike
- [ ] Build `TestRideDrawer.tsx` with Zod validation, instant booking ref confirmation, and `mailto:` fallback
- [ ] Build `ServiceBookingDrawer.tsx` with service type, pickup/drop toggle, instant confirmation, and `mailto:` fallback

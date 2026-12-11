import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getMailConfig, isMailConfigured } from "@/config/mail";

const bookingSchema = z.object({
  type: z.enum(["test-ride", "service"]),
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(254),
  phone: z.string().trim().min(8, "Please enter a valid mobile number").max(30),
  bikeModel: z.string().trim().min(1, "Please select a bike model").max(100),
  colorOrPackage: z.string().trim().max(100).optional(),
  preferredDate: z.string().trim().min(1, "Please choose a preferred date").max(40),
  notes: z.string().trim().max(500).optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bookingSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Invalid booking details",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const prefix = data.type === "test-ride" ? "SRM-TR" : "SRM-SV";
    const referenceId = `${prefix}-${randomInt(1000, 10000)}`;

    const mailCfg = getMailConfig();
    const recipientEmail =
      data.type === "test-ride" ? mailCfg.toSales : mailCfg.toService;

    const safeBikeModel = data.bikeModel.replace(/[\r\n]+/g, " ");
    const subject =
      data.type === "test-ride"
        ? `[${referenceId}] Test Ride Request — ${safeBikeModel}`
        : `[${referenceId}] Service Booking — ${safeBikeModel}`;

    const textBody = [
      `Reference ID: ${referenceId}`,
      `Type: ${data.type === "test-ride" ? "Test Ride" : "Service Bay Booking"}`,
      `Customer: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Bike Model: ${data.bikeModel}`,
      data.colorOrPackage
        ? `${data.type === "test-ride" ? "Color" : "Package"}: ${data.colorOrPackage}`
        : null,
      `Preferred Date: ${data.preferredDate}`,
      data.notes ? `Notes: ${data.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    let mailDelivered = false;

    // Live email delivery when configured in .env.local (see .env.example)
    if (isMailConfigured(mailCfg) && mailCfg.provider === "resend") {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${mailCfg.resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: mailCfg.from,
          to: [recipientEmail],
          reply_to: data.email,
          subject,
          text: textBody,
        }),
      });
      mailDelivered = res.ok;
    }
    // shortcut: SMTP transport requires adding `nodemailer` when MAIL_PROVIDER=smtp is enabled in .env.local.

    return NextResponse.json({
      ok: true,
      referenceId,
      mailDelivered,
      recipientEmail,
      subject,
      textBody,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process booking request." },
      { status: 500 }
    );
  }
}

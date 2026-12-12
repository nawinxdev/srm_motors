import { z } from "zod";

interface BookingEnv {
  MAIL_PROVIDER?: string;
  MAIL_FROM?: string;
  MAIL_TO_SALES?: string;
  MAIL_TO_SERVICE?: string;
  RESEND_API_KEY?: string;
}

interface PagesFunctionContext {
  request: Request;
  env: BookingEnv;
}

const DEFAULT_SALES_EMAIL = "sales@srmmotors.example";
const DEFAULT_SERVICE_EMAIL = "service@srmmotors.example";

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

function generateFourDigitCode(): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return 1000 + (buf[0] % 9000);
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export async function onRequestPost(context: PagesFunctionContext): Promise<Response> {
  try {
    const json = await context.request.json();
    const parsed = bookingSchema.safeParse(json);

    if (!parsed.success) {
      return jsonResponse(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Invalid booking details",
        },
        400
      );
    }

    const data = parsed.data;
    const prefix = data.type === "test-ride" ? "SRM-TR" : "SRM-SV";
    const referenceId = `${prefix}-${generateFourDigitCode()}`;

    const env = context.env || {};
    const provider = (env.MAIL_PROVIDER || "none").toLowerCase();
    const from = env.MAIL_FROM || `SRM Motors Yamaha <${DEFAULT_SALES_EMAIL}>`;
    const toSales = env.MAIL_TO_SALES || DEFAULT_SALES_EMAIL;
    const toService = env.MAIL_TO_SERVICE || DEFAULT_SERVICE_EMAIL;
    const resendApiKey = env.RESEND_API_KEY || "";

    const recipientEmail = data.type === "test-ride" ? toSales : toService;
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

    if (provider === "resend" && resendApiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [recipientEmail],
          reply_to: data.email,
          subject,
          text: textBody,
        }),
      });
      mailDelivered = res.ok;
    }

    return jsonResponse({
      ok: true,
      referenceId,
      mailDelivered,
      recipientEmail,
      subject,
      textBody,
    });
  } catch {
    return jsonResponse(
      { ok: false, error: "Unable to process booking request." },
      500
    );
  }
}

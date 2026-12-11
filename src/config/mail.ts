import { SHOWROOM } from "./showroom";

export type MailProvider = "resend" | "smtp" | "none";

export interface MailConfig {
  provider: MailProvider;
  from: string;
  toSales: string;
  toService: string;
  resendApiKey: string;
  smtp: {
    host: string;
    port: number;
    secure: boolean;
    user: string;
    pass: string;
  };
}

/**
 * Reads mail configuration from environment variables.
 * Fill `.env.local` (see `.env.example`) to enable live email delivery.
 */
export function getMailConfig(): MailConfig {
  const rawProvider = (process.env.MAIL_PROVIDER || "none").toLowerCase();
  const provider: MailProvider =
    rawProvider === "resend" || rawProvider === "smtp" ? rawProvider : "none";

  return {
    provider,
    from:
      process.env.MAIL_FROM ||
      `SRM Motors Yamaha <${SHOWROOM.contact.salesEmail}>`,
    toSales: process.env.MAIL_TO_SALES || SHOWROOM.contact.salesEmail,
    toService: process.env.MAIL_TO_SERVICE || SHOWROOM.contact.serviceEmail,
    resendApiKey: process.env.RESEND_API_KEY || "",
    smtp: {
      host: process.env.SMTP_HOST || "",
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      user: process.env.SMTP_USER || "",
      pass: process.env.SMTP_PASS || "",
    },
  };
}

export function isMailConfigured(cfg: MailConfig = getMailConfig()): boolean {
  if (cfg.provider === "resend") return Boolean(cfg.resendApiKey);
  if (cfg.provider === "smtp") {
    return Boolean(cfg.smtp.host && cfg.smtp.user && cfg.smtp.pass);
  }
  return false;
}

/**
 * Builds a pre-filled `mailto:` link for instant client-side email handoff.
 */
export function buildMailtoUrl(params: {
  to: string;
  subject: string;
  body: string;
}): string {
  const query = new URLSearchParams({
    subject: params.subject,
    body: params.body,
  });
  return `mailto:${params.to}?${query.toString().replace(/\+/g, "%20")}`;
}

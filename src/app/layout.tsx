import type { Metadata } from "next";
import { SHOWROOM } from "@/config/showroom";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { BookingProvider } from "@/components/modals/BookingContext";
import { ThemeProvider } from "@/components/layout/ThemeContext";
import SiteCursorGrid from "@/components/background/SiteCursorGrid";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SHOWROOM.fullName} | Futuristic Yamaha Showroom`,
    template: `%s | ${SHOWROOM.brand} Yamaha`,
  },
  description: SHOWROOM.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Oswald:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-obsidian)] text-[var(--text-primary)] antialiased selection:bg-[#0033FF] selection:text-white">
        <ThemeProvider>
          <SiteCursorGrid />
          <div className="relative z-10">
            <BookingProvider>
              <SmoothScroll>{children}</SmoothScroll>
            </BookingProvider>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

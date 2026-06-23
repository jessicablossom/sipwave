import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { AppAnalytics } from "@/components/analytics/AppAnalytics";
import { AmbientScene } from "@/components/illustrations";
import { SIP_PALETTE } from "@/lib/constants/colors";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SipWave — Water Tracker",
  description: "Track your daily water intake with a modern, fluid experience.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SipWave",
  },
};

export const viewport: Viewport = {
  themeColor: SIP_PALETTE[200],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} h-full antialiased`}>
      <body className="relative min-h-full overflow-x-hidden text-sip-fg">
        <AmbientScene />
        <AppProviders>{children}</AppProviders>
        <AppAnalytics />
      </body>
    </html>
  );
}

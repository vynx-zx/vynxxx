import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import ThemeToggle from "./ThemeToggle";

const helvetica = localFont({
  src: [
    { path: "../../public/fonts/HelveticaNeueBlack.otf", weight: "900", style: "normal" },
    { path: "../../public/fonts/HelveticaNeueBold.otf", weight: "700", style: "normal" },
    { path: "../../public/fonts/HelveticaNeueHeavy.otf", weight: "800", style: "normal" },
    { path: "../../public/fonts/HelveticaNeueLight.otf", weight: "300", style: "normal" },
    { path: "../../public/fonts/HelveticaNeueMedium.otf", weight: "500", style: "normal" },
    { path: "../../public/fonts/HelveticaNeueThin.otf", weight: "100", style: "normal" },
    { path: "../../public/fonts/HelveticaNeueUltraLight.otf", weight: "200", style: "normal" },
  ],
  variable: "--font-helvetica",
});

export const metadata: Metadata = {
  title: "Rajdeep Saikia",
  description: "Rajdeep's portfolio website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${helvetica.variable} antialiased`}>
        {/* Theme Toggle Button */}
        <ThemeToggle />

        {/* Page Content */}
        {children}

        {/* Analytics */}
        <Analytics />
      </body>
    </html>
  );
}

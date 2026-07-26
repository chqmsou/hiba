import type { Metadata, Viewport } from "next";
import { VT323, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

const terminalFont = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-terminal",
  display: "swap",
});

const displayFont = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hiba — Broken Hearts 💔",
  description:
    "An interactive love letter of forgotten memories, unanswered questions, and things that were never said.",
  openGraph: {
    title: "Hiba — Broken Hearts 💔",
    description:
      "An interactive love letter of forgotten memories, unanswered questions, and things that were never said.",
    type: "website",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${terminalFont.variable} ${displayFont.variable}`}>
      <body className="antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

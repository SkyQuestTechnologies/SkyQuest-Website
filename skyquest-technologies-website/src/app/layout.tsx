
import type { Metadata, Viewport } from "next";
import "../globals.css";
import { Inter } from "next/font/google";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 5, themeColor: "#0ea5e9" };

export const metadata: Metadata = {
  title: "SkyQuest Technologies — AI-first Microsoft Solutions",
  description: "Power Platform, Dynamics 365 Sales, Azure automation, and GitHub CI/CD — delivered fast and secure.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-dvh bg-[var(--brand-base)] text-[var(--brand-ink)] antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

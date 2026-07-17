import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/providers/Cursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-cormorant", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://aurainteriors.in"),
  title: { default: "AURA Interiors — Luxury Interior Design Studio", template: "%s | AURA Interiors" },
  description: "Luxury interiors crafted around life. Full-service interior design and turnkey execution for homes, villas and offices across India.",
  openGraph: {
    type: "website", siteName: "AURA Interiors",
    title: "AURA Interiors — Luxury Interior Design Studio",
    description: "Luxury interiors crafted around life. Design and turnkey execution across India."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <SmoothScroll>
          <Cursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

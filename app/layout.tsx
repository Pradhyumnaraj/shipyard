import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "ShipYard — Gear for wherever you're headed",
  description: "Find the gear that keeps up with you, from trail shoes to pocket cameras.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

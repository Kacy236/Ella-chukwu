import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--serif" });
const sans = Jost({ subsets: ["latin"], weight: ["400", "500"], variable: "--sans" });

export const metadata: Metadata = {
  title: { default: "Ella Chuku | Business Operations Strategist", template: "%s | Ella Chuku" },
  description: "Building sustainable businesses through structure, systems and strategic execution.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body><Header /><main>{children}</main><Footer /></body>
    </html>
  );
}

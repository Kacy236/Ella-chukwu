import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Ella Chuku | Business Operations Strategist", template: "%s | Ella Chuku" },
  description: "Building sustainable businesses through structure, systems and strategic execution.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={montserrat.variable}
      style={
        {
          "--serif": '"Athina", Georgia, serif',
          "--sans": 'var(--font-montserrat), "Montserrat", system-ui, sans-serif',
        } as React.CSSProperties
      }
    >
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
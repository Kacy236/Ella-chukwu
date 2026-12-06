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
      suppressHydrationWarning
      style={
        {
          "--serif": '"Athina", Georgia, serif',
          "--sans": 'var(--font-montserrat), "Montserrat", system-ui, sans-serif',
        } as React.CSSProperties
      }
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
                var isMac = /mac/i.test(p) && !(navigator.maxTouchPoints > 1);
                if (isMac) document.documentElement.classList.add("is-mac");
              })();
            `,
          }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
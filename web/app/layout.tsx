import type { Metadata, Viewport } from "next";
import { Gloock, Inter } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const gloock = Gloock({ weight: "400", subsets: ["latin"], variable: "--font-gloock", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://physio-kanchan.vercel.app"),
  title: { default: "Physio-Kanchan | Personalised physiotherapy care", template: "%s | Physio-Kanchan" },
  description:
    "Personalised physiotherapy for back, neck, shoulder and knee pain, sports injuries and movement problems. Assessment, hands-on care and guided rehabilitation.",
  openGraph: { title: "Life is meant to be lived in motion", siteName: "Physio-Kanchan", type: "website", images: ["/images/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f8f7f3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gloock.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="fixed left-4 top-3 z-50 -translate-y-24 rounded-full bg-ink px-5 py-3 text-white focus:translate-y-0">
          Skip to content
        </a>
        <SmoothScroll />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

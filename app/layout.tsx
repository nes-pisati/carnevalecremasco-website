import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { SkipLink } from "@/components/SkipLink/SkipLink";
import { SITE_NAME, siteUrl, TITLE_TEMPLATE } from "@/lib/seo";
import "./globals.css";

const unbounded = localFont({
  src: [
    { path: "./fonts/unbounded-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/unbounded-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/unbounded-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-unbounded",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/inter-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { template: TITLE_TEMPLATE, default: SITE_NAME },
  description: "Il sito ufficiale del Carnevale Cremasco di Crema.",
  applicationName: SITE_NAME,
  appleWebApp: { title: SITE_NAME },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${unbounded.variable} ${inter.variable}`}>
      <body>
        <SkipLink targetId="contenuto" />
        <Header />
        <main id="contenuto">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

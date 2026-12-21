import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { BOOT_SCRIPT } from "@/lib/boot";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bricolage", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

const title = "Charlene Fernandez | Software Developer and Technical VA";
const description =
  "Software developer and technical virtual assistant from the Philippines. Full-stack and AI automation, or CRM, data, admin and WordPress support.";

export const metadata: Metadata = {
  metadataBase: new URL("https://charlenefernandez.com"),
  title,
  description,
  // Served from public/ because Next's app/icon files fail to build when the project path contains an apostrophe.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-icon.png",
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "charlene.bank",
    title,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Bank on a builder. Charlene Fernandez's charlene.bank portfolio" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F0F7" },
    { media: "(prefers-color-scheme: dark)", color: "#121A24" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

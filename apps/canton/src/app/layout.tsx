import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { LINK_PREVIEW, SITE_URL } from "@/content/site-content";
import { getRequestLanguage } from "@/lib/request-language";

import "./globals.css";

// Fonts are bundled (subset to Latin and Vietnamese) so the build needs no network access.
// Playfair Display for headings and names, Be Vietnam Pro for text, Bodoni Moda only for the "&".
const playfair = localFont({
  src: [
    { path: "./fonts/PlayfairDisplay-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/PlayfairDisplay-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const beVietnam = localFont({
  src: [
    { path: "./fonts/BeVietnamPro-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/BeVietnamPro-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-be-vietnam",
  display: "swap",
});

const bodoni = localFont({
  src: [{ path: "./fonts/BodoniModa-Italic-Ampersand.woff2", weight: "400", style: "italic" }],
  variable: "--font-bodoni",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: LINK_PREVIEW.title,
  description: LINK_PREVIEW.description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Peyton & Liane",
    title: LINK_PREVIEW.title,
    description: LINK_PREVIEW.description,
    locale: "vi_VN",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: LINK_PREVIEW.title,
    description: LINK_PREVIEW.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6ecee",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const language = await getRequestLanguage();
  return (
    <html lang={language} className={`${playfair.variable} ${beVietnam.variable} ${bodoni.variable}`}>
      <body>{children}</body>
    </html>
  );
}

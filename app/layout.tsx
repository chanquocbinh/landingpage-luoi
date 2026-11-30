import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import { GlassDefs } from "@/components/glass/GlassDefs";
import { PointerLight } from "@/components/glass/PointerLight";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/content/site";
import "./globals.css";

// Bộ font app được thiết kế theo (DKFont trong DesignKit/Tokens.swift).
const sans = Be_Vietnam_Pro({
  variable: "--f-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const serif = Cormorant_Garamond({
  variable: "--f-serif",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const script = Great_Vibes({
  variable: "--f-script",
  subsets: ["latin", "vietnamese"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: site.meta.title,
  description: site.meta.description,
  applicationName: "Lười",
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Lười" }],
  },
  twitter: { card: "summary_large_image", title: site.meta.title, description: site.meta.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EAF0F8" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1117" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${sans.variable} ${serif.variable} ${script.variable}`}>
      <body>
        <a className="skip" href="#noi-dung">
          Bỏ qua tới nội dung
        </a>
        <GlassDefs />
        <div className="ground" aria-hidden="true">
          <span className="ground__blob ground__blob--a" />
          <span className="ground__blob ground__blob--b" />
          <span className="ground__blob ground__blob--c" />
        </div>
        <PointerLight />
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}

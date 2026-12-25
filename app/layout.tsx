import type { Metadata, Viewport } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/share-tech-mono/latin-400.css";
import "./globals.css";
import "./light.css";
import { site } from "@/lib/content";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: "Off The L",
  description: site.description,
  openGraph: {
    title: "Off The L",
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.shareAlt }],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  // Live on otl.social: production is indexed, previews and local builds stay out of search.
  robots: process.env.VERCEL_ENV === "production" ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Dark unless this browser picked light. Runs before the first paint so the page never flashes the other mode.
const savedTheme = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: savedTheme }} />
        {children}
      </body>
    </html>
  );
}

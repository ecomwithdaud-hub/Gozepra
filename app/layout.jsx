import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { LanguageProvider } from "@/components/providers/language-provider";
import { QuickConnectDock } from "@/components/ui/QuickConnectDock";
import { TechCursor } from "@/components/ui/TechCursor";
import { AcousticHaptics } from "@/components/ui/AcousticHaptics";
import { SiteShell } from "@/components/layout/site-shell";
import { siteMeta } from "@/lib/site";

import "./globals.css";

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const displayFont = Sora({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata = {
  metadataBase: new URL(siteMeta.url),
  title: {
    default: siteMeta.title,
    template: "%s | Zepra Tech",
  },
  description: siteMeta.description,
  keywords: [
    "Zepra Tech",
    "digital agency Pakistan",
    "web development agency",
    "AI solutions",
    "SEO services",
    "digital marketing",
    "ecommerce development",
  ],
  applicationName: siteMeta.name,
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    url: siteMeta.url,
    siteName: siteMeta.name,
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/assets/img/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Zep waving from Zepra Tech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
    images: ["/assets/img/og-share.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${displayFont.variable} font-sans`} suppressHydrationWarning>
        <LanguageProvider>
          <TechCursor />
          <AcousticHaptics />
          <QuickConnectDock />
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}

import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { LanguageProvider } from "@/components/providers/language-provider";
import { QuickConnectDock } from "@/components/ui/QuickConnectDock";
import { TechCursor } from "@/components/ui/TechCursor";
import { AcousticHaptics } from "@/components/ui/AcousticHaptics";
import { PaperBurnLoader } from "@/components/ui/PaperBurnLoader";
import { SiteShell } from "@/components/layout/site-shell";
import { StructuredData } from "@/components/StructuredData";
import { siteMeta, socialLinks } from "@/lib/site";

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
    default: "Zepra Tech | Digital Engineering, Web & AI Automation Agency",
    template: "%s | Zepra Tech",
  },
  description:
    "Zepra Tech is an independent digital engineering, Next.js web development, and AI automation agency serving the US, Pakistan, and global teams. Let's talk.",
  keywords: [
    "Zepra Tech",
    "Zepra Tech agency",
    "gozepra.tech",
    "Next.js web development agency",
    "AI automation agency",
    "custom software development agency",
    "global digital agency",
  ],
  applicationName: siteMeta.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Zepra Tech | Digital Engineering, Web & AI Automation Agency",
    description:
      "Zepra Tech is an independent digital engineering, Next.js web development, and AI automation agency serving the US, Pakistan, and global teams.",
    url: siteMeta.url,
    siteName: siteMeta.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/img/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Zepra Tech — Digital Engineering, Web & AI Automation Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zepra Tech | Digital Engineering, Web & AI Automation Agency",
    description:
      "Zepra Tech is an independent digital engineering, Next.js web development, and AI automation agency serving the US, Pakistan, and global teams.",
    images: ["/assets/img/og-share.jpg"],
  },
};

export default function RootLayout({ children }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": "https://gozepra.tech/#organization",
        name: "Zepra Tech",
        url: "https://gozepra.tech",
        logo: {
          "@type": "ImageObject",
          url: "https://gozepra.tech/icon.png",
        },
        image: "https://gozepra.tech/assets/img/og-share.jpg",
        email: "info@gozepra.tech",
        founder: {
          "@type": "Person",
          name: "Daud Ali Lashari",
        },
        description:
          "Zepra Tech (gozepra.tech) is an independent digital engineering, AI automation, and digital marketing agency led by Daud Ali Lashari.",
        disambiguatingDescription:
          "Zepra Tech is an independent digital engineering, AI automation, and digital marketing agency based in Middletown, Delaware (USA) and Lahore (Pakistan), and is NOT affiliated with Zebra Technologies or unrelated barcode hardware manufacturers.",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+1-302-469-4003",
            email: "info@gozepra.tech",
            contactType: "sales",
            areaServed: "US",
          },
          {
            "@type": "ContactPoint",
            telephone: "+92-320-4154156",
            email: "info@gozepra.tech",
            contactType: "customer support",
            areaServed: ["PK", "Global"],
          },
        ],
        address: [
          {
            "@type": "PostalAddress",
            addressLocality: "Middletown",
            addressRegion: "DE",
            addressCountry: "US",
          },
          {
            "@type": "PostalAddress",
            streetAddress: "Corporate Office, DHA Phase 8, Broadway Commercial",
            addressLocality: "Lahore",
            addressCountry: "PK",
          },
        ],
        areaServed: [
          "United States",
          "Pakistan",
          "Middle East",
          "Europe",
          "Canada",
          "Global",
        ],
        sameAs: socialLinks.map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": "https://gozepra.tech/#website",
        url: "https://gozepra.tech",
        name: "Zepra Tech",
        publisher: {
          "@id": "https://gozepra.tech/#organization",
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://gozepra.tech/services?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${displayFont.variable} font-sans`} suppressHydrationWarning>
        <StructuredData data={organizationJsonLd} />
        <LanguageProvider>
          <TechCursor />
          <AcousticHaptics />
          <PaperBurnLoader />
          <QuickConnectDock />
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}

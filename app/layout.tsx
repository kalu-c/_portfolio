import { Lenis } from "@/lib/lenis";
import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next"
import CommandPaletteProvider from "@/components/command-palette";
import ThemeProvider from "@/components/theme-provider";
import { siteConfig } from "@/constants/site";
import {
  DEFAULT_OG_IMAGE,
  OG_IMAGE_SIZE,
  getPersonJsonLd,
  getWebSiteJsonLd,
  serializeJsonLd
} from "@/lib/seo";

const BricolageGrotesqueSans = Bricolage_Grotesque({
  variable: "--font-bricolage-sans",
  preload: true
})

const koriumSans = localFont({
  variable: "--font-korium",
  src: "../public/fonts/T1Korium-2Kg.otf"
})

const telmaSans = localFont({
  variable: "--font-telma",
  src: "../public/fonts/Telma-Variable.ttf",
  preload: true
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.shortName}`
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  keywords: [...siteConfig.keywords],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.shortName,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: OG_IMAGE_SIZE.width,
        height: OG_IMAGE_SIZE.height,
        alt: siteConfig.title
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [DEFAULT_OG_IMAGE]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Lenis>
        <body
          className={`${BricolageGrotesqueSans.className} ${koriumSans.variable} ${telmaSans.variable} font-sans antialiased`}
        >
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd({
                "@context": "https://schema.org",
                "@graph": [getPersonJsonLd(), getWebSiteJsonLd()]
              })
            }}
          />
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <CommandPaletteProvider>{children}</CommandPaletteProvider>
            <Toaster richColors />
            <Analytics />
          </ThemeProvider>
        </body>
      </Lenis>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Manrope, Inter } from "next/font/google";
import Script from "next/script";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap"
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const viewport: Viewport = {
  themeColor: "#2563EB",
  width: "device-width",
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ZORVANI Digital | Website Development, SEO & Business Automation India",
    template: "%s | ZORVANI Digital"
  },
  description:
    "Grow your business with ZORVANI Digital. Get professional website development, SEO, social media management and business automation services across India.",
  applicationName: siteConfig.name,
  category: "Technology & Digital Agency",
  keywords: [
    "website development agency in India",
    "website development services in India",
    "website development company in Lucknow",
    "digital agency in India",
    "digital marketing agency in India",
    "SEO agency in India",
    "SEO services in Lucknow",
    "local SEO services India",
    "social media marketing agency",
    "social media management services",
    "business automation services",
    "WhatsApp business automation",
    "custom CRM development",
    "custom business software India",
    "business website development",
    "responsive website development",
    "Next.js website development",
    "ecommerce website development",
    "ecommerce SEO services",
    "technical SEO services",
    "custom business software development",
    "digital agency in Tier 2 cities"
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/"
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_US", "en_GB", "en_AU", "en_CA"],
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "ZORVANI Digital | Website Development, SEO & Business Automation India",
    description:
      "Grow with search-ready websites, strategic SEO, social media marketing, and business automation across India."
  },
  twitter: {
    card: "summary_large_image",
    title: "ZORVANI Digital | Website Development, SEO & Business Automation",
    description:
      "ZORVANI Digital builds high-performance websites, improves organic visibility, and automates business workflows across India."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { gaMeasurementId, gtmId } = siteConfig.analytics;

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${manrope.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#111827] antialiased">
        {/* Optional Google Analytics 4 integration (only loaded when configured via env) */}
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}', { anonymize_ip: true });
              `}
            </Script>
          </>
        )}

        {/* Optional Google Tag Manager integration (only loaded when configured via env) */}
        {gtmId && (
          <Script id="google-tag-manager-init" strategy="afterInteractive">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `}
          </Script>
        )}

        {children}
      </body>
    </html>
  );
}

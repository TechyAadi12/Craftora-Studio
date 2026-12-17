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
    default: "Craftora Studio | Website Development,Social Media Management, SEO & Software Automation Agency",
    template: "%s | Craftora Studio"
  },
  description:
    "Craftora Studio is a digital solutions agency in Indian   cities like(Lucknow, Indore, Nagpur , Ahmedabad , Prayagraj, Varanasi, Kanpur, Delhi, Pune,Gujrat,Bangalore,Mumbai,Visakhapatnam,Kolkata,Orissa,Chennai,Goa, Hyderabad) offering website development, technical SEO, social media management & custom business software worldwide.",
  applicationName: siteConfig.name,
  category: "Technology & Digital Agency",
  keywords: [
    "digital solutions agency",
    "website development services",
    "website development company in India",
    "affordable website development services",
    "SEO optimization services",
    "SEO agency in India",
    "technical SEO services",
    "social media management",
    "digital marketing for small businesses",
    "custom business software development",
    "custom web application development",
    "ecommerce website development",
    "business automation solutions",
    "Craftora Studio"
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
    title: "Craftora Studio | Website Development,Social Media Management, SEO & Software Automation Agency",
    description:
      "Modern website development, strategic SEO, social media management, and bespoke business software solutions for ambitious businesses in India cities like(Lucknow, Indore, Nagpur , Ahmedabad , Prayagraj, Varanasi, Kanpur, Delhi, Pune,Gujrat,Bangalore,Mumbai,Visakhapatnam,Kolkata,Orissa,Chennai,Goa, Hyderabad) and global markets."
  },
  twitter: {
    card: "summary_large_image",
    title: "Craftora Studio | Website Development, SEO & Software Agency",
    description:
      "High-performance websites, strategic SEO, social media management, and custom business software built around your business goals."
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

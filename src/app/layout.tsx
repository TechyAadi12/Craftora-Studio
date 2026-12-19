import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Manrope, Inter } from "next/font/google";
import Script from "next/script";
import { siteConfig } from "@/config/site";
import "./globals.css";

const sameAsProfiles = [
  "https://www.instagram.com/zorvaniofficial_",
  // TODO: Replace placeholder profiles with ZORVANI Digital's official URLs once published.
  "https://linkedin.com",
  "https://facebook.com",
  "https://github.com",
  "https://indiamart.com",
  "https://clutch.co"
];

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
    default: "Website Development & SEO in Purvanchal | ZORVANI",
    template: "%s | ZORVANI Digital"
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  category: "Digital Services",
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  verification: {
    google: "25c6e9033d45c6e1"
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "Website Development & SEO in Purvanchal | ZORVANI Digital",
    description: siteConfig.description,
    url: siteConfig.url
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development & SEO in Purvanchal | ZORVANI",
    description: siteConfig.description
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": `${siteConfig.url}/#business`,
              name: siteConfig.name,
              url: siteConfig.url,
              logo: `${siteConfig.url}/icon.svg`,
              telephone: "+91-96210-82164",
              email: siteConfig.email,
              address: {
                "@type": "PostalAddress",
                addressLocality: siteConfig.address.locality,
                addressRegion: siteConfig.address.region,
                postalCode: siteConfig.address.postalCode,
                addressCountry: siteConfig.address.country
              },
                sameAs: sameAsProfiles,
              areaServed: siteConfig.serviceCities.map((city) => ({
                "@type": "City",
                name: city
              })),
              priceRange: "₹₹"
            }).replace(/</g, "\\u003c")
          }}
        />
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

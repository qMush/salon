import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import { srcSet } from "@/lib/images";
// self-hosted fonts (Cyrillic + Latin subsets, font-display: swap)
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/manrope/300.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "./globals.css";

const title = `Лаванда — салон красоты в ${site.city}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  keywords: ["салон красоты", site.city, "окрашивание", "маникюр", "брови", "ресницы", "уход за лицом", "Лаванда"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: "Лаванда",
    title,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Салон красоты «Лаванда»" }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/og.jpg"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#F4ECE6",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Лаванда",
  url: site.url,
  image: `${site.url}/og.jpg`,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: site.city, streetAddress: site.address, addressCountry: "RU" },
  openingHours: ["Mo-Fr 10:00-21:00", "Sa-Su 10:00-20:00"],
  sameAs: [`https://instagram.com/${site.instagram}`],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preload" as="image" type="image/avif" imageSrcSet={srcSet("hero", "avif")} imageSizes="100vw" fetchPriority="high" />
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}

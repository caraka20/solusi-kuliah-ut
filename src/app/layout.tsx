import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import { siteConfig } from "@/data/site";

export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 5 };

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.seoTitle, template: `%s | ${siteConfig.brandName}` },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.url,
    siteName: siteConfig.brandName,
    title: siteConfig.seoTitle,
    description: siteConfig.description,
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: siteConfig.brandName }]
  },
  twitter: { card: "summary_large_image", title: siteConfig.seoTitle, description: siteConfig.description, images: ["/brand/og-image.png"] }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brandName,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.whatsappDisplay,
    description: siteConfig.description,
    sameAs: [siteConfig.tiktokUrl]
  };
  return (
    <html lang="id">
      <body className="overflow-x-hidden">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyWhatsApp />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}

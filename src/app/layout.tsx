import type {
  Metadata,
  Viewport,
} from "next";

import "./globals.css";

import {
  Footer,
} from "@/components/footer";

import {
  MarketingTracker,
} from "@/components/marketing-tracker";

import {
  MetaPixel,
} from "@/components/meta-pixel";

import {
  Navbar,
} from "@/components/navbar";

import {
  StickyWhatsApp,
} from "@/components/sticky-whatsapp";

import {
  siteConfig,
} from "@/data/site";

export const viewport:
  Viewport = {
    width:
      "device-width",

    initialScale:
      1,

    maximumScale:
      5,

    themeColor:
      "#0f172a",
  };

const shareTitle =
  "Jasa Tugas UT | Tuton, KARIL & Metopen Mulai Rp100 Ribu";

const shareDescription =
  "Tuton lengkap, Diskusi & Tugas per sesi, KARIL, dan Metode Penelitian untuk mahasiswa UT. Lihat paket, harga promo, testimoni chat, bukti nilai, dan hasil.";

export const metadata:
  Metadata = {
    metadataBase:
      new URL(
        siteConfig.url,
      ),

    applicationName:
      siteConfig.brandName,

    title: {
      default:
        siteConfig.seoTitle,

      template:
        `%s | ${siteConfig.brandName}`,
    },

    description:
      siteConfig.description,

    icons: {
      icon: [
        {
          url:
            "/icon.png",

          type:
            "image/png",

          sizes:
            "512x512",
        },
      ],

      apple: [
        {
          url:
            "/apple-icon.png",

          sizes:
            "180x180",

          type:
            "image/png",
        },
      ],
    },

    openGraph: {
      type:
        "website",

      locale:
        "id_ID",

      url:
        siteConfig.url,

      siteName:
        siteConfig.brandName,

      title:
        shareTitle,

      description:
        shareDescription,
    },

    twitter: {
      card:
        "summary_large_image",

      title:
        shareTitle,

      description:
        shareDescription,
    },

    alternates: {
      canonical:
        siteConfig.url,
    },
  };

export default function RootLayout({
  children,
}: Readonly<{
  children:
    React.ReactNode;
}>) {
  const jsonLd = {
    "@context":
      "https://schema.org",

    "@type":
      "ProfessionalService",

    name:
      siteConfig.brandName,

    url:
      siteConfig.url,

    email:
      siteConfig.email,

    telephone:
      siteConfig.whatsappDisplay,

    description:
      siteConfig.description,

    sameAs: [
      siteConfig.tiktokUrl,
    ],
  };

  return (
    <html
      lang="id"
      className="scroll-smooth"
    >
      <body className="overflow-x-hidden bg-white text-slate-950 antialiased">
        <MetaPixel />

        <MarketingTracker />

        <Navbar />

        {children}

        <Footer />

        <StickyWhatsApp />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(
                jsonLd,
              ),
          }}
        />
      </body>
    </html>
  );
}
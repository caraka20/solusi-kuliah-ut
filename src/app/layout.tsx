import { Plus_Jakarta_Sans } from "next/font/google";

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

/**
 * =====================================
 * VIEWPORT
 * =====================================
 */

export const viewport:
  Viewport = {
    width:
      "device-width",

    initialScale:
      1,

    maximumScale:
      5,

    themeColor:
      "#143573",

    colorScheme:
      "light",
  };

/**
 * =====================================
 * PRIMARY SEO
 * =====================================
 *
 * Fokus keyword utama:
 *
 * Jasa Tugas UT
 * Tuton UT
 * KARIL UT
 * Metode Penelitian UT
 *
 * Tidak menggunakan meta keywords
 * karena fokus SEO modern berada pada:
 *
 * - title
 * - description
 * - heading
 * - konten
 * - internal linking
 * - structured data
 * - crawlability
 */

const seoTitle =
  "Jasa Tugas UT | Tuton, KARIL, Metopen & Diskusi";

const seoDescription =
  "Jasa Tugas UT untuk Tuton, Diskusi, Tugas, KARIL, dan Metode Penelitian mahasiswa Universitas Terbuka. Lihat layanan, testimoni, bukti hasil, dan konsultasi WhatsApp.";

/**
 * =====================================
 * SOCIAL / WHATSAPP
 * =====================================
 */

const shareTitle =
  "Jasa Tugas UT | Tuton, KARIL & Metopen untuk Mahasiswa UT";

const shareDescription =
  "Butuh bantuan kebutuhan kuliah UT? Lihat layanan Tuton, Diskusi & Tugas per sesi, KARIL, Metode Penelitian, testimoni, bukti hasil, dan konsultasi langsung.";

/**
 * =====================================
 * SEARCH CONSOLE
 * =====================================
 *
 * Opsional.
 *
 * Tambahkan ke .env.production:
 *
 * NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=xxxx
 */

const googleSiteVerification =
  process.env
    .NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ?.trim();

/**
 * =====================================
 * METADATA
 * =====================================
 */

export const metadata:
  Metadata = {
    metadataBase:
      new URL(
        siteConfig.url,
      ),

    applicationName:
      siteConfig.brandName,

    /**
     * Google Search Title
     */
    title: {
      default:
        seoTitle,

      template:
        `%s | ${siteConfig.brandName}`,
    },

    /**
     * Google Search Description
     */
    description:
      seoDescription,

    /**
     * Brand
     */
    creator:
      siteConfig.brandName,

    publisher:
      siteConfig.brandName,

    category:
      "Education",

    /**
     * Canonical URL
     */
    alternates: {
      canonical:
        siteConfig.url,
    },

    /**
     * Search Engine Directives
     */
    robots: {
      index:
        true,

      follow:
        true,

      nocache:
        false,

      googleBot: {
        index:
          true,

        follow:
          true,

        noimageindex:
          false,

        "max-video-preview":
          -1,

        "max-image-preview":
          "large",

        "max-snippet":
          -1,
      },
    },

    /**
     * Google Search Console
     */
    verification:
      googleSiteVerification
        ? {
            google:
              googleSiteVerification,
          }
        : undefined,

    /**
     * Icons
     */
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

    /**
     * ===================================
     * OPEN GRAPH
     * ===================================
     *
     * Dipakai WhatsApp, Facebook,
     * Telegram, Discord, dll.
     *
     * Gambarnya otomatis diambil dari:
     *
     * src/app/opengraph-image.png
     */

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

    /**
     * ===================================
     * TWITTER / X
     * ===================================
     */

    twitter: {
      card:
        "summary_large_image",

      title:
        shareTitle,

      description:
        shareDescription,

      creator:
        siteConfig.tiktokHandle,
    },

    /**
     * Membantu browser tidak
     * mendeteksi angka sebagai telepon
     * secara sembarangan.
     */
    formatDetection: {
      telephone:
        false,

      email:
        false,

      address:
        false,
    },
  };

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

/**
 * =====================================
 * ROOT LAYOUT
 * =====================================
 */

export default function RootLayout({
  children,
}: Readonly<{
  children:
    React.ReactNode;
}>) {
  /**
   * ===================================
   * STRUCTURED DATA
   * ===================================
   *
   * 1. Organization
   * 2. WebSite
   *
   * Jangan memasukkan:
   *
   * - fake aggregateRating
   * - fake review count
   * - fake award
   *
   * Google cukup cerewet soal itu,
   * dan untuk sekali ini memang benar.
   */

  const structuredData = [
    {
      "@context":
        "https://schema.org",

      "@type":
        "Organization",

      "@id":
        `${siteConfig.url}/#organization`,

      name:
        siteConfig.brandName,

      alternateName:
        "Jasa Tugas UT",

      url:
        siteConfig.url,

      logo:
        `${siteConfig.url}/brand/logo-solusi-kuliah-ut.svg`,

      description:
        seoDescription,

      email:
        siteConfig.email,

      telephone:
        `+${siteConfig.whatsappNumber}`,

      contactPoint: {
        "@type":
          "ContactPoint",

        telephone:
          `+${siteConfig.whatsappNumber}`,

        contactType:
          "customer service",

        areaServed:
          "ID",

        availableLanguage: [
          "Indonesian",
        ],
      },

      areaServed: {
        "@type":
          "Country",

        name:
          "Indonesia",
      },

      sameAs: [
        siteConfig.tiktokUrl,
      ],

      hasOfferCatalog: {
        "@type":
          "OfferCatalog",

        name:
          "Layanan Solusi Kuliah UT",

        itemListElement: [
          {
            "@type":
              "Offer",

            itemOffered: {
              "@type":
                "Service",

              name:
                "Layanan Tuton UT",

              url:
                `${siteConfig.url}/tuton`,

              description:
                "Bantuan penyusunan dan perbaikan kebutuhan Tuton mahasiswa Universitas Terbuka.",
            },
          },

          {
            "@type":
              "Offer",

            itemOffered: {
              "@type":
                "Service",

              name:
                "Diskusi dan Tugas UT Per Sesi",

              url:
                `${siteConfig.url}/tuton`,

              description:
                "Layanan untuk kebutuhan Diskusi dan Tugas Tuton per sesi mahasiswa Universitas Terbuka.",
            },
          },

          {
            "@type":
              "Offer",

            itemOffered: {
              "@type":
                "Service",

              name:
                "Penyusunan KARIL UT",

              url:
                `${siteConfig.url}/karil`,

              description:
                "Bimbingan teknis dan penyusunan KARIL untuk mahasiswa Universitas Terbuka.",
            },
          },

          {
            "@type":
              "Offer",

            itemOffered: {
              "@type":
                "Service",

              name:
                "Metode Penelitian UT",

              url:
                `${siteConfig.url}/metode-penelitian`,

              description:
                "Bimbingan teknis dan penyusunan proposal Metode Penelitian mahasiswa Universitas Terbuka.",
            },
          },
        ],
      },
    },

    {
      "@context":
        "https://schema.org",

      "@type":
        "WebSite",

      "@id":
        `${siteConfig.url}/#website`,

      url:
        siteConfig.url,

      name:
        siteConfig.brandName,

      alternateName:
        "Jasa Tugas UT",

      description:
        seoDescription,

      inLanguage:
        "id-ID",

      publisher: {
        "@id":
          `${siteConfig.url}/#organization`,
      },
    },
  ];

  return (
    <html
      lang="id"
      className={`${jakarta.variable} scroll-smooth`}
    >
      <body className="text-slate-950 antialiased">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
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
                structuredData,
              ).replace(
                /</g,
                "\\u003c",
              ),
          }}
        />
      </body>
    </html>
  );
}
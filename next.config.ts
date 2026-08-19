import type {
  NextConfig,
} from "next";

const nextConfig:
  NextConfig = {
    poweredByHeader:
      false,

    compress:
      true,

    output:
      "standalone",

    images: {
      formats: [
        "image/avif",
        "image/webp",
      ],

      minimumCacheTTL:
        86_400,
    },

    headers:
      async () => [
        /*
         * Security header
         */
        {
          source:
            "/(.*)",

          headers: [
            {
              key:
                "X-Content-Type-Options",

              value:
                "nosniff",
            },

            {
              key:
                "Referrer-Policy",

              value:
                "strict-origin-when-cross-origin",
            },

            {
              key:
                "Permissions-Policy",

              value:
                "camera=(), microphone=(), geolocation=()",
            },
          ],
        },

        /*
         * Testimonial upload
         * memakai nama file unik,
         * jadi aman dicache lama.
         */
        {
          source:
            "/testimonials/:path*",

          headers: [
            {
              key:
                "Cache-Control",

              value:
                "public, max-age=31536000, immutable",
            },
          ],
        },

        {
          source:
            "/brand/:path*",

          headers: [
            {
              key:
                "Cache-Control",

              value:
                "public, max-age=604800",
            },
          ],
        },

        {
          source:
            "/images/:path*",

          headers: [
            {
              key:
                "Cache-Control",

              value:
                "public, max-age=604800",
            },
          ],
        },
      ],
  };

export default nextConfig;
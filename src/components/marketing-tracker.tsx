"use client";

import {
  useEffect,
} from "react";

type MetaPixelFunction = (
  ...args: unknown[]
) => void;

declare global {
  interface Window {
    fbq?:
      MetaPixelFunction;
  }
}

type Attribution = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  fbclid?: string;
  referrer?: string;
  landingPath?: string;
};

const STORAGE_KEY =
  "solusi_kuliah_ut_attribution";

function clean(
  value:
    | string
    | null
    | undefined,
) {
  const result =
    value?.trim();

  return result || undefined;
}

function readStoredAttribution():
  Attribution {
  try {
    const raw =
      window.sessionStorage.getItem(
        STORAGE_KEY,
      );

    if (!raw) {
      return {};
    }

    const parsed =
      JSON.parse(
        raw,
      ) as Attribution;

    return parsed;
  } catch {
    return {};
  }
}

function captureAttribution():
  Attribution {
  const params =
    new URLSearchParams(
      window.location.search,
    );

  const stored =
    readStoredAttribution();

  const attribution:
    Attribution = {
      utmSource:
        clean(
          params.get(
            "utm_source",
          ),
        ) ??
        stored.utmSource,

      utmMedium:
        clean(
          params.get(
            "utm_medium",
          ),
        ) ??
        stored.utmMedium,

      utmCampaign:
        clean(
          params.get(
            "utm_campaign",
          ),
        ) ??
        stored.utmCampaign,

      utmContent:
        clean(
          params.get(
            "utm_content",
          ),
        ) ??
        stored.utmContent,

      utmTerm:
        clean(
          params.get(
            "utm_term",
          ),
        ) ??
        stored.utmTerm,

      fbclid:
        clean(
          params.get(
            "fbclid",
          ),
        ) ??
        stored.fbclid,

      referrer:
        stored.referrer ??
        clean(
          document.referrer,
        ),

      landingPath:
        stored.landingPath ??
        `${window.location.pathname}${window.location.search}`,
    };

  try {
    window.sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(
        attribution,
      ),
    );
  } catch {
    // Session storage
    // tidak tersedia.
  }

  return attribution;
}

function buildCampaignText(
  attribution:
    Attribution,
) {
  const lines:
    string[] = [];

  if (
    attribution.utmSource
  ) {
    lines.push(
      `Sumber: ${attribution.utmSource}`,
    );
  }

  if (
    attribution.utmMedium
  ) {
    lines.push(
      `Media: ${attribution.utmMedium}`,
    );
  }

  if (
    attribution.utmCampaign
  ) {
    lines.push(
      `Campaign: ${attribution.utmCampaign}`,
    );
  }

  if (
    attribution.utmContent
  ) {
    lines.push(
      `Konten Iklan: ${attribution.utmContent}`,
    );
  }

  return lines;
}

function appendAttributionToWhatsApp(
  href: string,
  attribution:
    Attribution,
) {
  try {
    const url =
      new URL(
        href,
        window.location.origin,
      );

    const campaignLines =
      buildCampaignText(
        attribution,
      );

    if (
      campaignLines.length ===
      0
    ) {
      return url.toString();
    }

    const originalMessage =
      url.searchParams.get(
        "text",
      ) ?? "";

    /*
     * Jangan menambahkan
     * attribution dua kali.
     */
    if (
      originalMessage.includes(
        "Campaign:",
      ) ||
      originalMessage.includes(
        "Konten Iklan:",
      )
    ) {
      return url.toString();
    }

    const campaignBlock =
      [
        "",
        "",
        "---",
        "Informasi Kampanye",
        ...campaignLines,
      ].join(
        "\n",
      );

    url.searchParams.set(
      "text",
      `${originalMessage}${campaignBlock}`,
    );

    return url.toString();
  } catch {
    return href;
  }
}

function getLinkLabel(
  anchor:
    HTMLAnchorElement,
) {
  return (
    anchor.dataset
      .service ||
    anchor.textContent
      ?.trim()
      .replace(
        /\s+/g,
        " ",
      )
      .slice(
        0,
        80,
      ) ||
    "WhatsApp"
  );
}

function trackLead(
  anchor:
    HTMLAnchorElement,
  attribution:
    Attribution,
) {
  if (
    !window.fbq
  ) {
    return;
  }

  const contentName =
    getLinkLabel(
      anchor,
    );

  window.fbq(
    "track",
    "Lead",
    {
      content_name:
        contentName,

      content_category:
        "WhatsApp",

      utm_source:
        attribution.utmSource ??
        "",

      utm_medium:
        attribution.utmMedium ??
        "",

      utm_campaign:
        attribution.utmCampaign ??
        "",

      utm_content:
        attribution.utmContent ??
        "",
    },
  );

  window.fbq(
    "trackCustom",
    "WhatsAppClick",
    {
      button:
        contentName,

      source:
        attribution.utmSource ??
        "website",

      campaign:
        attribution.utmCampaign ??
        "organic",
    },
  );
}

function trackViewContent(
  attribution:
    Attribution,
  attempt = 0,
) {
  if (
    window.fbq
  ) {
    window.fbq(
      "track",
      "ViewContent",
      {
        content_name:
          "Landing Page Solusi Kuliah UT",

        content_category:
          "Landing Page",

        utm_source:
          attribution.utmSource ??
          "",

        utm_campaign:
          attribution.utmCampaign ??
          "",
      },
    );

    return;
  }

  if (
    attempt >= 8
  ) {
    return;
  }

  window.setTimeout(
    () => {
      trackViewContent(
        attribution,
        attempt + 1,
      );
    },
    500,
  );
}

export function MarketingTracker() {
  useEffect(() => {
    const attribution =
      captureAttribution();

    trackViewContent(
      attribution,
    );

    function handleClick(
      event:
        MouseEvent,
    ) {
      const target =
        event.target;

      if (
        !(
          target instanceof
          Element
        )
      ) {
        return;
      }

      const anchor =
        target.closest(
          'a[href*="wa.me/"], a[href*="api.whatsapp.com/"]',
        );

      if (
        !(
          anchor instanceof
          HTMLAnchorElement
        )
      ) {
        return;
      }

      const currentAttribution =
        captureAttribution();

      /*
       * Tambahkan campaign
       * ke pesan WhatsApp.
       */
      const newHref =
        appendAttributionToWhatsApp(
          anchor.href,
          currentAttribution,
        );

      anchor.href =
        newHref;

      trackLead(
        anchor,
        currentAttribution,
      );
    }

    document.addEventListener(
      "click",
      handleClick,
      true,
    );

    return () => {
      document.removeEventListener(
        "click",
        handleClick,
        true,
      );
    };
  }, []);

  return null;
}
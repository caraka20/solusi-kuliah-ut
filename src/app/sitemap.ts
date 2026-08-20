import type {
  MetadataRoute,
} from "next";

import {
  siteConfig,
} from "@/data/site";

import {
  getAllArticles,
} from "@/lib/mdx";

type StaticPage = {
  path:
    string;

  changeFrequency:
    | "daily"
    | "weekly"
    | "monthly";

  priority:
    number;
};

const staticPages:
  StaticPage[] = [
    {
      path:
        "",

      changeFrequency:
        "weekly",

      priority:
        1,
    },

    {
      path:
        "/tuton",

      changeFrequency:
        "weekly",

      priority:
        0.9,
    },

    {
      path:
        "/karil",

      changeFrequency:
        "weekly",

      priority:
        0.9,
    },

    {
      path:
        "/metode-penelitian",

      changeFrequency:
        "weekly",

      priority:
        0.9,
    },

    {
      path:
        "/testimoni",

      changeFrequency:
        "weekly",

      priority:
        0.8,
    },

    {
      path:
        "/contoh-hasil",

      changeFrequency:
        "weekly",

      priority:
        0.8,
    },

    {
      path:
        "/artikel",

      changeFrequency:
        "daily",

      priority:
        0.85,
    },
  ];

function parseValidDate(
  value?:
    string,
):
  | Date
  | undefined {
  if (!value) {
    return undefined;
  }

  const date =
    new Date(
      value,
    );

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return undefined;
  }

  return date;
}

export default function sitemap():
  MetadataRoute.Sitemap {
  const pages:
    MetadataRoute.Sitemap =
    staticPages.map(
      (
        page,
      ) => ({
        url:
          `${siteConfig.url}${page.path}`,

        changeFrequency:
          page.changeFrequency,

        priority:
          page.priority,
      }),
    );

  const articles:
    MetadataRoute.Sitemap =
    getAllArticles({
      activeOnly:
        true,
    }).map(
      ({
        meta,
      }) => {
        const lastModified =
          parseValidDate(
            meta.updatedAt ||
              meta.publishedAt,
          );

        return {
          url:
            `${siteConfig.url}/artikel/${meta.slug}`,

          changeFrequency:
            "monthly",

          priority:
            0.7,

          ...(lastModified
            ? {
                lastModified,
              }
            : {}),
        };
      },
    );

  return [
    ...pages,
    ...articles,
  ];
}
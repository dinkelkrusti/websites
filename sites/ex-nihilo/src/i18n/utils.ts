import { createRoutes } from "@websites/core/i18n";
import type { Lang } from "./ui";

export { BASE, stripBase, withBase } from "@websites/core/base";
export { getLangFromUrl } from "@websites/core/i18n";

/** Pages in navigation order */
export const pages = ["home", "bio", "medien", "kontakt", "konzerte"] as const;
export type PageKey = (typeof pages)[number];

/** Slug map per language */
export const slugMap: Record<Lang, Record<PageKey, string>> = {
  de: {
    home: "",
    bio: "bio",
    medien: "medien",
    kontakt: "kontakt",
    konzerte: "konzerte",
  },
  en: {
    home: "",
    bio: "bio",
    medien: "media",
    kontakt: "contact",
    konzerte: "concerts",
  },
};

export const { localizedPath, pageFromPath, switchLangPath } =
  createRoutes(slugMap);

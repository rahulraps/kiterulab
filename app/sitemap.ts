import type { MetadataRoute } from "next";
import { CHALISA, KAHANI, PLAY, SITE, STORY } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-26";
  const languages = { en: SITE + STORY, hi: SITE + KAHANI, "x-default": SITE + STORY };
  return [
    { url: SITE, lastModified },
    { url: `${SITE}/stories`, lastModified },
    { url: SITE + PLAY, lastModified },
    { url: SITE + CHALISA, lastModified },
    { url: SITE + STORY, lastModified, alternates: { languages } },
    { url: SITE + KAHANI, lastModified, alternates: { languages } },
  ];
}

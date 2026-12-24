import type { MetadataRoute } from "next";
import { KAHANI, PLAY, SITE, STORY } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-25";
  const languages = { en: SITE + STORY, hi: SITE + KAHANI, "x-default": SITE + STORY };
  return [
    { url: SITE, lastModified },
    { url: `${SITE}/stories`, lastModified },
    { url: SITE + PLAY, lastModified },
    { url: SITE + STORY, lastModified, alternates: { languages } },
    { url: SITE + KAHANI, lastModified, alternates: { languages } },
  ];
}

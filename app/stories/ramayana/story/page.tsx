import type { Metadata } from "next";
import StoryText from "../StoryText";
import { KAHANI, OG, SITE, STORY } from "../../../site";

const title = "Ramayana Story in English: All 12 Parts, With Lessons";
const description = "Read the Ramayana story in simple English, from Ravana's boon to the return to Ayodhya, with a lesson from each part. Or play it as a narrated story.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: { canonical: STORY, languages: { en: STORY, hi: KAHANI, "x-default": STORY } },
  openGraph: { title, description, url: STORY, type: "article", locale: "en_US", images: [{ url: OG, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [OG] },
};

export default function Page() {
  return <StoryText l={0} />;
}

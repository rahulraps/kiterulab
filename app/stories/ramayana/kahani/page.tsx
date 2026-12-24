import type { Metadata } from "next";
import StoryText from "../StoryText";
import { KAHANI, OG, SITE, STORY } from "../../../site";

const title = "रामायण की कहानी हिंदी में: पूरी कथा, 12 भागों में";
const description = "श्री राम की पूरी कथा सरल हिंदी में, रावण के वरदान से अयोध्या वापसी तक, हर भाग की सीख के साथ। इसे आवाज़ और दृश्यों में भी अनुभव कीजिए।";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: { canonical: KAHANI, languages: { en: STORY, hi: KAHANI, "x-default": STORY } },
  openGraph: { title, description, url: KAHANI, type: "article", locale: "hi_IN", images: [{ url: OG, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [OG] },
};

export default function Page() {
  return <StoryText l={1} />;
}

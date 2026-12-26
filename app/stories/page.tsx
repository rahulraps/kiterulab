import type { Metadata } from "next";
import Link from "next/link";
import Finder from "../components/Finder";
import Footer from "../components/Footer";
import SoonShelf from "../components/SoonShelf";
import { IMG, part } from "../feelings";
import { CHALISA, KAHANI, OG_HOME, PLAY, SITE, STORY } from "../site";
import styles from "./stories.module.css";

const title = "Free Story Games to Learn and Play | Kiteru Lab";
const description =
  "All the stories on Kiteru Lab, free in Hindi and English. Play or read the Ramayana, and sing the Hanuman Chalisa with its meaning. More are coming.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/stories" },
  openGraph: {
    title,
    description,
    url: "/stories",
    siteName: "Kiteru Lab",
    images: [{ url: OG_HOME, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title, description, images: [OG_HOME] },
};

const PHASES = [
  ["Ravana's boon", "Why Lord Vishnu came to us as Shri Rama"],
  ["The prince and the bow", "Sage Vishvamitra, and Lord Shiva's bow at Mithila"],
  ["Two promises", "Manthara, Kaikeyi, and the night the crown was lost"],
  ["Into the forest", "A father's grief, and Bharata's devotion"],
  ["The golden deer", "Maricha's disguise, and how Mata Sita was taken"],
  ["Friends in exile", "Jatayu, Mata Shabari, Hanuman ji, and Vali's question"],
  ["The leap", "Hanuman ji remembers his strength and finds Mata Sita"],
  ["The bridge", "Vibhishana's choice, the ocean, and Nala's bridge"],
  ["The war of brothers", "Kumbhakarna, Indrajit, and the mountain of herbs"],
  ["The last arrow", "Shri Rama faces Ravana"],
  ["The return", "Mata Sita's courage, the Pushpaka, and the lamps"],
  ["What the city said", "Mata Sita, Lava and Kusha"],
];

const DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE}/stories#page`,
      url: `${SITE}/stories`,
      name: "Stories on Kiteru Lab",
      description,
      inLanguage: ["en", "hi"],
      isPartOf: { "@id": `${SITE}/#site` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ramayana", url: SITE + PLAY },
          { "@type": "ListItem", position: 2, name: "Shri Hanuman Chalisa", url: SITE + CHALISA },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Kiteru Lab", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Stories", item: `${SITE}/stories` },
      ],
    },
  ],
};

export default function StoriesPage() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA) }} />
      <Finder />
      <SoonShelf />
      <section className={styles.phases} id="phases">
        <h2>The Ramayana, in twelve phases</h2>
        <p>Begin at the beginning, or open any phase. Each one leaves you one small thing for your own day.</p>
        <ol>
          {PHASES.map(([name, note], i) => (
            <li key={name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/c${i + 1}.jpg`} alt="" width={640} height={400} loading="lazy" />
              <a href={part(i + 1)}>
                {i + 1}. {name}
              </a>
              <span>{note}</span>
            </li>
          ))}
        </ol>
        <p className={styles.read}>
          Prefer to read? <Link href={STORY}>Read the Ramayana story in English</Link> or{" "}
          <Link href={KAHANI} lang="hi">
            रामायण की कहानी हिंदी में पढ़िए
          </Link>
          .
        </p>
      </section>
      <Footer />
    </main>
  );
}

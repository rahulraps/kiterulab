import story from "./story.json";
import { KAHANI, OG, PLAY, SITE, STORY } from "../../site";
import { wash } from "../../feelings";
import Header from "../../components/Header";
import Wash from "../../components/Wash";
import styles from "./story.module.css";

type Pair = [string, string];
type Block = { by?: string[]; p?: string[]; ask?: string[]; you?: string[]; opts?: string[][][] };

const COPY = {
  h1: ["The Ramayana story, in twelve parts", "रामायण की कहानी, बारह भागों में"],
  lead: [
    "The Ramayana is the story of Shri Rama, prince of Ayodhya. He gives up his throne to keep his father's word, lives in the forest for fourteen years with Mata Sita and Lakshmana, and crosses the ocean to bring Mata Sita home from Ravana's Lanka.",
    "रामायण अयोध्या के राजकुमार श्री राम की कथा है। पिता के वचन के लिए वे राज्य छोड़ देते हैं, माता सीता और लक्ष्मण के साथ चौदह वर्ष वन में रहते हैं, और माता सीता को रावण की लंका से वापस लाने के लिए समुद्र पार करते हैं।",
  ],
  about: [
    "This is our own short retelling, based on Sage Valmiki's Ramayana. You can read it here, or play it as a narrated story, where you stand in the scene and make the choices yourself.",
    "यह महर्षि वाल्मीकि की रामायण पर आधारित हमारी अपनी संक्षिप्त कथा है। इसे यहाँ पढ़िए, या इसे आवाज़ और दृश्यों के साथ अनुभव कीजिए, जहाँ निर्णय आप स्वयं लेते हैं।",
  ],
  play: ["Play the Ramayana", "रामायण का अनुभव कीजिए"],
  other: ["हिंदी में पढ़िए", "Read in English"],
  parts: ["The twelve parts", "बारह भाग"],
  step: ["Play this part", "यह भाग अनुभव कीजिए"],
  today: ["Today:", "आज:"],
  faq: ["Questions people ask", "अक्सर पूछे जाने वाले प्रश्न"],
  crumbs: ["Stories", "कथाएँ"],
  src: [
    "Based on Valmiki's Ramayana, using M. N. Dutt's public-domain translation. Where a loved moment comes from another telling, such as Mata Shabari's berries or the little squirrel, we say so.",
    "महर्षि वाल्मीकि की रामायण पर आधारित, एम. एन. दत्त के सार्वजनिक अनुवाद की सहायता से। माता शबरी के बेर या नन्ही गिलहरी जैसे प्रसंग लोक-परंपरा से हैं, और हमने यह बताया है।",
  ],
} satisfies Record<string, Pair>;

const FAQ: [Pair, Pair][] = [
  [
    ["Can I play the Ramayana online for free?", "क्या मैं रामायण को ऑनलाइन निःशुल्क अनुभव कर सकता हूँ?"],
    [
      "Yes. It opens in your browser on a phone or a computer. There is nothing to download and no account to make.",
      "हाँ। यह फ़ोन या कंप्यूटर के ब्राउज़र में खुलती है। न कुछ डाउनलोड करना है, न खाता बनाना है।",
    ],
  ],
  [
    ["How do you play it?", "इसे कैसे खेलते हैं?"],
    [
      "A storyteller speaks while you move through each place. At certain moments you decide: you answer the sage as King Dasharatha, draw Lord Shiva's bow, lay the stones of the bridge, or put out the ten fires.",
      "सूत्रधार कथा सुनाते हैं, और आप हर स्थान से होकर गुज़रते हैं। कुछ क्षणों में निर्णय आपका होता है: महाराज दशरथ बनकर महर्षि को उत्तर देना, शिव जी का धनुष चढ़ाना, सेतु की शिलाएँ रखना, या दस अग्नियाँ शांत करना।",
    ],
  ],
  [
    ["How long does the whole story take?", "पूरी कथा में कितना समय लगता है?"],
    [
      "About half an hour. Each of the twelve parts takes two to three minutes, and you can stop and return to any part.",
      "लगभग आधा घंटा। बारह में से हर भाग दो से तीन मिनट का है, और आप कभी भी रुककर किसी भी भाग पर लौट सकते हैं।",
    ],
  ],
  [
    ["Which languages is it in?", "यह किन भाषाओं में है?"],
    [
      "English and Hindi, both spoken and written. You can switch at any time.",
      "हिंदी और अंग्रेज़ी में, बोली हुई और लिखी हुई दोनों। आप कभी भी भाषा बदल सकते हैं।",
    ],
  ],
  [
    ["Who wrote the Ramayana?", "रामायण किसने लिखी?"],
    [
      "By tradition, Sage Valmiki composed it in Sanskrit, in seven books called kandas. Goswami Tulsidas later told the story in Awadhi as the Ramcharitmanas.",
      "परंपरा के अनुसार, महर्षि वाल्मीकि ने इसे संस्कृत में, सात कांडों में रचा। बाद में गोस्वामी तुलसीदास जी ने अवधी में रामचरितमानस के रूप में यह कथा कही।",
    ],
  ],
];

export default function StoryText({ l }: { l: 0 | 1 }) {
  const url = SITE + (l ? KAHANI : STORY);
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: COPY.h1[l],
      description: COPY.lead[l],
      inLanguage: l ? "hi" : "en",
      image: SITE + OG,
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "Kiteru Lab", url: SITE },
      publisher: { "@type": "Organization", name: "Kiteru Lab", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COPY.crumbs[l], item: `${SITE}/stories` },
        { "@type": "ListItem", position: 2, name: l ? "रामायण" : "Ramayana", item: SITE + PLAY },
        { "@type": "ListItem", position: 3, name: COPY.h1[l], item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({
        "@type": "Question",
        name: q[l],
        acceptedAnswer: { "@type": "Answer", text: a[l] },
      })),
    },
  ];
  return (
    <main className={styles.page} lang={l ? "hi" : "en"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <div className={styles.top}>
        <div className={styles.back}>
          <Wash index={0} />
        </div>
        <Header>
          <a href={l ? STORY : KAHANI} lang={l ? "en" : "hi"} hrefLang={l ? "en" : "hi"}>
            {COPY.other[l]}
          </a>
        </Header>
        <header className={styles.hero}>
          <h1>{COPY.h1[l]}</h1>
          <p>{COPY.lead[l]}</p>
          <p>{COPY.about[l]}</p>
          <a className={styles.go} href={PLAY}>
            {COPY.play[l]}
          </a>
        </header>
      </div>
      <section className={styles.toc}>
        <h2>{COPY.parts[l]}</h2>
        <ol>
          {story.map((s) => (
            <li key={s.n}>
              <a href={`#part-${s.n}`}>{s.title[l]}</a>
              <span>{s.note[l]}</span>
            </li>
          ))}
        </ol>
      </section>
      {story.map((s) => (
        <article key={s.n} id={`part-${s.n}`} className={styles.part}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/stories/ramayana/img/c${s.n}.jpg`}
            width={640}
            height={400}
            loading="lazy"
            alt={`${s.title[l]}: ${s.note[l]}`}
          />
          <div>
            <h2>
              {s.n}. {s.title[l]}
            </h2>
            {(s.blocks as Block[]).map((b, i) =>
              b.p ? (
                <p key={i}>
                  {b.by && <b>{b.by[l]}: </b>}
                  {b.p[l]}
                </p>
              ) : (
                <div key={i} className={styles.ask}>
                  <h3>{b.ask![l]}</h3>
                  <p>{b.you![l]}</p>
                  <dl>
                    {b.opts!.map(([k, v], x) => (
                      <div key={x}>
                        <dt>{k[l]}</dt>
                        <dd>{v[l]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ),
            )}
            <div className={styles.lesson} style={{ backgroundImage: wash(s.n % 5) }}>
              <b>{s.q[l]}</b>
              <p>{s.p[l]}</p>
              <p>
                <b>{COPY.today[l]}</b> {s.a[l]}
              </p>
            </div>
            <a className={styles.step} href={s.n > 1 ? `${PLAY}#phase-${s.n}` : PLAY}>
              {COPY.step[l]}
            </a>
          </div>
        </article>
      ))}
      <section className={styles.faq}>
        <h2>{COPY.faq[l]}</h2>
        {FAQ.map(([q, a]) => (
          <div key={q[0]}>
            <h3>{q[l]}</h3>
            <p>{a[l]}</p>
          </div>
        ))}
      </section>
      <footer className={styles.foot}>
        <a className={styles.go} href={PLAY}>
          {COPY.play[l]}
        </a>
        <p>{COPY.src[l]}</p>
      </footer>
    </main>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Mark, Wordmark } from "../../components/Logo";
import Wash from "../../components/Wash";
import { CUES, VERSES } from "./verses";
import styles from "./chalisa.module.css";

const DIR = "/stories/hanuman-chalisa";
const CHAUPAIS = 40;
const LATA = "D8hF5uSP3u8";

const clockTime = () => performance.now();

type Lang = "en" | "hi";
type Avatar = "hriday" | "sanjeevani" | "bal" | "dhyan";
type Place = "ghat" | "lake";
type Voice = "vijay" | "sandeep" | "lata" | "quiet";
type Two = [string, string];

/** Where the figure sits in its 908 x 1211 picture: top, feet, centre. `size` keeps the four at a natural scale. */
const AVATARS: { id: Avatar; name: Two; note: Two; colour: string; dark: boolean; box: [number, number, number]; size: number; wide: number }[] = [
  { id: "hriday", name: ["Hriday", "हृदय"], note: ["Shri Rama and Mata Sita in his heart", "हृदय में श्री राम और माता सीता"], colour: "#7a1b2e", dark: true, box: [66, 1145, 454], size: 1, wide: 0.77 },
  { id: "sanjeevani", name: ["Sanjeevani", "संजीवनी"], note: ["Flying with the mountain of herbs", "संजीवनी पर्वत लेकर उड़ते हुए"], colour: "#18305f", dark: true, box: [84, 1109, 466], size: 0.97, wide: 0.8 },
  { id: "bal", name: ["Bal Hanuman", "बाल हनुमान"], note: ["Little Hanuman ji and the sun", "नन्हे हनुमान जी और सूर्य"], colour: "#7cc4c6", dark: false, box: [73, 1098, 430], size: 0.93, wide: 0.66 },
  { id: "dhyan", name: ["Dhyan", "ध्यान"], note: ["Sitting quietly in meditation", "शांत ध्यान में बैठे हुए"], colour: "#e9d3c6", dark: false, box: [154, 1110, 460], size: 0.84, wide: 0.86 },
];

const PLACES: { id: Place; name: Two; note: Two; at: Two }[] = [
  { id: "ghat", name: ["Kirtan at the ghat", "घाट पर कीर्तन"], note: ["Blue dusk, the Ganga and floating diyas", "नीली साँझ, गंगा जी और तैरते दीये"], at: ["at the ghat", "घाट पर"] },
  { id: "lake", name: ["Morning dhyan", "प्रातः ध्यान"], note: ["A quiet Himalayan lake at sunrise", "सूर्योदय में शांत हिमालयी झील"], at: ["at the lake", "झील पर"] },
];

const VOICES: { id: Voice; name: Two; note: Two; more: Two; credit: Two; link?: string; licence?: string }[] = [
  {
    id: "vijay",
    name: ["Vijay Soni", "विजय सोनी"],
    note: ["The whole Chalisa with music, 9 min 40 sec", "संगीत के साथ पूरी चालीसा, 9 मिनट 40 सेकंड"],
    more: ["JMD Rajasthani", "JMD राजस्थानी"],
    credit: ["Sung by Vijay Soni, JMD Rajasthani", "स्वर: विजय सोनी, JMD राजस्थानी"],
    link: "https://www.youtube.com/watch?v=letkfRNuEs0",
    licence: "https://creativecommons.org/licenses/by/3.0/",
  },
  {
    id: "lata",
    name: ["Lata Mangeshkar", "लता मंगेशकर"],
    note: ["The whole Chalisa, 11 min 35 sec", "पूरी चालीसा, 11 मिनट 35 सेकंड"],
    more: ["Plays from T-Series on YouTube", "यूट्यूब पर टी-सीरीज़ से"],
    credit: ["Sung by Lata Mangeshkar, played from T-Series on YouTube", "स्वर: लता मंगेशकर, यूट्यूब पर टी-सीरीज़ से"],
    link: `https://www.youtube.com/watch?v=${LATA}`,
  },
  {
    id: "sandeep",
    name: ["Sandeep Khurana", "संदीप खुराना"],
    note: ["The first 17 chaupais, 2 min 25 sec", "पहली 17 चौपाइयाँ, 2 मिनट 25 सेकंड"],
    more: ["A short recitation", "छोटा पाठ"],
    credit: ["Recited by Sandeep Khurana", "पाठ: संदीप खुराना"],
    link: "https://en.wikipedia.org/wiki/File:Shri_Hanuman_Chalisa_Harmony_Voices.ogg",
    licence: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    id: "quiet",
    name: ["No voice", "बिना आवाज़"],
    note: ["Read it quietly at your own pace", "अपनी गति से शांत पाठ कीजिए"],
    more: ["With a soft tanpura", "मधुर तानपूरे के साथ"],
    credit: ["A soft tanpura", "मधुर तानपूरा"],
  },
];
const FILE: Record<Voice, string> = { vijay: "vijay-soni", sandeep: "sandeep-khurana", quiet: "tanpura", lata: "" };

const TEXT = {
  avatar: ["Avatar", "स्वरूप"],
  place: ["Place", "स्थान"],
  voice: ["Voice", "स्वर"],
  chooseAvatar: ["Choose Hanuman ji's avatar", "हनुमान जी का स्वरूप चुनिए"],
  choosePlace: ["Choose the place", "स्थान चुनिए"],
  chooseVoice: ["Choose the voice", "स्वर चुनिए"],
  toPlace: ["Next: the place", "आगे: स्थान"],
  toVoice: ["Next: the voice", "आगे: स्वर"],
  begin: ["Begin the Chalisa", "चालीसा आरंभ कीजिए"],
  back: ["Back", "पीछे"],
  change: ["Change", "बदलिए"],
  replay: ["Replay", "फिर से"],
  read: ["Read", "पढ़िए"],
  close: ["Back to Hanuman ji", "हनुमान जी के पास"],
  prev: ["Previous", "पिछला"],
  next: ["Next", "अगला"],
  play: ["Play", "चलाइए"],
  pause: ["Pause", "रोकिए"],
  hear: ["Hear a little of", "थोड़ा सुनिए:"],
  stop: ["Stop", "रोकिए"],
  opening: ["Opening prayer", "मंगलाचरण"],
  doha: ["Doha", "दोहा"],
  lit: ["diyas lit", "दीये जले"],
  over: ["Jai Shri Ram.", "जय श्री राम।"],
  allLit: ["All forty diyas are lit.", "चालीसों दीये जल गए।"],
  shortOver: ["This short recitation ends here.", "यह छोटा पाठ यहीं पूरा होता है।"],
  stay: ["May Hanuman ji stay with you today.", "हनुमान जी आज आपके साथ रहें।"],
  whole: ["Hear the whole Chalisa", "पूरी चालीसा सुनिए"],
  other: ["Change avatar, place or voice", "स्वरूप, स्थान या स्वर बदलिए"],
  send: ["Send to family", "परिवार को भेजिए"],
  copied: ["Link copied", "लिंक कॉपी हो गया"],
  hindi: ["Hindi", "हिंदी"],
  roman: ["Roman letters", "रोमन अक्षर"],
  meaning: ["Meaning", "अर्थ"],
  bigger: ["Bigger text", "बड़े अक्षर"],
  smaller: ["Smaller text", "छोटे अक्षर"],
  noVideo: ["This video isn't playing here. Please choose another voice.", "यह वीडियो यहाँ नहीं चल रहा। कृपया दूसरा स्वर चुनिए।"],
} satisfies Record<string, string[]>;

const ICONS: Record<string, ReactNode> = {
  replay: <path d="M5 13a8 8 0 1 0 3-6.2M8.5 2v5h5" />,
  prev: <path d="M20 5 10 13l10 8zM6 5v16" fill="currentColor" />,
  next: <path d="m6 5 10 8-10 8zM20 5v16" fill="currentColor" />,
  play: <path d="m8 4 14 9-14 9z" fill="currentColor" />,
  pause: <path d="M8.5 5v16M17.5 5v16" strokeWidth="5" />,
  read: <path d="M13 6c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM13 6v15" />,
  check: <path d="m5 14 5 5L21 7" strokeWidth="3" />,
  send: <path d="M13 16V3M8 8l5-5 5 5M5 13v9h16v-9" />,
};
function Icon({ name }: { name: string }) {
  return (
    <svg className={styles.icon} viewBox="0 0 26 26" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

/** Hanuman ji himself, with the motion that belongs to each avatar. */
/* How wide he is for his height, so the room around him can work out his size. */
const wide = (id: Avatar) => ({ "--wide": AVATARS.find((x) => x.id === id)!.wide }) as CSSProperties;

function Figure({ id, lively = false }: { id: Avatar; lively?: boolean }) {
  const a = AVATARS.find((x) => x.id === id)!;
  const [top, foot, centre] = a.box;
  const vars = { "--k": 1211 / (foot - top), "--under": (1211 - foot) / 1211, "--c": centre / 908, "--size": a.size } as CSSProperties;
  const at = (x: number, y: number): CSSProperties => ({ left: `${(x / 908) * 100}%`, top: `${(y / 1211) * 100}%` });
  return (
    <div className={styles.him} style={vars} data-id={id}>
      <div className={styles.motion}>
        {id === "bal" && <i className={styles.sun} style={at(640, 193)} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${DIR}/img/${id}.webp`} alt="" width={908} height={1211} draggable={false} />
        {lively && id === "hriday" && [0, 1].map((i) => <i key={i} className={styles.beat} style={{ ...at(455, 620), animationDelay: `${i * 1.5}s` }} />)}
        {lively &&
          id === "sanjeevani" &&
          [[590, 190], [650, 250], [700, 160], [760, 230], [820, 290], [570, 300], [850, 200], [720, 300]].map(([x, y], i) => (
            <i key={x} className={styles.spark} style={{ ...at(x, y), animationDelay: `${i * 0.33}s`, animationDuration: `${1.7 + (i % 4) * 0.4}s` }} />
          ))}
      </div>
    </div>
  );
}

function Scene({ avatar, place, small = false }: { avatar: Avatar; place: Place; small?: boolean }) {
  return (
    <div className={styles.scene} data-place={place} data-small={small || undefined} style={wide(avatar)} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.back} src={`${DIR}/img/${place}${small ? "-s" : ""}.webp`} alt="" width={1920} height={1080} />
      {place === "ghat" ? (
        <div className={styles.diyas}>
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} viewBox="0 0 34 40">
              <circle cx="17" cy="13" r="15" fill="#ff9a2e" opacity=".35" />
              <path d="M17 1c5 8 7 11 7 15a7 7 0 0 1-14 0c0-4 2-7 7-15z" fill="#ffd98a" />
              <path d="M3 26h28c-1 8-7 12-14 12S4 34 3 26z" fill="#9c5a2c" />
            </svg>
          ))}
        </div>
      ) : (
        <div className={styles.mist} />
      )}
      <div className={styles.spot}>
        <i className={styles.halo} />
        {(place === "lake" || avatar === "dhyan") && [0, 1, 2].map((i) => <i key={i} className={styles.breath} style={{ animationDelay: `${i * 2.33}s` }} />)}
        {(avatar === "hriday" || avatar === "dhyan") && <i className={styles.shadow} />}
        <Figure key={avatar} id={avatar} lively />
      </div>
    </div>
  );
}

/* The parts of YouTube's own player that we use. */
type Player = { playVideo(): void; pauseVideo(): void; seekTo(s: number, ahead: boolean): void; getCurrentTime(): number; getPlayerState(): number; destroy(): void };
type YouTube = { Player: new (el: HTMLElement, o: object) => Player };
declare global {
  interface Window {
    YT?: YouTube;
    onYouTubeIframeAPIReady?: () => void;
  }
}
let loading: Promise<YouTube> | null = null;
const youTube = () =>
  (loading ??= new Promise((done, fail) => {
    if (window.YT?.Player) return done(window.YT);
    window.onYouTubeIframeAPIReady = () => done(window.YT!);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => {
      loading = null;
      fail(new Error("YouTube did not load"));
    };
    document.head.append(s);
  }));

export default function Chalisa() {
  const [lang, setLang] = useState<Lang>("en");
  const [step, setStep] = useState(0); // 0 avatar, 1 place, 2 voice, 3 the Chalisa
  const [avatar, setAvatar] = useState<Avatar>("hriday");
  const [place, setPlace] = useState<Place>("ghat");
  const [voice, setVoice] = useState<Voice>("vijay");
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [reading, setReading] = useState(false);
  const [sample, setSample] = useState<Voice | null>(null);
  const [show, setShow] = useState({ hi: true, ro: false, m: true, big: 0 });
  const [copied, setCopied] = useState(false);
  const [broken, setBroken] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const clock = useRef({ at: 0, since: 0, on: false }); // for quiet reading, which has no recording to follow
  const list = useRef<HTMLOListElement>(null);
  const sampleEnd = useRef(0);

  const t = (k: keyof typeof TEXT) => TEXT[k][lang === "hi" ? 1 : 0];
  const say = (x: Two) => x[lang === "hi" ? 1 : 0];
  const cues = CUES[voice];
  const v = VOICES.find((x) => x.id === voice)!;

  const load = useCallback((id: Voice) => {
    const el = audio.current;
    if (!el || !FILE[id]) return el;
    const src = `${DIR}/audio/${FILE[id]}.mp3`;
    if (!el.src.endsWith(src)) el.src = src;
    el.loop = id === "quiet";
    return el;
  }, []);

  const now = useCallback(() => {
    if (voice === "lata") return player.current?.getCurrentTime?.() ?? 0;
    if (voice === "quiet") return clock.current.at + (clock.current.on ? (clockTime() - clock.current.since) / 1000 : 0);
    return audio.current?.currentTime ?? 0;
  }, [voice]);

  const stop = useCallback(() => {
    audio.current?.pause();
    player.current?.pauseVideo?.();
    clock.current = { at: now(), since: 0, on: false };
    setPlaying(false);
    setSample(null);
  }, [now]);

  const start = useCallback(
    (from?: number) => {
      setEnded(false);
      if (voice === "lata") {
        if (from !== undefined) player.current?.seekTo?.(from, true);
        player.current?.playVideo?.();
      } else {
        const el = load(voice);
        if (!el) return;
        if (voice === "quiet") clock.current = { at: from ?? now(), since: clockTime(), on: true };
        else if (from !== undefined) el.currentTime = from;
        el.play().catch(() => setPlaying(false));
        setPlaying(true);
      }
      if (from !== undefined) setTime(from);
    },
    [voice, load, now],
  );

  const finish = useCallback(() => {
    stop();
    setEnded(true);
    setReading(false);
  }, [stop]);

  /* Follow the recording. */
  useEffect(() => {
    if (step !== 3 || !playing) return;
    const last = CUES[voice][CUES[voice].length - 1][2];
    const id = setInterval(() => {
      const s = now();
      setTime(s);
      if (voice === "quiet" && s >= last) finish();
    }, 120);
    return () => clearInterval(id);
  }, [step, playing, voice, now, finish]);

  /* Lata ji's version is T-Series' own video, in YouTube's own player. It stays in view the whole time. */
  useEffect(() => {
    if (step !== 3 || voice !== "lata" || !screen.current) return;
    let gone = false;
    let made: Player | null = null;
    let late = 0;
    const spot = document.createElement("div");
    screen.current.append(spot);
    youTube()
      .then((yt) => {
        if (gone) return;
        made = new yt.Player(spot, {
          videoId: LATA,
          width: "100%",
          height: "100%",
          playerVars: { playsinline: 1, rel: 0, origin: location.origin },
          events: {
            onReady: () => {
              if (gone) return;
              player.current = made;
              made?.playVideo();
            },
            onStateChange: (e: { data: number }) => {
              if (e.data === 1) {
                clearTimeout(late);
                setBroken(false);
                setPlaying(true);
                setEnded(false);
              }
              if (e.data === 2) setPlaying(false);
              if (e.data === 0) {
                setPlaying(false);
                setEnded(true);
              }
            },
            // YouTube sometimes reports an error and then plays, so give it a moment.
            onError: () => {
              clearTimeout(late);
              late = window.setTimeout(() => {
                if (made?.getPlayerState?.() === 1) return;
                setPlaying(false);
                setBroken(true);
              }, 3000);
            },
          },
        });
      })
      .catch(() => !gone && setBroken(true));
    const box = screen.current;
    return () => {
      gone = true;
      clearTimeout(late);
      player.current = null;
      made?.destroy?.();
      box.replaceChildren();
    };
  }, [step, voice]);

  /* Which line are we on? In the music between verses, the next one waits on screen. */
  let cue = -1;
  for (let i = 0; i < cues.length && cues[i][1] <= time + 0.05; i++) cue = i;
  const over = cue >= 0 && time > cues[cue][2] + 0.6;
  const waiting = cue < 0 || (over && cue < cues.length - 1);
  const shown = cue < 0 ? 0 : waiting ? cue + 1 : cue;
  const verse = VERSES[cues[shown][0]];
  const lit = cue < 0 ? 0 : Math.max(...cues.slice(0, cue + 1).map((c) => VERSES[c[0]].n));

  let line = -1;
  let word = -1;
  if (!waiting && voice !== "quiet") {
    const [, from, to] = cues[shown];
    const p = Math.min(0.999, Math.max(0, (time - from) / (to - from))) * 2;
    line = Math.min(1, Math.floor(p));
    const beats = verse.w[line];
    let left = (p - line) * beats.reduce((a, b) => a + b, 0);
    word = 0;
    while (word < beats.length - 1 && left >= beats[word]) left -= beats[word++];
  }

  const jump = (i: number) => (playing ? start(cues[i][1]) : seek(cues[i][1]));
  const seek = (s: number) => {
    setEnded(false);
    if (voice === "lata") player.current?.seekTo?.(s, true);
    else if (voice === "quiet") clock.current.at = s;
    else {
      const el = load(voice);
      if (el) el.currentTime = s;
    }
    setTime(s);
  };

  /* Keep the line being sung in the middle of the reading page. */
  useEffect(() => {
    const box = list.current;
    const row = box?.children[cues[shown][0]] as HTMLElement | undefined;
    if (!reading || !box || !row) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top: row.offsetTop - box.clientHeight / 2 + row.offsetHeight / 2, behavior: still ? "auto" : "smooth" });
  }, [reading, shown, cues]);

  const go = (n: number) => {
    stop();
    setReading(false);
    setEnded(false);
    setStep(n);
    root.current?.scrollIntoView({ block: "start" });
  };
  const begin = (as: Voice = voice) => {
    audio.current?.pause();
    setSample(null);
    setBroken(false);
    setTime(0);
    setEnded(false);
    setVoice(as);
    setReading(as === "quiet");
    setStep(3);
    root.current?.scrollIntoView({ block: "start" });
    if (as === "lata") return;
    const el = load(as);
    if (!el) return;
    el.currentTime = 0;
    clock.current = { at: 0, since: clockTime(), on: true };
    el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const taste = (id: Voice) => {
    if (sample === id) return stop();
    setVoice(id);
    const el = load(id);
    if (!el) return;
    const from = id === "quiet" ? 0 : CUES[id][id === "vijay" ? 2 : 0][1];
    sampleEnd.current = from + 12;
    el.currentTime = from;
    el.play().then(() => setSample(id)).catch(() => setSample(null));
  };
  const share = async () => {
    const url = `${location.origin}${DIR}`;
    try {
      if (navigator.share) await navigator.share({ title: say(["Shri Hanuman Chalisa", "श्री हनुमान चालीसा"]), url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {
      /* The person closed the share sheet. */
    }
  };

  const steps = [t("avatar"), t("place"), t("voice")];
  const bar = (
    <div className={styles.bar} role="group" aria-label={say(["Player", "प्लेयर"])}>
      <button type="button" className={styles.soft} onClick={() => start(0)}>
        <Icon name="replay" />
        <span>{t("replay")}</span>
      </button>
      <button type="button" aria-label={t("prev")} onClick={() => jump(Math.max(0, shown - 1))}>
        <Icon name="prev" />
      </button>
      <button type="button" className={styles.main} aria-label={playing ? t("pause") : t("play")} onClick={() => (playing ? stop() : start())}>
        <Icon name={playing ? "pause" : "play"} />
      </button>
      <button type="button" aria-label={t("next")} onClick={() => (shown < cues.length - 1 ? jump(shown + 1) : finish())}>
        <Icon name="next" />
      </button>
      <button type="button" className={styles.soft} onClick={() => setReading(true)}>
        <Icon name="read" />
        <span>{t("read")}</span>
      </button>
    </div>
  );
  const label = cue < 0 && voice === "vijay" ? t("opening") : verse.n ? say([`Chaupai ${verse.n} of 40`, `चौपाई ${verse.n} / 40`]) : t("doha");

  return (
    <div ref={root} className={styles.app} data-place={step === 3 ? place : undefined} data-reading={reading || undefined} data-voice={voice} lang={lang}>
      <audio
        ref={audio}
        preload="none"
        onEnded={() => {
          if (step === 3) finish();
          else setSample(null);
        }}
        onPause={(e) => {
          if (step === 3 && voice !== "lata" && !e.currentTarget.ended) {
            clock.current = { at: now(), since: 0, on: false };
            setPlaying(false);
          }
        }}
        onPlay={() => step === 3 && setPlaying(true)}
        onTimeUpdate={(e) => {
          if (sample && e.currentTarget.currentTime > sampleEnd.current) stop();
        }}
      />
      {step < 3 ? (
        <div className={styles.wash}>
          <Wash index={0} />
        </div>
      ) : (
        <Scene avatar={avatar} place={place} />
      )}

      <header className={styles.top}>
        <Link href="/" className={styles.brand}>
          <Mark size={36} />
          <Wordmark height={19} />
        </Link>
        <div>
          {step < 3 ? (
            <nav className={styles.steps} aria-label={say(["Steps", "चरण"])}>
              {steps.map((s, i) => (
                <button key={s} type="button" aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>
                  <span>{i + 1}.</span> {s}
                </button>
              ))}
            </nav>
          ) : (
            <button type="button" className={styles.chip} onClick={() => go(0)}>
              {t("change")}
            </button>
          )}
          <button type="button" className={styles.chip} lang={lang === "hi" ? "en" : "hi"} onClick={() => setLang(lang === "hi" ? "en" : "hi")}>
            {lang === "hi" ? "English" : "हिंदी"}
          </button>
        </div>
      </header>

      {step < 3 && (
        <div className={styles.pick}>
          <h2>{[t("chooseAvatar"), t("choosePlace"), t("chooseVoice")][step]}</h2>
          {step === 0 && (
            <div className={styles.avatars}>
              {AVATARS.map((a) => (
                <button key={a.id} type="button" aria-pressed={a.id === avatar} data-dark={a.dark || undefined} style={{ background: a.colour }} onClick={() => setAvatar(a.id)}>
                  <span className={styles.stand} style={wide(a.id)}>
                    <Figure id={a.id} />
                  </span>
                  <b>{say(a.name)}</b>
                  <span>{say(a.note)}</span>
                  <i>
                    <Icon name="check" />
                  </i>
                </button>
              ))}
            </div>
          )}
          {step === 1 && (
            <div className={styles.places}>
              {PLACES.map((p) => (
                <button key={p.id} type="button" aria-pressed={p.id === place} onClick={() => setPlace(p.id)}>
                  <span className={styles.window}>
                    <Scene avatar={avatar} place={p.id} small />
                  </span>
                  <b>{say(p.name)}</b>
                  <span>{say(p.note)}</span>
                  <i>
                    <Icon name="check" />
                  </i>
                </button>
              ))}
            </div>
          )}
          {step === 2 && (
            <div className={styles.voices}>
              <ul>
                {VOICES.map((x) => (
                  <li key={x.id} data-on={x.id === voice || undefined}>
                    {x.id === "lata" ? (
                      <span className={styles.taste} aria-hidden="true">
                        <svg viewBox="0 0 40 40">
                          <path d="M8 30c4 4 20 4 24 0-2-3-3-7-3-12a9 9 0 0 0-18 0c0 5-1 9-3 12zM20 5v4M16 35a4 4 0 0 0 8 0" />
                        </svg>
                      </span>
                    ) : (
                      <button type="button" className={styles.taste} aria-label={sample === x.id ? t("stop") : `${t("hear")} ${say(x.name)}`} onClick={() => taste(x.id)}>
                        <Icon name={sample === x.id ? "pause" : "play"} />
                      </button>
                    )}
                    <button
                      type="button"
                      className={styles.voice}
                      aria-pressed={x.id === voice}
                      onClick={() => {
                        if (sample && sample !== x.id) stop();
                        setVoice(x.id);
                      }}
                    >
                      <b>{say(x.name)}</b>
                      <span>{say(x.note)}</span>
                      <small>{say(x.more)}</small>
                      <i>
                        <Icon name="check" />
                      </i>
                    </button>
                  </li>
                ))}
              </ul>
              <div className={styles.preview}>
                <span className={styles.window}>
                  <Scene avatar={avatar} place={place} small />
                </span>
                <p>
                  {say(AVATARS.find((a) => a.id === avatar)!.name)}, {say(PLACES.find((p) => p.id === place)!.at)}
                </p>
              </div>
            </div>
          )}
          <div className={styles.nav}>
            {step > 0 && (
              <button type="button" className={styles.white} onClick={() => go(step - 1)}>
                {t("back")}
              </button>
            )}
            <button type="button" className={styles.black} onClick={() => (step === 2 ? begin() : go(step + 1))}>
              {step === 2 && <Icon name="play" />}
              {[t("toPlace"), t("toVoice"), t("begin")][step]}
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className={styles.words}>
          {voice === "lata" && (
            <figure className={styles.shrine} data-off={ended || undefined}>
              <svg className={styles.crest} viewBox="0 0 220 44" aria-hidden="true">
                <path d="M2 43c44 0 56-9 70-22 10-9 20-12 26-12 4 0 6-3 12-8 6 5 8 8 12 8 6 0 16 3 26 12 14 13 26 22 70 22z" />
                <path d="M110 13c5 6 8 10 8 15a8 8 0 0 1-16 0c0-5 3-9 8-15zM86 34c-8-1-14-4-19-9M134 34c8-1 14-4 19-9" />
              </svg>
              <div className={styles.gold}>
                {[0, 1, 2, 3].map((i) => (
                  <svg key={i} className={styles.corner} viewBox="0 0 40 40" aria-hidden="true">
                    <path d="M4 36V14C4 8 8 4 14 4h22M11 36V20c0-5 4-9 9-9h16M20 20c0-5 3-8 8-8 0 5-3 8-8 8zM20 20c-5 0-8 3-8 8 5 0 8-3 8-8z" />
                  </svg>
                ))}
                <div ref={screen} className={styles.screen} />
                {broken && <p>{t("noVideo")}</p>}
              </div>
              <figcaption>
                <b>{say(["Lata Mangeshkar", "लता मंगेशकर"])}</b>
                <span>{say(["T-Series Bhakti Sagar", "टी-सीरीज़ भक्ति सागर"])}</span>
              </figcaption>
            </figure>
          )}
          {ended ? (
            <div className={styles.end}>
              <h2>
                {t("over")}
                <br />
                {voice === "sandeep" ? t("shortOver") : t("allLit")}
              </h2>
              <p>{t("stay")}</p>
              <div>
                <button type="button" className={styles.white} onClick={() => start(0)}>
                  <Icon name="replay" />
                  {t("replay")}
                </button>
                {voice === "sandeep" && (
                  <button type="button" className={styles.glass} onClick={() => begin("vijay")}>
                    <Icon name="play" />
                    {t("whole")}
                  </button>
                )}
                <button type="button" className={styles.glass} onClick={() => go(0)}>
                  {t("other")}
                </button>
                <button type="button" className={styles.glass} onClick={() => setReading(true)}>
                  <Icon name="read" />
                  {t("read")}
                </button>
                <button type="button" className={styles.glass} onClick={share}>
                  <Icon name="send" />
                  <span aria-live="polite">{copied ? t("copied") : t("send")}</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.verse} data-waiting={waiting || undefined}>
                <p className={styles.count}>{label}</p>
                <div className={styles.lines} data-doha={verse.n ? undefined : ""} lang="hi">
                  {verse.hi.map((l, i) => (
                    <p key={l}>
                      {l.split(" ").map((w, j) => (
                        <span key={j} data-now={(i === line && j === word) || undefined}>
                          {w}{" "}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>
                <p className={styles.meaning}>{lang === "hi" ? verse.hm : verse.en}</p>
                <div className={styles.forty} role="img" aria-label={`${lit} / ${CHAUPAIS} ${t("lit")}`}>
                  {Array.from({ length: CHAUPAIS }, (_, i) => (
                    <i key={i} data-on={i < lit || undefined} />
                  ))}
                </div>
              </div>
              {bar}
              <p className={styles.credit}>
                {v.link ? (
                  <a href={v.link} target="_blank" rel="noopener">
                    {say(v.credit)}
                  </a>
                ) : (
                  say(v.credit)
                )}
                {v.licence && (
                  <>
                    {" · "}
                    <a href={v.licence} target="_blank" rel="noopener license">
                      {voice === "vijay" ? "CC BY 3.0" : "CC BY-SA 3.0"}
                    </a>
                  </>
                )}
              </p>
            </>
          )}
        </div>
      )}

      {step === 3 && reading && (
        <section className={styles.reader} aria-label={t("read")} data-size={show.big}>
          <div className={styles.tools}>
            {(["hi", "ro", "m"] as const).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={show[k]}
                onClick={() => {
                  const next = { ...show, [k]: !show[k] };
                  if (next.hi || next.ro) setShow(next);
                }}
              >
                {t(({ hi: "hindi", ro: "roman", m: "meaning" } as const)[k])}
              </button>
            ))}
            <span />
            <button type="button" aria-label={t("smaller")} disabled={show.big === 0} onClick={() => setShow({ ...show, big: show.big - 1 })}>
              <small>A</small>
            </button>
            <button type="button" aria-label={t("bigger")} disabled={show.big === 2} onClick={() => setShow({ ...show, big: show.big + 1 })}>
              <big>A</big>
            </button>
          </div>
          <ol ref={list}>
            {VERSES.map((x, i) => {
              const c = cues.findIndex((q) => q[0] === i);
              return (
                <li key={x.hi[0]} data-now={cues[shown][0] === i || undefined}>
                  <button type="button" disabled={c < 0} onClick={() => jump(c)}>
                    <span>{x.n || t("doha")}</span>
                    <span>
                      {show.hi && (
                        <b lang="hi">
                          {x.hi[0]}
                          <br />
                          {x.hi[1]}
                        </b>
                      )}
                      {show.ro && (
                        <em lang="hi-Latn">
                          {x.ro[0]}
                          <br />
                          {x.ro[1]}
                        </em>
                      )}
                      {show.m && <span>{lang === "hi" ? x.hm : x.en}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className={styles.under}>
            <button type="button" aria-label={t("replay")} onClick={() => start(0)}>
              <Icon name="replay" />
            </button>
            <button type="button" className={styles.main} aria-label={playing ? t("pause") : t("play")} onClick={() => (playing ? stop() : start())}>
              <Icon name={playing ? "pause" : "play"} />
            </button>
            <button type="button" onClick={() => setReading(false)}>
              {t("close")}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

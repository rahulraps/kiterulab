import { IMG } from "../feelings";
import { CHALISA } from "../site";
import { SOON } from "./soon";

export type Choice = { name: string; note: string; wash: number; open?: { href: string; img: string; go: string } };

/** Every story by name: the two that are open, then the locked ones. */
export const CHOICES: Choice[] = [
  {
    name: "Ramayana",
    note: "The whole story in twelve phases, from Ravana's boon to the lamps of Ayodhya.",
    wash: 0,
    open: { href: "/stories/ramayana", img: `${IMG}/flat_ayodhya.jpg`, go: "Play" },
  },
  {
    name: "Hanuman Chalisa",
    note: "Sit with Hanuman ji. Listen, sing along word by word, or read the meaning.",
    wash: 4,
    open: { href: CHALISA, img: `${CHALISA}/img/card.jpg`, go: "Begin" },
  },
  ...SOON.map((s) => ({ name: s.name, note: s.note, wash: s.wash })),
];

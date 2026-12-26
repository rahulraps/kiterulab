/** Each feeling opens the part of a story that speaks to it. `wash` is its colour. */
export type Feeling = { key: string; label: string; part: number; name: string; note: string; wash: number };

export const FEELINGS: Feeling[] = [
  { key: "courage", label: "Courage", part: 7, name: "The leap", note: "Hanuman ji remembers his strength and finds Mata Sita.", wash: 0 },
  { key: "friendship", label: "Friendship", part: 6, name: "Friends in exile", note: "Jatayu, Mata Shabari and Hanuman ji.", wash: 1 },
  { key: "devotion", label: "Devotion", part: 4, name: "Into the forest", note: "A father's grief, and Bharata's devotion.", wash: 2 },
  { key: "keeping a promise", label: "Keeping a promise", part: 3, name: "Two promises", note: "Manthara, Kaikeyi, and the night the crown was lost.", wash: 3 },
  { key: "hope", label: "Hope", part: 11, name: "The return", note: "Mata Sita's courage, the Pushpaka, and the lamps.", wash: 4 },
];

export const IMG = "/stories/ramayana/img";
export const part = (n: number) => (n > 1 ? `/stories/ramayana#phase-${n}` : "/stories/ramayana");
export const wash = (i: number) => `url(${IMG}/w${i}.jpg)`;

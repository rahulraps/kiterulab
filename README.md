# Kiteru Lab

The stories we grew up with, free to learn and play, in Hindi and English: https://www.kiterulab.com

The Ramayana is the first story, and the Shri Hanuman Chalisa is here to hear, sing and read. More are on the way.

- `app/`: the website (Next.js): home page, stories page, and the Ramayana to read in English and Hindi
- `app/feelings.ts`: the feelings you can choose from, and the phase each one opens
- `app/components/Wash.tsx`: the slow moving colours behind the headings (WebGL, with a still picture as fallback)
- `app/stories/hanuman-chalisa/`: the Chalisa: `verses.ts` holds the words, meanings and the time each verse is sung in each recording
- `public/stories/ramayana/`: the playable Ramayana, a self-contained page

## Recordings

- [Hanuman Chalisa](https://www.youtube.com/watch?v=letkfRNuEs0), Vijay Soni, JMD Rajasthani, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- [Shri Hanuman Chalisa](https://en.wikipedia.org/wiki/File:Shri_Hanuman_Chalisa_Harmony_Voices.ogg), Sandeep Khurana, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

Only the loudness and the file format were changed.

Run it with `npm install` and `npm run dev`. The `main` branch goes live on its own.

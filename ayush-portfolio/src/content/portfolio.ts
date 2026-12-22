/** All words, links and facts on the page. Change them here, not in the components. */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const profile = {
  name: "Ayush Vats",
  title: "Video editor and social media manager",
  intro: "Video editor, graphic designer & social media manager based in New\u00a0Delhi with 2+\u00a0years of experience.",
  promise: "I turn raw stories into millions of views.",
  open: "Open for full\u2011time video editing & social media roles.",
  email: ["vatsayush995", "@gmail.com"],
  phone: { label: "+91 85952 93928", href: "tel:+918595293928" },
  linkedin: "https://www.linkedin.com/in/ayush-vats-94940b233/",
  resume: "/Ayush-Vats-Resume.pdf",
  counted: "Counts read on 22 December 2026.",
} as const;

export const nav = [
  { id: "reels", label: "Reels" },
  { id: "growth", label: "Growth" },
  { id: "channels", label: "Channels" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

/** What he has done, beside the portrait: the two results first, then the jobs */
export const results = [
  { from: "0", to: "566K", what: "followers, Kundli Se Kismat" },
  { from: "197K", to: "217.8M", what: "views, Astro Soonia’s reels" },
];
export const facts = [
  { label: "Makes", text: "70+ reels a month" },
  { label: "Now", text: "B.A.G.S Media Company, Gurugram" },
  { label: "Before", text: "PitchOne PR Company, Turing Labs" },
];

export const climb = {
  title: "I look after three pages with 999K followers.",
  body: "The page opened on 21\u00a0January\u00a02026 with no followers. Its 140 reels now have 67.4M views.",
  quote: "It’s all me. I have made it from scratch.",
  clips: ["k-book", "k-oil", "h-panch"],
};

export type Chapter = { title: string; body: string; clip?: string };

export const growth = {
  title: "197K views before me. 217.8M now.",
  label: "views on Astro Soonia’s Instagram reels",
  deals: "The growth has brought the channel owners brand deals.",
  breakout: "DUTapS-CFrL",
  chapters: [
    { title: "Before me", body: "Astro Soonia’s first 100 reels, July 2020 to November 2025. A typical reel got 1,500 views." },
    {
      title: "December\u00a02025. I take over",
      body: "End-to-end video editing, 2\u2060–\u20603s hook engineering, custom thumbnails, and scheduling.",
      clip: "r-DTDl8zNkaDc",
    },
    {
      title: "January, February. The breakout",
      body: "A reel from January now has 19 million views. One from February has 37.7 million, with 1.2M likes and 661K shares.",
      clip: "r-DUTapS-CFrL",
    },
    { title: "Today", body: "Fifty-one reels have passed a million views, and a typical one gets 64,200.", clip: "r-DXkHCyniRmZ" },
  ] satisfies Chapter[],
};

export type ShotKind = "opening clip" | "cutaway" | "Soonia";

/** Real cut times of the 37.7M reel, in seconds, measured from the file. */
const cuts: [start: number, kind: ShotKind][] = [
  [0, "opening clip"],
  [1.42, "opening clip"],
  [3.25, "opening clip"],
  [4.79, "opening clip"],
  [6.04, "cutaway"],
  [9.7, "Soonia"],
  [13.46, "cutaway"],
  [14.92, "cutaway"],
  [17.62, "Soonia"],
  [19.8, "cutaway"],
  [21.21, "cutaway"],
  [23.25, "cutaway"],
  [24.25, "Soonia"],
  [27.4, "Soonia"],
  [30.29, "cutaway"],
  [31.96, "cutaway"],
  [35.04, "Soonia"],
  [40.35, "Soonia"],
  [42.7, "cutaway"],
  [45.42, "cutaway"],
  [47.88, "Soonia"],
  [49.38, "cutaway"],
  [49.83, "cutaway"],
  [50.79, "Soonia"],
  [54.9, "Soonia"],
  [61.6, "cutaway"],
  [64.17, "Soonia"],
];

export const cut = {
  title: ["37.7 million views.", "Here is the cut."],
  code: "DUTapS-CFrL",
  video: "reel-37m",
  length: 66.83,
  link: "https://www.instagram.com/reel/DUTapS-CFrL/",
  hint: "27 shots in 67 seconds. Pick any one to play it.",
  shots: cuts.map(([start, kind], i) => ({ start, kind, end: cuts[i + 1]?.[0] ?? 66.83 })),
  notes: [
    { at: 0, from: 0, to: 6.04, title: "Four clips in six seconds", body: "The claim is on screen from the first frame, so it works with the sound off." },
    { at: 10, from: 9.7, to: 13.46, title: "A title for each month", body: "August, October, November. You always know how far through you are." },
    {
      at: 13.5,
      from: 13.46,
      to: 50.79,
      title: "Thirteen cutaways",
      body: "For the first 50 seconds, Soonia is never alone on screen for more than eight seconds.",
    },
  ],
};

export const channels = [
  {
    href: "https://www.facebook.com/profile.php?id=61586874664268",
    count: "566K",
    name: "Kundli Se Kismat",
    where: "KD Bhalla, on Facebook",
    note: "High-retention short-form storytelling, birth number series, and viral visual editing.",
    clip: "k-oil",
  },
  {
    href: "https://www.instagram.com/astro_soonia/",
    count: "153K",
    name: "Astro Soonia",
    where: "Soonia Bhalla, on Instagram",
    note: "475 reels with 217.8M views.",
    clip: "c-insta",
  },
  {
    href: "https://www.facebook.com/sooniabhallatarot/",
    count: "280K",
    name: "Astro Soonia",
    where: "Soonia Bhalla, on Facebook",
    note: "The same reels, scheduled for Facebook.",
    clip: "c-fb",
  },
];

export const biggestWords = {
  title: "Astro Soonia’s eight biggest reels",
  bar: "The bar is the edit, one block per shot.",
  play: "Play with sound",
  link: "See it on Instagram",
};

/** `from` is the second of the reel where its short loop begins, so the edit bar can follow it. */
export const biggest = [
  { code: "DUTapS-CFrL", from: 27.65, views: "37.7M", title: "Duniya ke 3 sabse “unlucky” birth months", month: "February 2026" },
  { code: "DTDl8zNkaDc", from: 20.1, views: "19M", title: "Born on these dates, this is your warning", month: "January 2026" },
  { code: "DU3dyDrjjUJ", from: 14.5, views: "9.3M", title: "Loyal girls DOB", month: "February 2026" },
  { code: "DXkHCyniRmZ", from: 17.1, views: "7M", title: "Inse kabhi panga mat lo, pachtaoge!", month: "April 2026" },
  { code: "DVZASt5kcpq", from: 29.1, views: "5.1M", title: "Girls of 3 zodiac signs", month: "March 2026" },
  { code: "DUQ14jQFs0X", from: 14.4, views: "4.9M", title: "September born kaise hote hai?", month: "February 2026" },
  { code: "DcY-clCge9K", from: 43.45, views: "4.3M", title: "Your mole reveal many things", month: "August 2026" },
  { code: "DZK-02xjFKM", from: 33.95, views: "4M", title: "Never get a tattoo without knowing this", month: "June 2026" },
];

/** A whole film in /media. `original` is where it was published, `edit` names its cut times when they are not under `src`. */
export type Film = { src: string; title: string; width: number; height: number; original: string; edit?: string };

/** The whole reel, for the player */
export const reelFilm = ({ code, title }: { code: string; title: string }): Film => ({
  src: code === cut.code ? cut.video : `reel-${code}`,
  edit: code,
  title,
  width: 540,
  height: 960,
  original: `https://www.instagram.com/reel/${code}/`,
});

export const work = {
  car: {
    name: "One Click Drive",
    note: "A 21\u2011second car film. Twelve shots land in two seconds, then it slows down for the details.",
    film: {
      src: "film-car",
      title: "One Click Drive",
      width: 720,
      height: 1280,
      original: "https://drive.google.com/file/d/1_dCmo5UjDG5UOjTCinRn6NZ0iOlTX8L8/view",
    },
    /** The twelve shots, in seconds from the start of the film */
    shots: [
      { at: 1.12, name: "Bonnet" },
      { at: 1.25, name: "Nose" },
      { at: 1.41, name: "Headlight" },
      { at: 1.58, name: "Front wheel" },
      { at: 1.75, name: "Mirror" },
      { at: 1.91, name: "Shield" },
      { at: 2.21, name: "Rear wheel" },
      { at: 2.33, name: "Air intake" },
      { at: 2.5, name: "Lettering" },
      { at: 2.66, name: "Engine" },
      { at: 2.79, name: "Carbon fibre" },
      { at: 2.96, name: "Badge" },
    ],
  },
  farm: {
    name: "Kisan Shakti",
    note: "An AI product film. The people and the farm are generated, then edited into a 52\u2011second advert.",
    film: {
      src: "film-kisan",
      title: "Kisan Shakti",
      width: 1280,
      height: 720,
      original: "https://drive.google.com/file/d/1fgjpbhMd40lnN_rcFu3vgj1n4PEO6WZL/view",
    },
  },
  long: {
    name: "Pandit Pradeep Mishra",
    note: "Long-form. Nearly 13 minutes that mix a studio presenter with illustrated scenes.",
    film: {
      src: "film-long",
      title: "Pandit Pradeep Mishra, an excerpt",
      width: 1280,
      height: 720,
      original: "https://drive.google.com/file/d/1zUxiaOjF7yZvCPpV_21hzSMGuqYyQmGx/view",
    },
  },
  silvish: { name: "Silvish", note: "Design for a jewellery brand: the shop cards for its website, and its gift envelope." },
} as const;

export type Job = { when: string; company: string; role: string; note: string; short: string; from: string; months: number };

/** `months` sets the width of each block in the bar above the list. */
export const jobs: Job[] = [
  {
    when: "Dec 2025 to present",
    company: "B.A.G.S Media Company",
    role: "Video Editor & Social Media Manager, Gurugram",
    note: "Managed Astro Soonia, Dabka Dori, and BILANNCIA across Instagram, Facebook, and YouTube. Producing 70+ high-retention reels per month.",
    short: "B.A.G.S Media",
    from: "Dec 2025",
    months: 12,
  },
  {
    when: "May to Nov 2025",
    company: "PitchOne PR Company",
    role: "Graphic Designer & Social Media Manager, Gurugram",
    note: "Design & posting for PitchOne PR, Jobizo India, and IFANGlobal across Instagram, Facebook, and LinkedIn.",
    short: "PitchOne",
    from: "May 2025",
    months: 7,
  },
  {
    when: "Nov 2023 to May 2025",
    company: "Turing Labs",
    role: "Graphic Designer & Social Media Manager, Delhi",
    note: "18-month tenure creating static posts, carousels, reels, and reusable brand templates.",
    short: "Turing Labs",
    from: "Nov 2023",
    months: 18,
  },
];

export const formats = {
  title: "Viral formats",
  names: "Child Top Class, 21\u00a0Days Miracle and Birth\u00a0Number\u00a0Secrets.",
  note: "1.4M+ reach and 2.8M+ views on the last one alone.",
};

export const consulting: { name: string; where?: string; href?: string }[] = [
  { name: "Turing Labs" },
  { name: "Tizoodle", where: "London", href: "https://www.linkedin.com/company/tizoodle/" },
  { name: "Kabdola", href: "https://www.linkedin.com/in/kabdola/" },
  { name: "B.A.G.S Media" },
];
export const degree = { year: "2024", name: "BSc Computer Science", place: "Shyam Lal College, University of Delhi" };

export const tools = [
  { group: "Video", list: "Premiere Pro, After Effects, DaVinci Resolve, Canva" },
  { group: "Design", list: "Photoshop, Illustrator, Canva" },
  { group: "Social", list: "Meta Business Suite, Instagram, Facebook, YouTube, LinkedIn" },
  { group: "AI & audio", list: "ElevenLabs, Canva AI Voice Generator" },
];

export type Credit = { role: string; names: { name: string; href?: string }[] };

/** The last thing on the page, set the way a film ends */
export const credits: Credit[] = [
  { role: "Edited by", names: [{ name: "Ayush Vats" }] },
  {
    role: "Reels for",
    names: [
      { name: "Kundli Se Kismat", href: "https://www.facebook.com/profile.php?id=61586874664268" },
      { name: "Astro Soonia", href: "https://www.instagram.com/astro_soonia/" },
    ],
  },
  { role: "Films for", names: [{ name: "One Click Drive" }, { name: "Kisan Shakti" }, { name: "Pandit Pradeep Mishra" }] },
  { role: "Design for", names: [{ name: "Silvish" }] },
  { role: "Cut in", names: [{ name: "Premiere Pro" }, { name: "After Effects" }, { name: "DaVinci Resolve" }] },
  { role: "Based in", names: [{ name: "New Delhi" }] },
];

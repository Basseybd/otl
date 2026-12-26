// Every claim, link and piece of media on the site lives here.
// Pulled from the OTL Dispatch newsletter ("The Line").

export const site = {
  name: "Off The L",
  short: "OTL",
  description:
    "Off The L is a Brooklyn party collective. Afrobeats, hip hop, dancehall and global sounds, one stop at a time.",
  fine: "Come with us",
  shareAlt: "Off The L. Afrobeats, hip hop, dancehall and global sounds.",
  sounds: ["Afrobeats", "Hip hop", "Dancehall", "Global sounds"],
  afterParty: "Catch the next stop",
  /** Where "Catch the next stop" goes when no party is on. During one, the button is the RSVP link. */
  partiful: { href: "https://partiful.com/u/yPV2uhCTzRVcwgRYUdcV" },
  instagram: { handle: "@otl_nyc", href: "https://instagram.com/otl_nyc" },
  tiktok: { handle: "@otl_nyc", href: "https://www.tiktok.com/@otl_nyc" },
  linktree: { handle: "linktr.ee/otl_nyc", href: "https://linktr.ee/otl_nyc" },
};

export type Stop = {
  name: string;
  /** ISO start time with offset, New York local */
  start: string;
  /** ISO end time, used to flip the stop to "done" */
  end: string;
  venue: string;
  address: string;
  sounds: string[];
  genres: string[];
  blurb: string;
  note: string;
  rsvp: string;
  poster: { src: string; srcSet: string; alt: string; width: number; height: number };
};

/**
 * The next party, or null between parties. Null switches the board, ticker and every
 * RSVP button to "Next stop, TBA" and points people to Partiful. To announce one,
 * fill in a Stop (poster files go in public/media) and the countdown and board follow.
 */
export const nextStop: Stop | null = null;

/** What the board says between parties. */
export const between = {
  title: "Next stop",
  eta: "TBA",
  etaNote: "Announcing soon",
  ticker: ["Next stop: TBA", "otl_nyc"],
};

/** The title, and the loop behind the opening logo. */
export const feed = {
  title: "Last time at OTL",
  sources: [
    { src: "/media/feed.webm", type: "video/webm" },
    { src: "/media/feed.mp4", type: "video/mp4" },
  ],
  poster: "/media/feed-poster.webp",
};

/** The cards under "Last time at OTL". Short silent loops, cropped 4:5; four fill the row. Give a card its own post link once it is up. */
export const clips = [
  {
    name: "Pink Frequency",
    src: "/media/clip-pink-frequency.mp4",
    poster: "/media/clip-pink-frequency-poster.webp",
    href: "https://www.instagram.com/otl_nyc/reel/DcXCl5lJLpB/",
    alt: "Camcorder clips of guests dancing on the rooftop at Pink Frequency.",
  },
  {
    name: "J Surena, OTL Sessions vol. 1",
    src: "/media/clip-j-surena.mp4",
    poster: "/media/clip-j-surena-poster.webp",
    href: "https://www.instagram.com/otl_nyc/reel/DglF8ntRltW/",
    alt: "J Surena mixing at OTL Sessions vol. 1.",
  },
  {
    name: "Killa*, OTL Sessions vol. 1",
    src: "/media/clip-killa.mp4",
    poster: "/media/clip-killa-poster.webp",
    href: site.instagram.href,
    alt: "Killa* on the decks at OTL Sessions vol. 1 with friends behind.",
  },
  {
    name: "Yimmz, OTL Sessions vol. 1",
    src: "/media/clip-yimmz.mp4",
    poster: "/media/clip-yimmz-poster.webp",
    href: "https://www.instagram.com/otl_nyc/reel/Dg5dLdQxiC6/",
    alt: "Yimmz on the decks at OTL Sessions vol. 1 with the crowd behind.",
  },
];

/** Past parties. Photos come from Bassey's picks on OTL's Pixieset (shared selections), at 1600px through Next's image optimizer. Five frames per party. */
export type Photo = { src: string; alt: string; width: number; height: number };
export type PastStop = {
  slug: string;
  name: string;
  date: string; // YYYY-MM-DD, New York
  /** Leave out until the gallery is public. */
  gallery?: string;
  /** Leave empty until the picks are in: the party shows placeholders and "Photos coming soon". */
  photos: Photo[];
};

import photoManifest from "./photo-manifest.json";

// Local copy made at build time (scripts/fetch-photos.mjs) when it exists, Pixieset otherwise.
const localPhotos = photoManifest as Record<string, string>;
const px = (path: string) => localPhotos[path] ?? `https://images.pixieset.com/${path}`;

export const pastStops: PastStop[] = [
  {
    slug: "full-circle",
    name: "Full Circle",
    date: "2026-10-11",
    gallery: "https://offthel.pixieset.com/otlpresentsfullcircle/",
    photos: [
      { src: "/media/full-circle-1.webp", alt: "A DJ in headphones behind the red booth at Full Circle.", width: 1200, height: 1800 },
      { src: "/media/full-circle-2.webp", alt: "A guest in a Modelo cap and patchwork denim jacket smiling at Full Circle.", width: 1200, height: 1800 },
      { src: "/media/full-circle-3.webp", alt: "Two friends with cocktails at a red table at Full Circle.", width: 1200, height: 1800 },
      { src: "/media/full-circle-4.webp", alt: "Two friends posing together at Full Circle, one with a small red bag.", width: 1200, height: 1800 },
      { src: "/media/full-circle-5.webp", alt: "A guest in a shearling collar jacket at Full Circle, a pink retro phone beside them.", width: 1200, height: 1800 },
    ],
  },
  {
    slug: "sessions-01",
    name: "OTL Sessions vol. 1",
    date: "2026-09-27",
    gallery: "https://offthel.pixieset.com/otlsessions/",
    photos: [
      { src: px("305125321/77e167eded61eb36f2d56433801a1618-xxlarge.JPG"), alt: "A DJ with a chain and curls on the decks at OTL Sessions vol. 1.", width: 1600, height: 2353 },
      { src: px("305125321/0f736a4b6a3fdc621896fa37de633fc3-xxlarge.JPG"), alt: "A DJ in a black cap and graphic tee mixing at OTL Sessions vol. 1.", width: 1600, height: 2322 },
      { src: "/media/sessions-portrait.webp", alt: "A guest with tattooed hands sitting on a stool at OTL Sessions vol. 1, a giant CD clock behind him.", width: 1200, height: 1800 },
      { src: px("305125321/3ecfefe1e4a4e34e5ba14194f6fb1454-xxlarge.JPG"), alt: "The DJ in a white hoodie on the decks at OTL Sessions vol. 1.", width: 1600, height: 2366 },
      { src: px("305125321/2ecb6e0c1b59b00aaabd27bc8dacb02e-xxlarge.JPG"), alt: "Two friends laughing at OTL Sessions vol. 1.", width: 1600, height: 2400 },
    ],
  },
  {
    slug: "pink-frequency",
    name: "Pink Frequency",
    date: "2026-08-15",
    gallery: "https://offthel.pixieset.com/pinkfrequency/",
    photos: [
      { src: px("769986911/142281730cba82d49ec84ce2867a464b-xxlarge.JPG"), alt: "A guest in a flower shirt on the rooftop at Pink Frequency.", width: 1600, height: 2400 },
      { src: px("769986911/8378065f854344cdbf0ca3ec8504e394-xxlarge.JPG"), alt: "Friends in pink, one in a pink cowboy hat, at Pink Frequency.", width: 1600, height: 2400 },
      { src: px("769986911/08aa2af4f8be0041ee22fde97b9da70b-xxlarge.jpg"), alt: "Friends on the rooftop under a blue sky at Pink Frequency.", width: 1600, height: 2400 },
      { src: px("769986911/2ada60388f7c059cef0acd13814abf57-xxlarge.JPG"), alt: "A guest in a pink headband on a pink retro phone at Pink Frequency.", width: 1600, height: 2400 },
      { src: px("769986911/8009994c79e9879b23353b7a4806663a-xxlarge.JPG"), alt: "A guest in a pink shirt and sunglasses on the rooftop at Pink Frequency.", width: 1600, height: 2400 },
    ],
  },
  {
    slug: "jean-and-tav",
    name: "Jean & Tav's Birthday",
    date: "2026-07-25",
    gallery: "https://offthel.pixieset.com/jeanandtavsbirthday/",
    photos: [
      { src: px("789986911/b282ce502ce13e5e52ab2cf6878fe264-xxlarge.JPG"), alt: "The DJ and friends dancing behind the decks in red light at Jean and Tav's Birthday.", width: 1600, height: 2400 },
      { src: px("789986911/c9ec9d1afa21578d5e8d01fc4fde725d-xxlarge.JPG"), alt: "Two friends in white at Jean and Tav's Birthday.", width: 1600, height: 2400 },
      { src: px("789986911/9436d3454e38e07484c8097e8a42eee3-xxlarge.JPG"), alt: "The floor under red light at Jean and Tav's Birthday.", width: 1600, height: 2400 },
      { src: px("789986911/8639b7045ce6d9901f658f72e1be6615-xxlarge.JPG"), alt: "The crowd under hanging greenery at Jean and Tav's Birthday.", width: 1600, height: 2400 },
      { src: px("789986911/fe17fe28238eb74a6653c80c32f59b62-xxlarge.JPEG"), alt: "Friends posing in pink light at Jean and Tav's Birthday.", width: 1600, height: 2400 },
    ],
  },
  {
    slug: "kick-off",
    name: "The Kick Off",
    date: "2026-06-07",
    gallery: "https://offthel.pixieset.com/thekickoff/",
    photos: [
      { src: px("049986911/1299af3104ca3b816c7af7e1aea3f527-xxlarge.JPG"), alt: "A guest in a red striped football jersey grinning at The Kick Off.", width: 1600, height: 2400 },
      { src: px("049986911/b07b7240dc8a2ec6baad90fd15bfbd61-xxlarge.JPG"), alt: "A guest in a white football jersey at The Kick Off.", width: 1600, height: 2400 },
      { src: px("049986911/a208e7833d83382ae9f95e23c5b9ef61-xxlarge.JPG"), alt: "A guest in sunglasses and a yellow top at The Kick Off.", width: 1600, height: 2400 },
      { src: px("049986911/9436bdceb63877bd8045441521f4fdc6-xxlarge.JPG"), alt: "Two friends at golden hour at The Kick Off.", width: 1600, height: 2400 },
      { src: px("049986911/94a4237491098eb8d963d6c46a30e757-xxlarge.JPG"), alt: "Friends in football shirts at The Kick Off.", width: 1600, height: 2400 },
    ],
  },
  {
    slug: "brit-party",
    name: "Another Brit Party",
    date: "2026-05-02",
    gallery: "https://offthel.pixieset.com/anotherbritparty/",
    photos: [
      { src: px("445721411/bab47add8345ec1ad5295fc65485771c-xxlarge.JPG"), alt: "A guest in a gold party crown in a crowd lit pink at Another Brit Party.", width: 1600, height: 2400 },
      { src: px("445721411/c8d46d4c89a5cb59bae969ffa07f0d66-xxlarge.jpg"), alt: "The DJ in a gold crown at Another Brit Party.", width: 1600, height: 2413 },
      { src: px("445721411/81e75738754c6f489ec3b297b39290b7-xxlarge.JPG"), alt: "A guest in a crown and a red England shirt at Another Brit Party.", width: 1600, height: 2400 },
      { src: px("445721411/e7c03a3825589434b808f55d53018d4f-xxlarge.jpg"), alt: "A Union Jack flag over the crowd at Another Brit Party.", width: 1600, height: 1061 },
      { src: px("445721411/91bfe055616af0be4182222cdf9a4ba9-xxlarge.jpg"), alt: "A guest in sunglasses throwing a sign at Another Brit Party.", width: 1600, height: 2413 },
    ],
  },
];

export const pastTitle = "Stops";
export const photosSoon = "Photos coming soon.";
/** Year tabs over the past stops, newest first. A year with parties always gets a tab; list one here to show it before its first party. */
export const pastYears = [...new Set([...pastStops.map((s) => s.date.slice(0, 4)), "2026", "2027"])].sort();
/** Parties with a rough date and no details yet, listed under their year. Delete a row once its party is in pastStops. */
export const comingStops: { year: string; name: string; when: string }[] = [
  { year: "2027", name: "TBA", when: "Feb" },
  { year: "2027", name: "TBA", when: "Apr" },
  { year: "2027", name: "TBA", when: "Summer/Fall" },
];
/** What a year tab says with no parties and no rough dates. */
export const emptyYear = "Dates TBA";
export const allGalleries = "https://offthel.pixieset.com/";

export const list = {
  /** Opens the mailing list form on OTL's Linktree. */
  href: "https://tr.ee/rgp0XKUSMN",
  cta: "Join the list",
};

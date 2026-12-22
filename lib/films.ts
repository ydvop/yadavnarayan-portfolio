export type FilmGroup = "Events and brand" | "Talks and podcasts" | "Creator content";

export type Film = {
  id: string;
  title: string;
  client: string;
  role: string;
  year: number;
  group: FilmGroup;
};

/** Leads the Work section. The full film plays from Google Drive. */
export const brandFilm = {
  title: "A day at Happening",
  line: "Brand film for Happening Design",
  length: "3:48",
  embed: "https://drive.google.com/file/d/1moDvPSwBMfwsJKoAIa6Wfc1QL4wNPbqJ/preview",
};

/** Address of the YouTube player for a film. */
export const youtube = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;

/** The first four also show on the homepage, under "Video work". Newest first. Older work sits at the end of each list. */
export const films: Film[] = [
  { id: "xCtRBWz_VAE", title: "UXINDIA 2025 promo", client: "UXINDIA", role: "Motion design", year: 2025, group: "Events and brand" },
  { id: "_ta59Wt_8Ik", title: "cnMaestro walkthrough", client: "Cambium Networks", role: "Motion design", year: 2025, group: "Events and brand" },
  { id: "j72veh8D0Rw", title: "What does it mean for India to become a design power?", client: "UXINDIA", role: "Edit", year: 2025, group: "Talks and podcasts" },
  { id: "QTw9RT_PGRU", title: "Building Solana", client: "Solfate", role: "Edit", year: 2024, group: "Talks and podcasts" },
  { id: "KWmNP7-r1RU", title: "BB Ki Vines transformation", client: "Fitnesstalks", role: "Edit", year: 2025, group: "Creator content" },
  { id: "cWLQMc9GJEc", title: "A private yacht in Dubai", client: "Fitnesstalks", role: "Edit", year: 2025, group: "Creator content" },
  { id: "Ifs6JYY6g70", title: "M56 Scorpion, history compared", client: "High Ping Hero", role: "Edit", year: 2024, group: "Creator content" },
  { id: "Qq-qvJm8fRc", title: "Dicker Max", client: "High Ping Hero", role: "Edit", year: 2024, group: "Creator content" },
];

export const filmGroups: FilmGroup[] = ["Events and brand", "Talks and podcasts", "Creator content"];

export const reels = [
  { title: "Sab kuch milega lekin", client: "Fitnesstalks", href: "https://www.instagram.com/reel/DHcq4BMo6gq/" },
  { title: "Show this to your mom", client: "Fitnesstalks", href: "https://www.instagram.com/reel/DFCYrx2Ideg/" },
  { title: "Chalo Karan Ahooja chale", client: "Fitnesstalks", href: "https://www.instagram.com/reel/DD3n1dkos1Q/" },
  { title: "Love is overhyped", client: "iknowanam", href: "https://www.instagram.com/p/DPT14pVlfMW/" },
  { title: "Aaj admin poetic mood mein hai", client: "iknowanam", href: "https://www.instagram.com/p/DQo0ZDklOph/" },
  { title: "Brain on empty", client: "Novoscan", href: "https://www.instagram.com/reel/DJmDdJxTRCo/" },
  { title: "Feel like crap syndrome", client: "Novoscan", href: "https://www.instagram.com/reel/DJWVuewzUpp/" },
  { title: "Thyroid overmedication", client: "Novoscan", href: "https://www.instagram.com/reel/DJ_zmMhT-WW/" },
];

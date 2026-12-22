export type Film = {
  id: string;
  title: string;
  client: string;
  role: string;
  year: number;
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

/** The first four also show on the homepage, under "Video work". */
export const films: Film[] = [
  { id: "xCtRBWz_VAE", title: "UXINDIA 2025 promo", client: "UXINDIA", role: "Motion design", year: 2025 },
  { id: "_ta59Wt_8Ik", title: "cnMaestro walkthrough", client: "Cambium Networks", role: "Motion design", year: 2025 },
  { id: "j72veh8D0Rw", title: "What does it mean for India to become a design power?", client: "UXINDIA", role: "Edit", year: 2025 },
  { id: "QTw9RT_PGRU", title: "Building Solana", client: "Solfate", role: "Edit", year: 2024 },
  { id: "KWmNP7-r1RU", title: "BB Ki Vines transformation", client: "Fitnesstalks", role: "Edit", year: 2025 },
  { id: "cWLQMc9GJEc", title: "A private yacht in Dubai", client: "Fitnesstalks", role: "Edit", year: 2025 },
  { id: "Ifs6JYY6g70", title: "M56 Scorpion, history compared", client: "High Ping Hero", role: "Edit", year: 2024 },
  { id: "Qq-qvJm8fRc", title: "Dicker Max", client: "High Ping Hero", role: "Edit", year: 2024 },
];

/**
 * `id` is the last part of the Instagram address. Its cover is public/reels/<id>.jpg, 9:16.
 * Rows are five wide, two on a phone. Grouped by client: Happening, Novoscan, Fitnesstalks, iknowanam.
 */
export const reels = [
  { id: "DgHx60vI_BW", title: "Smart design or sneaky trick?", client: "Happening" },
  { id: "Df9hcTio0Np", title: "More stuff ≠ more effort", client: "Happening" },
  { id: "DJWVuewzUpp", title: "Feel like crap syndrome", client: "Novoscan" },
  { id: "DJmDdJxTRCo", title: "Brain on empty", client: "Novoscan" },
  { id: "DJ_zmMhT-WW", title: "Thyroid overmedication", client: "Novoscan" },
  { id: "DHcq4BMo6gq", title: "Sab kuch milega lekin", client: "Fitnesstalks" },
  { id: "DFCYrx2Ideg", title: "Show this to your mom", client: "Fitnesstalks" },
  { id: "DD3n1dkos1Q", title: "Chalo Karan Ahooja chale", client: "Fitnesstalks" },
  { id: "DPT14pVlfMW", title: "Love is overhyped", client: "iknowanam" },
  { id: "DQo0ZDklOph", title: "Aaj admin poetic mood mein hai", client: "iknowanam" },
];

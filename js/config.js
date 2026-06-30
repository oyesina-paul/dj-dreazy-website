// ================================================================
//  DJ SITE CONFIG — the ONLY file you need to edit to customize
// ================================================================

const DJ = {
  name: "DJ DREAZY",
  tagline: "World Champion DJ · Producer · Selector",

  heroStats: [
    { value: "15+", label: "Years" },
    { value: "3×", label: "Champion" },
    { value: "50+", label: "Countries" },
  ],

  bio: [
    "DJ Blaze is a Grammy-nominated DJ and producer based in Lagos, Nigeria. With over a decade behind the decks, Blaze has toured across Africa, Europe, and the Americas — delivering high-energy sets that fuse Afrobeats, Dancehall, Hip-Hop, and Amapiano into one seamless experience.",
    "Known for technical precision and crowd-reading instinct, Blaze has performed alongside the world's biggest artists and holds multiple national DJ championship titles. The journey started in a bedroom in Lagos; the stage is now the world."
  ],

  socials: {
    instagram: "https://www.instagram.com/djblaze",
    twitter: "https://twitter.com/djblaze",
    facebook: "https://www.facebook.com/djblaze",
    youtube: "https://www.youtube.com/@djblaze",
    tiktok: "https://www.tiktok.com/@djblaze",
    spotify: "https://open.spotify.com/artist/djblaze",
    appleMusic: "",
    podcast: "",
  },

  booking: {
    general:      { name: "Manager Name",  email: "booking@djblaze.com" },
    northAmerica: { name: "NA Agent Name", email: "na@agency.com" },
    europe:       { name: "EU Agent Name", email: "eu@agency.com" },
  },

  merchUrl: "https://your-merch-store.com",
};

// Get the video ID from: youtube.com/watch?v=PASTE_THIS_PART
const VIDEO_MIXES = [
  { id: "dQw4w9WgXcQ", title: "Afrobeats & Amapiano Party Mix 2025", duration: "2:14:32", genres: ["Afrobeats", "Amapiano", "Dancehall"] },
  { id: "dQw4w9WgXcQ", title: "Hip Hop × R&B Late Night Mix", duration: "1:48:10", genres: ["Hip Hop", "R&B"] },
  { id: "dQw4w9WgXcQ", title: "Soca & Reggaeton Summer Vibes", duration: "1:22:05", genres: ["Soca", "Reggaeton"] },
  { id: "dQw4w9WgXcQ", title: "Open Format Club Night Live", duration: "3:01:44", genres: ["Open Format", "Live"] },
  { id: "dQw4w9WgXcQ", title: "Afro House Sunrise Mix", duration: "58:20", genres: ["Afro House"] },
  { id: "dQw4w9WgXcQ", title: "Dancehall Throwback Sessions", duration: "1:10:50", genres: ["Dancehall", "Reggae"] },
];

const RELEASES = [
  { title: "In The Zone", type: "Single", year: "2024", coverUrl: "", streamUrl: "" },
  { title: "Lagos Nights EP", type: "EP", year: "2024", coverUrl: "", streamUrl: "" },
  { title: "Everywhere", type: "Single", year: "2023", coverUrl: "", streamUrl: "" },
  { title: "The Frequency", type: "Album", year: "2023", coverUrl: "", streamUrl: "" },
  { title: "Move Different", type: "Single", year: "2023", coverUrl: "", streamUrl: "" },
  { title: "City Lights", type: "Single", year: "2022", coverUrl: "", streamUrl: "" },
];

const TOUR_DATES = [
  { date: "2025-08-02", city: "Lagos, Nigeria", venue: "Eko Hotel", event: "Summer Jam 2025", ticketUrl: "#", soldOut: false },
  { date: "2025-08-15", city: "Abuja, Nigeria", venue: "Transcorp Hilton", event: "Night of Fire", ticketUrl: "#", soldOut: false },
  { date: "2025-09-01", city: "London, UK", venue: "Fabric", event: "Afro Nation Afterparty", ticketUrl: "#", soldOut: false },
  { date: "2025-09-20", city: "New York, USA", venue: "Webster Hall", event: "Brooklyn Sessions", ticketUrl: "", soldOut: true },
  { date: "2025-10-10", city: "Accra, Ghana", venue: "Kempinski Hotel", event: "Detty Rave", ticketUrl: "#", soldOut: false },
  { date: "2025-11-01", city: "Dubai, UAE", venue: "White Dubai", event: "Desert Nights", ticketUrl: "#", soldOut: false },
];

const ACCOLADES = [
  { stat: "15+", label: "Years Behind the Decks" },
  { stat: "3×", label: "National DJ Champion" },
  { stat: "50+", label: "Countries Toured" },
  { stat: "2M+", label: "Monthly Listeners" },
];

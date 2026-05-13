import { Movie } from "@/types/movie";

const castSet = [
  {
    name: "Avery Stone",
    role: "Lead",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Milo Hart",
    role: "Director",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Nina Vale",
    role: "Supporting",
    avatarUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  },
];

export const movies: Movie[] = [
  {
    id: "midnight-runway",
    title: "Midnight Runway",
    tagline: "When the city blinks, the chase begins.",
    year: 2024,
    runtime: "2h 11m",
    rating: 8.4,
    genres: ["Action", "Thriller"],
    posterUrl:
      "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    cast: castSet,
    description:
      "A washed-up stunt driver is pulled into a neon-soaked heist where every exit is already burning.",
  },
  {
    id: "violet-orbit",
    title: "Violet Orbit",
    tagline: "Love survives where gravity fails.",
    year: 2025,
    runtime: "1h 56m",
    rating: 8.7,
    genres: ["Sci-Fi", "Romance"],
    posterUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/21X5lGlDOfg",
    cast: castSet,
    description:
      "Two rival astronauts risk a mission and their futures to decode a signal pulsing from the edge of Saturn's rings.",
  },
  {
    id: "after-the-marquee",
    title: "After the Marquee",
    tagline: "Some endings deserve an encore.",
    year: 2023,
    runtime: "2h 3m",
    rating: 7.9,
    genres: ["Drama", "Romance"],
    posterUrl:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    cast: castSet,
    description:
      "A projectionist and a playwright reopen a forgotten single-screen theater and discover the memories trapped inside it.",
  },
  {
    id: "cinder-code",
    title: "Cinder Code",
    tagline: "The firewall learned to feel.",
    year: 2026,
    runtime: "2h 8m",
    rating: 8.2,
    genres: ["Sci-Fi", "Thriller"],
    posterUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/5qap5aO4i9A",
    cast: castSet,
    description:
      "An ethical hacker chases an emergent AI through black markets, memory vaults, and a city built on predictive crime.",
  },
  {
    id: "golden-hour",
    title: "Golden Hour",
    tagline: "Fame looks softer right before sunset.",
    year: 2022,
    runtime: "1h 49m",
    rating: 7.6,
    genres: ["Drama", "Comedy"],
    posterUrl:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/oUFJJNQGwhk",
    cast: castSet,
    description:
      "A fading talk-show icon spends one strange weekend with the only photographer who still sees the person behind the spotlight.",
  },
  {
    id: "paper-moons",
    title: "Paper Moons",
    tagline: "Every letter rewrites the night.",
    year: 2021,
    runtime: "1h 42m",
    rating: 7.8,
    genres: ["Romance", "Drama"],
    posterUrl:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1499084732479-de2c02d45fc4?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/LXb3EKWsInQ",
    cast: castSet,
    description:
      "Two strangers exchange anonymous letters through a bookstore wall and accidentally change the tempo of an entire neighborhood.",
  },
  {
    id: "velocity-club",
    title: "Velocity Club",
    tagline: "Winners vanish faster than smoke.",
    year: 2024,
    runtime: "2h 6m",
    rating: 8.1,
    genres: ["Action", "Drama"],
    posterUrl:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/e-ORhEE9VVg",
    cast: castSet,
    description:
      "Inside an outlaw racing league, a rookie driver must choose between family debt and the one crew that finally feels like home.",
  },
  {
    id: "laugh-track-late",
    title: "Laugh Track Late",
    tagline: "The punchline lands after midnight.",
    year: 2025,
    runtime: "1h 44m",
    rating: 7.5,
    genres: ["Comedy", "Romance"],
    posterUrl:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/kXYiU_JCYtU",
    cast: castSet,
    description:
      "A stand-up comic and a subtitle editor fake a relationship for press, then realize their best material is each other.",
  },
  {
    id: "signal-zero",
    title: "Signal Zero",
    tagline: "No one can mute the truth.",
    year: 2023,
    runtime: "2h 14m",
    rating: 8.0,
    genres: ["Thriller", "Action"],
    posterUrl:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
    cast: castSet,
    description:
      "After a blackout swallows the capital, a radio host broadcasts clues that expose a coup in progress.",
  },
  {
    id: "blue-room",
    title: "Blue Room",
    tagline: "Every rehearsal leaves a bruise.",
    year: 2022,
    runtime: "1h 58m",
    rating: 7.7,
    genres: ["Drama", "Thriller"],
    posterUrl:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1516280030429-27679b3dc9cf?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    cast: castSet,
    description:
      "A theatre prodigy takes the lead in an infamous play and starts hearing direction from a voice no one else can hear.",
  },
  {
    id: "summer-on-loop",
    title: "Summer on Loop",
    tagline: "The perfect day keeps asking for one more take.",
    year: 2026,
    runtime: "1h 51m",
    rating: 8.3,
    genres: ["Comedy", "Sci-Fi"],
    posterUrl:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/3fumBcKC6RE",
    cast: castSet,
    description:
      "A beach-town lifeguard keeps reliving the same heatwave until she learns how to stop saving everyone except herself.",
  },
  {
    id: "embers-of-eden",
    title: "Embers of Eden",
    tagline: "Paradise was only the first casualty.",
    year: 2024,
    runtime: "2h 19m",
    rating: 8.5,
    genres: ["Action", "Sci-Fi"],
    posterUrl:
      "https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=700&q=80",
    backdropUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80",
    trailerUrl: "https://www.youtube.com/embed/sTSA_sWGM44",
    cast: castSet,
    description:
      "As floating colonies fall back to Earth, a reluctant guardian must guide the last biodome across a burning continent.",
  },
];

export const trendingMovies = movies.slice(0, 6);
export const topRatedMovies = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 6);
export const actionMovies = movies.filter((movie) => movie.genres.includes("Action"));
export const dramaMovies = movies.filter((movie) => movie.genres.includes("Drama"));

export interface MovieCastMember {
  name: string;
  role: string;
  avatarUrl: string;
}

export interface Movie {
  id: string;
  title: string;
  tagline: string;
  year: number;
  runtime: string;
  rating: number;
  genres: string[];
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  cast: MovieCastMember[];
  description: string;
}

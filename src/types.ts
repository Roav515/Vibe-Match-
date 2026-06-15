export interface MovieRecommendation {
  title: string;
  year: string;
  genres: string[];
  vibe_score: string;
  why_it_fits: string;
  streaming_vibe: string;
}

export interface VibeResponse {
  vibe_analysis: string;
  recommendations: MovieRecommendation[];
}

export interface MovieVibeHistory {
  id: string;
  prompt: string;
  timestamp: string;
  result: VibeResponse;
}

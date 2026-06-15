import React from "react";
import { Tv, Sparkles, Flame, Calendar, Tag } from "lucide-react";
import { MovieRecommendation } from "../types";

interface MovieCardProps {
  movie: MovieRecommendation;
  index: number;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, index }) => {
  // Get initial letters for the graphic header
  const getInitials = (text: string) => {
    return text
      .split(" ")
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div
      id={`movie-card-${index}`}
      className="flex flex-col h-full rounded-2xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-sm overflow-hidden hover:border-zinc-700/80 transition-all duration-300 group"
    >
      {/* Decorative Ticket Stub / Header Pattern */}
      <div className="relative h-28 w-full bg-gradient-to-br from-zinc-800/60 to-zinc-900/30 overflow-hidden border-b border-zinc-800/60 flex items-center justify-between px-6">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:12px_12px] opacity-40"></div>
        
        {/* Film initials badge */}
        <div className="w-14 h-14 rounded-xl bg-zinc-950 flex items-center justify-center border border-zinc-800/50 shadow-inner group-hover:scale-105 transition-transform duration-300">
          <span className="font-mono text-xl font-bold tracking-widest text-indigo-400">
            {getInitials(movie.title)}
          </span>
        </div>

        {/* Glow Rating Gauge */}
        <div className="text-right">
          <span className="text-[10px] uppercase tracking-widest text-[#a0a5b5] font-mono block mb-1">
            Vibe Compatibility
          </span>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-mono text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
            {movie.vibe_score}
          </div>
        </div>

        {/* Cinematic Ticket Cutouts */}
        <div className="absolute left-[-8px] bottom-[-8px] w-4 h-4 rounded-full bg-[#0b0c10] border border-zinc-800"></div>
        <div className="absolute right-[-8px] bottom-[-8px] w-4 h-4 rounded-full bg-[#0b0c10] border border-zinc-800"></div>
      </div>

      {/* Movie Meta Information */}
      <div className="p-6 flex-1 flex flex-col space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-zinc-400 text-xs">
            <Calendar className="w-3.5 h-3.5" />
            <span>{movie.year}</span>
          </div>
          <h3 className="font-display font-semibold text-lg text-white group-hover:text-indigo-300 transition-colors duration-200 leading-snug">
            {movie.title}
          </h3>
        </div>

        {/* Genre Tags */}
        <div className="flex flex-wrap gap-1.5">
          {movie.genres.map((genre, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-mono tracking-wide bg-zinc-900 border border-zinc-850 text-zinc-430"
            >
              <Tag className="w-2.5 h-2.5 opacity-60 text-zinc-500" />
              {genre}
            </span>
          ))}
        </div>

        {/* Tailored Explanation */}
        <div className="space-y-2 flex-1 pt-1 border-t border-zinc-800/40">
          <div className="flex items-center gap-1 text-zinc-400">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-[11px] uppercase tracking-wider font-mono">Why this matches</span>
          </div>
          <p className="text-sm text-zinc-330 leading-relaxed font-sans font-light">
            {movie.why_it_fits}
          </p>
        </div>

        {/* Streaming / Viewing Ritual */}
        <div className="mt-auto p-4 rounded-xl bg-zinc-950/45 border border-zinc-850 flex items-start gap-3">
          <Tv className="w-4 h-4 text-emerald-450 mt-0.5 flex-shrink-0" />
          <div className="space-y-0.5">
            <span className="text-[10px] text-emerald-400 font-mono tracking-wider block uppercase">
              Streaming Ritual
            </span>
            <p className="text-xs text-zinc-400 italic font-mono">
              {movie.streaming_vibe}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

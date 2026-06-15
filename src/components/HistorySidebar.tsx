import React from "react";
import { History, Sparkles, Trash2, ChevronRight, Film } from "lucide-react";
import { MovieVibeHistory } from "../types";

interface HistorySidebarProps {
  history: MovieVibeHistory[];
  onSelectHistory: (item: MovieVibeHistory) => void;
  onClearHistory: () => void;
  activeId?: string;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({
  history,
  onSelectHistory,
  onClearHistory,
  activeId
}) => {
  if (history.length === 0) {
    return (
      <div id="history-sidebar-empty" className="h-full flex flex-col items-center justify-center p-6 text-center text-zinc-500 space-y-3">
        <History className="w-8 h-8 text-zinc-700" />
        <div className="space-y-1">
          <p className="font-display font-medium text-sm text-zinc-400">No atmosphere logs yet</p>
          <p className="text-xs text-zinc-650 max-w-xs leading-normal">Your completed aesthetic recommendations will persist here for fast retrieval.</p>
        </div>
      </div>
    );
  }

  return (
    <div id="history-sidebar-content" className="h-full flex flex-col bg-zinc-950/20">
      {/* Title Header */}
      <div className="p-4 border-b border-zinc-900 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-indigo-400" />
          <h3 className="font-mono text-xs tracking-widest text-[#a0a5b5] uppercase">
            Aesthetic Registry
          </h3>
          <span className="text-[10px] font-mono bg-zinc-800 border border-zinc-750 px-1.5 py-0.2 rounded-full text-zinc-400">
            {history.length}
          </span>
        </div>
        <button
          onClick={onClearHistory}
          className="p-1 px-2 rounded-md hover:bg-rose-500/10 hover:text-rose-400 text-zinc-500 transition-all text-xs flex items-center gap-1 cursor-pointer font-mono"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </button>
      </div>

      {/* History Items list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {history.map((item) => {
          const isActive = item.id === activeId;
          const firstMovie = item.result.recommendations[0]?.title || "Recommendations";

          return (
            <button
              key={item.id}
              onClick={() => onSelectHistory(item)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-300 transform relative overflow-hidden flex flex-col space-y-2 cursor-pointer ${
                isActive
                  ? "border-indigo-500/50 bg-indigo-500/5 shadow-md scale-[1.01]"
                  : "border-zinc-850 bg-zinc-900/10 hover:bg-zinc-900/30 hover:border-zinc-800"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] font-mono text-zinc-500">
                  {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {isActive && (
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                  </span>
                )}
              </div>

              {/* Vibe Prompt Snippet */}
              <p className="text-xs font-sans text-zinc-300 leading-normal line-clamp-2 italic pr-4">
                "{item.prompt}"
              </p>

              {/* Film tags preview */}
              <div className="flex items-center gap-1.5 pt-1.5 border-t border-zinc-900 text-zinc-400 text-[10px] font-mono">
                <Film className="w-3 h-3 text-indigo-400" />
                <span className="text-[#a1a1a5] font-sans truncate flex-1 block">
                  {firstMovie} (+2 others)
                </span>
                <ChevronRight className="w-3.5 h-3.5 ml-auto text-zinc-650" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

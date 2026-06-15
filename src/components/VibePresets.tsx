import React from "react";

interface Preset {
  id: string;
  emoji: string;
  title: string;
  shortDesc: string;
  prompt: string;
  ambientColor: string; // Tailwind glow classes
}

const PRESETS: Preset[] = [
  {
    id: "neon-tokyo",
    emoji: "🌆",
    title: "Rainy Neon Tokyo",
    shortDesc: "Vaporwave, heavy synths, homesick but free",
    prompt: "Rainy late-night drive in a neon-lit Tokyo, heavy synthesizer music, feeling slightly homesick but free.",
    ambientColor: "from-fuchsia-600/20 to-indigo-600/20 shadow-fuchsia-500/10 hover:border-fuchsia-500/50"
  },
  {
    id: "sun-sunday",
    emoji: "☕",
    title: "Sun-Drenched Sunday",
    shortDesc: "Smell of coffee, nostalgic childhood memories",
    prompt: "Sun-drenched Sunday morning, smell of coffee, quiet nostalgia for lazy childhood days and endless warm horizons.",
    ambientColor: "from-amber-500/10 to-orange-500/10 shadow-amber-500/5 hover:border-amber-500/50"
  },
  {
    id: "space-dread",
    emoji: "🚀",
    title: "Deep Space Dread",
    shortDesc: "Fluorescent lights, cold silence, ticking count",
    prompt: "Cold fluorescent lights, empty metallic space corridors, echoing heavy silences, slow ticking countdown in an empty ship.",
    ambientColor: "from-emerald-600/15 to-cyan-700/15 shadow-emerald-500/5 hover:border-emerald-500/50"
  },
  {
    id: "autumn-woods",
    emoji: "🌲",
    title: "Foggy Autumn Woods",
    shortDesc: "Wet leaves, cozy sweater, acoustic guitar",
    prompt: "Walking through wet leaves in a foggy pine forest, cozy woolen sweaters, low acoustic guitars, comforting winter solitude.",
    ambientColor: "from-orange-800/20 to-emerald-850/25 shadow-orange-950/20 hover:border-amber-700/50"
  },
  {
    id: "retro-summer",
    emoji: "🕶️",
    title: "80s Retro Summer",
    shortDesc: "Polaroids, convertibles, retro synth pop",
    prompt: "Sunburned polaroid aesthetic, vintage convertible cruising at sundown, warm salt water breeze, cassette tape playing early 80s synth pop.",
    ambientColor: "from-pink-500/15 to-rose-450/15 shadow-pink-500/5 hover:border-pink-500/50"
  }
];

interface VibePresetsProps {
  onSelectPreset: (prompt: string) => void;
  disabled?: boolean;
}

export const VibePresets: React.FC<VibePresetsProps> = ({ onSelectPreset, disabled }) => {
  return (
    <div id="vibe-presets-container" className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
        <h3 className="text-xs font-mono tracking-widest text-[#a0a5b5] uppercase">
          Or step into a pre-curated atmosphere
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            id={`preset-btn-${preset.id}`}
            onClick={() => !disabled && onSelectPreset(preset.prompt)}
            disabled={disabled}
            className={`flex flex-col text-left p-4 rounded-xl border border-zinc-800/80 bg-zinc-900/40 relative overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${preset.ambientColor} cursor-pointer group disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl transition-transform duration-300 group-hover:rotate-12">{preset.emoji}</span>
              <h4 className="font-display font-medium text-sm text-[#f1f1f1] group-hover:text-white">
                {preset.title}
              </h4>
            </div>
            <p className="text-xs text-[#9aa0a6] leading-relaxed line-clamp-2">
              {preset.shortDesc}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

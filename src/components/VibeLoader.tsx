import React, { useState, useEffect } from "react";
import { Film, Sparkles, Sliders, Volume2, Video } from "lucide-react";

const LOADING_STEPS = [
  { text: "Deciphering emotional core & melancholy weight...", icon: Sparkles, color: "text-indigo-400" },
  { text: "Scanning visual color spaces & shadow ratios...", icon: Video, color: "text-rose-450" },
  { text: "Interpreting sonic architecture & soundtrack temp...", icon: Volume2, color: "text-teal-400" },
  { text: "Calibrating cultural era & pacing preferences...", icon: Sliders, color: "text-amber-400" },
  { text: "Filtering actual classic & contemporary film vaults...", icon: Film, color: "text-pink-400" }
];

export const VibeLoader: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % LOADING_STEPS.length);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  const StepIcon = LOADING_STEPS[currentStep].icon;

  return (
    <div id="vibe-loader-panel" className="flex flex-col items-center justify-center py-16 px-4 text-center max-w-lg mx-auto space-y-8">
      {/* Projector Glow animation */}
      <div className="relative flex items-center justify-center">
        <div className="absolute w-44 h-44 rounded-full bg-indigo-500/10 blur-[80px] animate-pulse"></div>
        <div className="absolute w-32 h-32 rounded-full bg-rose-500/10 blur-[60px]"></div>
        
        {/* Film projector symbol */}
        <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-zinc-900 border border-zinc-800 shadow-xl">
          <Film className="w-10 h-10 text-indigo-400 animate-spin" style={{ animationDuration: "8s" }} />
          
          {/* Beaming light effect */}
          <div className="absolute w-20 h-40 bg-gradient-to-r from-indigo-500/0 via-indigo-500/20 to-indigo-500/0 top-[-80px] origin-bottom -rotate-45 blur-md animate-pulse"></div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-display font-medium text-lg text-white">
          Developing Your Cinematic Path
        </h3>
        <p className="text-sm text-zinc-400 max-w-xs h-10 flex items-center justify-center gap-2 font-sans mx-auto transition-all duration-300">
          <StepIcon className={`w-4 h-4 ${LOADING_STEPS[currentStep].color} flex-shrink-0 animate-bounce`} />
          <span className="text-[#cdd1dc]">{LOADING_STEPS[currentStep].text}</span>
        </p>
      </div>

      {/* Retro film progress dashes */}
      <div className="flex justify-center gap-1.5 w-40">
        {LOADING_STEPS.map((_, idx) => (
          <div
            key={idx}
            className={`h-1 flex-1 rounded-full transition-all duration-500 ${
              idx <= currentStep ? "bg-indigo-500 scale-x-105" : "bg-zinc-800"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

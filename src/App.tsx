import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Film, 
  Sparkles, 
  History, 
  Send, 
  RefreshCw, 
  ArrowLeft, 
  AlertCircle,
  HelpCircle,
  X,
  Clapperboard,
  Tv,
  ExternalLink
} from "lucide-react";
import { VibeResponse, MovieVibeHistory } from "./types";
import { VibePresets } from "./components/VibePresets";
import { VibeLoader } from "./components/VibeLoader";
import { MovieCard } from "./components/MovieCard";
import { HistorySidebar } from "./components/HistorySidebar";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeResult, setActiveResult] = useState<VibeResponse | null>(null);
  const [activePrompt, setActivePrompt] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [history, setHistory] = useState<MovieVibeHistory[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("vibematch_history");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse local history:", e);
    }
  }, []);

  // Save history helper
  const saveHistory = (newHistory: MovieVibeHistory[]) => {
    setHistory(newHistory);
    try {
      localStorage.setItem("vibematch_history", JSON.stringify(newHistory));
    } catch (e) {
      console.error("Failed to save local history:", e);
    }
  };

  // Trigger vibe request to Express API
  const handleVibeMatch = async (vibePrompt: string) => {
    const trimmed = vibePrompt.trim();
    if (!trimmed) return;

    setIsLoading(true);
    setError(null);
    setPrompt(trimmed);

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "A secure server connection failed. Please retry.");
      }

      setActiveResult(data);
      setActivePrompt(trimmed);

      // Save to history
      const newHistoryItem: MovieVibeHistory = {
        id: crypto.randomUUID(),
        prompt: trimmed,
        timestamp: new Date().toISOString(),
        result: data
      };

      const updatedHistory = [newHistoryItem, ...history.filter(h => h.prompt.toLowerCase() !== trimmed.toLowerCase())];
      saveHistory(updatedHistory);
    } catch (err: any) {
      console.error("VibeMatch error:", err);
      setError(err.message || "Failed to parse theater archives. Check your network or API secrets.");
    } finally {
      setIsLoading(false);
    }
  };

  // Re-run recommendation for a previous search
  const handleSelectHistory = (item: MovieVibeHistory) => {
    setActiveResult(item.result);
    setActivePrompt(item.prompt);
    setPrompt(item.prompt);
    setError(null);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false); // Close drawer on mobile
    }
  };

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to absolute clear your curated atmosphere logs?")) {
      saveHistory([]);
      setActiveResult(null);
      setActivePrompt("");
    }
  };

  // Start with a clean slate
  const handleStartFresh = () => {
    setActiveResult(null);
    setActivePrompt("");
    setPrompt("");
    setError(null);
  };

  return (
    <div id="vibematch-workspace" className="min-h-screen flex flex-col bg-[#0b0c10] text-[#f1f1f1] selection:bg-indigo-500/30 selection:text-white font-sans antialiased">
      
      {/* Upper Navigation Bar */}
      <header id="main-header" className="border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-40 px-4 md:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.3)] border border-indigo-400/40">
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <h1 className="font-display font-semibold text-base tracking-wide text-white flex items-center gap-1.5">
              VIBEMATCH
              <span className="text-[10px] bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-mono tracking-wider px-1.5 py-0.2 rounded">
                PROMPT-TO-CINEMA
              </span>
            </h1>
          </div>
        </div>

        {/* Action controllers */}
        <div className="flex items-center gap-2">
          <button
            id="toggle-history-btn"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className={`p-2 rounded-lg border transition-all duration-300 flex items-center gap-2 text-xs font-mono cursor-pointer ${
              isSidebarOpen 
                ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-300" 
                : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 text-zinc-400 hover:text-white"
            }`}
          >
            <History className="w-4 h-4" />
            <span className="hidden md:inline">Logs ({history.length})</span>
          </button>
        </div>
      </header>

      {/* Primary Layout Engine */}
      <div className="flex-1 flex relative overflow-hidden">
        
        {/* Mobile Sidebar Overlay backdrops */}
        {isSidebarOpen && (
          <div 
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-30 lg:hidden transition-opacity duration-300 backdrop-blur-xs"
          ></div>
        )}

        {/* Slide-out History drawer */}
        <aside
          id="history-aside"
          className={`fixed lg:static top-0 bottom-0 left-0 w-80 lg:w-90 z-40 lg:z-10 bg-[#0f1115] lg:bg-transparent border-r border-zinc-900 transition-transform duration-300 ease-in-out h-full ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:hidden"
          }`}
        >
          <HistorySidebar
            history={history}
            onSelectHistory={handleSelectHistory}
            onClearHistory={handleClearHistory}
            activeId={history.find(h => h.prompt === activePrompt)?.id}
          />
        </aside>

        {/* Content Showcase Platform */}
        <main id="core-projection" className="flex-1 flex flex-col justify-start relative overflow-y-auto w-full px-4 md:px-8 py-8">
          
          {/* Main Background glow spheres */}
          <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none -z-10"></div>
          <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full bg-emerald-600/5 blur-[120px] pointer-events-none -z-10"></div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                key="error-panel"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="max-w-2xl mx-auto w-full mb-8"
              >
                <div className="p-5 rounded-2xl bg-rose-500/5 border border-rose-500/25 p-6 flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400">
                    <AlertCircle className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-2 flex-1">
                    <h3 className="font-display font-medium text-white text-base">Cinema Engine Diagnostic Error</h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-light">
                      {error}
                    </p>
                    {error.includes("GEMINI_API_KEY") && (
                      <div className="pt-3 border-t border-rose-500/10 text-xs text-zinc-400 leading-relaxed space-y-2">
                        <p className="font-semibold text-zinc-300">How to fix this issue:</p>
                        <ol className="list-decimal pl-4 space-y-1 font-mono">
                          <li>Click on the <span className="text-white font-sans font-semibold">Settings</span> option in the left nav panel.</li>
                          <li>Open the <span className="text-white font-sans font-semibold">Secrets</span> manager.</li>
                          <li>Insert your Gemini API key under the label <code className="text-indigo-300 bg-zinc-900 px-1 py-0.5 rounded">GEMINI_API_KEY</code>.</li>
                          <li>Press save and try matching your film vibe again!</li>
                        </ol>
                      </div>
                    )}
                    <button
                      onClick={() => setError(null)}
                      className="mt-2 text-xs font-mono text-rose-400 hover:text-rose-300 underline cursor-pointer"
                    >
                      Dismiss diagnosis
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {isLoading ? (
              <motion.div
                key="loading-panel"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="my-auto w-full"
              >
                <VibeLoader />
              </motion.div>
            ) : activeResult ? (
              /* THE REEDOM BOARD / RESULTS VIEWS */
              <motion.div
                key="results-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="max-w-6xl mx-auto w-full space-y-8"
              >
                {/* Result header */}
                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <button
                      onClick={handleStartFresh}
                      className="inline-flex items-center gap-2 p-1.5 px-3 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all text-xs font-mono cursor-pointer self-start"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Deconstruct another vibe
                    </button>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-zinc-500">Showing 3 sensory film keys</span>
                      <button
                        onClick={() => handleVibeMatch(activePrompt)}
                        className="inline-flex items-center gap-1.5 p-1.5 px-3 rounded-xl bg-zinc-900 border border-zinc-850 hover:border-zinc-700 text-[#c7cbdb] hover:text-white text-xs font-mono cursor-pointer transition-all active:scale-95"
                      >
                        <RefreshCw className="w-3 h-3 text-indigo-400" />
                        Regenerate Match
                      </button>
                    </div>
                  </div>

                  {/* Vibe Summary POET */}
                  <div className="p-8 rounded-2xl border border-zinc-850 bg-radial from-zinc-900/50 to-zinc-950/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/5 rounded-full blur-[60px] pointer-events-none"></div>
                    <div className="space-y-2.5 relative">
                      <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase block">
                        Vibe Analysis
                      </span>
                      <blockquote className="font-serif italic text-lg md:text-xl text-[#f3f4f6] font-light leading-relaxed pr-4">
                        "{activeResult.vibe_analysis}"
                      </blockquote>
                      <div className="flex items-center gap-2 pt-2 text-[10px] font-mono text-zinc-500">
                        <span>INPUT TRIGGER:</span>
                        <span className="text-zinc-300 font-sans italic">"{activePrompt}"</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Movies Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeResult.recommendations.map((movie, index) => (
                    <motion.div
                      key={movie.title}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.15 }}
                    >
                      <MovieCard movie={movie} index={index} />
                    </motion.div>
                  ))}
                </div>

                <div className="p-5 rounded-xl border border-zinc-850 bg-zinc-900/20 text-center max-w-md mx-auto">
                  <p className="text-xs text-zinc-450 leading-relaxed font-sans">
                    Didn't find what you were dreaming of? Try modifying your sensory prompt below to refine parameters like lighting, era, or pacing.
                  </p>
                  <button
                    onClick={() => {
                      setPrompt(activePrompt);
                      setActiveResult(null);
                    }}
                    className="mt-3 text-xs font-mono text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
                  >
                    Load dynamic prompt editor
                  </button>
                </div>
              </motion.div>
            ) : (
              /* INPUT AND ENTRY DESKTOP VIEW */
              <motion.div
                key="input-panel"
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-4xl mx-auto w-full my-auto space-y-12 py-6"
              >
                {/* Visual Intro */}
                <div className="text-center space-y-3.5 max-w-2xl mx-auto">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
                    <Clapperboard className="w-3.5 h-3.5 text-indigo-400" />
                    Midnight Cinema Core Engine
                  </div>
                  <h2 className="font-display font-semibold text-3xl md:text-5xl text-white tracking-tight leading-none">
                    Map Your Mood <br />
                    <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-rose-400 bg-clip-text text-transparent">
                      Into Pure Cinema
                    </span>
                  </h2>
                  <p className="text-sm md:text-base text-zinc-400 font-light leading-relaxed">
                    Translate abstract, emotional, and sensory prompts into 3 hyper-curated, real movie masterpieces. Paint with lighting details, music pacing, or era nostalgic cues.
                  </p>
                </div>

                {/* Broad Interactive form entry */}
                <form
                  id="vibe-prompt-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleVibeMatch(prompt);
                  }}
                  className="space-y-4"
                >
                  <div className="p-1 rounded-2xl bg-zinc-900 border border-zinc-800 focus-within:border-indigo-500/50 shadow-2xl transition-all duration-300 flex flex-col gap-2 relative">
                    <textarea
                      id="vibe-text-input"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Describe your atmosphere... (e.g. Foggy, wet cobblestone streets in Victorian London, heavy gas lamps, clock ticking, shadows lingering with mystery, classical violin chords echoing)"
                      className="w-full h-32 md:h-28 px-4 py-3 bg-transparent text-sm md:text-base text-white placeholder-zinc-550 border-0 outline-0 focus:ring-0 resize-none font-light leading-relaxed"
                      maxLength={400}
                    />

                    {/* Bottom utilities area */}
                    <div className="flex items-center justify-between border-t border-zinc-900 p-2 pt-3">
                      <span className="text-[11px] text-zinc-500 font-mono pl-2">
                        {prompt.length}/400 characters
                      </span>

                      <button
                        type="submit"
                        disabled={prompt.trim().length === 0}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-mono text-xs font-medium cursor-pointer disabled:cursor-not-allowed transition-all shadow-[0_4px_15px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_20px_rgba(99,102,241,0.4)]"
                      >
                        Match Cine-Vibe
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </form>

                {/* Preset Scenery Selectors */}
                <VibePresets
                  onSelectPreset={(presetText) => {
                    handleVibeMatch(presetText);
                  }}
                  disabled={isLoading}
                />

                {/* Footnote tips */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-zinc-900 pt-8 text-xs text-zinc-500 leading-normal">
                  <div className="flex gap-2.5">
                    <Sparkles className="w-4.5 h-4.5 text-indigo-500 flex-shrink-0" />
                    <p>
                      <strong>Abstract analysis</strong>: Our AI interprets sensory details—rather than standard genres—to locate underlying visual temperature and moods.
                    </p>
                  </div>
                  <div className="flex gap-2.5">
                    <Tv className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0" />
                    <p>
                      <strong>Watching Rituals</strong>: Each matching film includes details on ideal sound environments or beverages to maximize theatrical alignment.
                    </p>
                  </div>
                  <div className="flex gap-2.5">
                    <Clapperboard className="w-4.5 h-4.5 text-rose-500 flex-shrink-0" />
                    <p>
                      <strong>Real films only</strong>: Deep scanning indexes strictly legitimate films, guaranteeing you don't receive fictitious suggestions.
                    </p>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

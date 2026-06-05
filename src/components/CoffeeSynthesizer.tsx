import React, { useState } from "react";
import { SynthesizedCoffee, AmbientMood } from "../types";
import { Sparkles, Brain, Code, Rocket, Compass, Loader2, ArrowRight, CupSoda, Flame, Lightbulb } from "lucide-react";

interface CoffeeSynthesizerProps {
  activeMood: AmbientMood;
  onInitiateBrew: (brewItem: {
    name: string;
    tagline: string;
    caffeineMg: number;
    sweetness: string;
    temperature: string;
    colorScheme: {
      primary: string;
      secondary: string;
      glow: string;
    };
    ingredients: { name: string; percentage: number }[];
  }) => void;
}

const PRESET_MOODS = [
  {
    label: "Advanced Quantum Study",
    prompt: "I need intense neural focus to study quantum mechanics and string theory. I need high calculation power and extreme mental clarity.",
    icon: <Code className="w-4 h-4 text-[#00f2fe]" />
  },
  {
    label: "Hyperdrive Post-Travel Recompression",
    prompt: "Feeling highly jet-lagged after an interstellar warp flight. I need gentle physical soothing, restoration, and structural hydration.",
    icon: <Rocket className="w-4 h-4 text-[#bf5af2]" />
  },
  {
    label: "Cybernetic Design Spark",
    prompt: "I want to design complex orbital architecture. I need wild, expansive, non-linear creativity and sensory enhancement.",
    icon: <Lightbulb className="w-4 h-4 text-[#ff9f0a]" />
  },
  {
    label: "Deep Void Meditation",
    prompt: "I want to relax in perfect tranquility and absolute emptiness, contemplating deep space stillness with no stress.",
    icon: <Compass className="w-4 h-4 text-[#30d158]" />
  }
];

export const CoffeeSynthesizer: React.FC<CoffeeSynthesizerProps> = ({
  activeMood,
  onInitiateBrew,
}) => {
  const [moodInput, setMoodInput] = useState<string>("");
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [synthesisLogs, setSynthesisLogs] = useState<string[]>([]);
  const [synthesizedCoffee, setSynthesizedCoffee] = useState<SynthesizedCoffee | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runLogsSimulation = () => {
    setSynthesisLogs(["Initiating neural sync sequence..."]);
    
    const logs = [
      "Accessing Standard Molecular Catalog (year 2342)...",
      "Scanning baseline user neuro-state in real-time...",
      "Calibrating particle laser energy fields...",
      "Structuring high-caffeine molecular coordinates...",
      "Synthesizing celestial aroma matrices...",
      "Complete! Rendering customized recipe specifications..."
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setSynthesisLogs((prev) => [...prev, `${log}`]);
      }, (index + 1) * 600);
    });
  };

  const handleSynthesize = async (promptText: string) => {
    const finalPrompt = promptText || moodInput;
    if (!finalPrompt.trim()) return;

    setIsSynthesizing(true);
    setErrorMessage(null);
    setSynthesizedCoffee(null);
    runLogsSimulation();

    try {
      const response = await fetch("/api/synthesize-coffee", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mood: finalPrompt,
          aestheticColor: activeMood.name,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Synthesis service failed.");
      }

      const data = await response.json();
      
      // Delay setting coffee to let beautiful simulation logs finish
      setTimeout(() => {
        setSynthesizedCoffee(data);
        setIsSynthesizing(false);
      }, 4300);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Warp field unstable. Could not establish communication with barista AI.");
      setIsSynthesizing(false);
    }
  };

  const handleApplyPreset = (promptText: string) => {
    setMoodInput(promptText);
    handleSynthesize(promptText);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Input panel (LHS) */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase">Aether Molecular Lab</span>
          <h3 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            AI Molecular Synthesizer
          </h3>
          <p className="text-sm text-gray-400">
            Tell the cybernetic brain your current cognitive state or biological desires. Gemini will compute a customized, physics-grounded coffee creation.
          </p>
        </div>

        {/* Input box */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-2xl p-5 flex flex-col gap-4 relative">
          <textarea
            value={moodInput}
            onChange={(e) => setMoodInput(e.target.value)}
            disabled={isSynthesizing}
            placeholder="Type your state (e.g., 'Exhausted after quantum coding session, need bright mental rejuvenation and smooth jitterfree alertness...')"
            className="w-full h-32 bg-black/50 border border-white/10 rounded-xl p-4 text-sm text-gray-100 placeholder-white/20 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 transition-all resize-none leading-relaxed"
          />

          <div className="flex justify-between items-center">
            <span className="font-mono text-[9px] text-[#00f3ff] uppercase tracking-wide flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f3ff] animate-pulse" /> Ready For Synthesis
            </span>
            <button
              id="synthesize-brew-submit"
              disabled={isSynthesizing || !moodInput.trim()}
              onClick={() => handleSynthesize("")}
              className={`font-display text-xs font-semibold py-2.5 px-5 rounded-lg flex items-center gap-2 transition-all cursor-pointer ${
                isSynthesizing || !moodInput.trim()
                  ? "bg-white/10 text-gray-500 cursor-not-allowed border border-white/5"
                  : "bg-[#00f3ff] hover:bg-[#00dcf0] text-black shadow-lg shadow-[#00f3ff]/20"
              }`}
            >
              {isSynthesizing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Synthesizing...
                </>
              ) : (
                <>
                  Compute Molecular Recipe <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Presets Grid */}
        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs text-white/40 uppercase tracking-widest flex items-center gap-1.5">
            <Brain className="w-4 h-4" /> Cognitive Presets
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PRESET_MOODS.map((preset, idx) => (
              <button
                key={idx}
                id={`preset-mood-${idx}`}
                disabled={isSynthesizing}
                onClick={() => handleApplyPreset(preset.prompt)}
                className={`p-4 rounded-xl border text-left bg-black/40 hover:bg-white/[0.02] border-white/10 hover:border-white/20 transition-all flex flex-col gap-2 group cursor-pointer ${
                  isSynthesizing ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                <div className="p-1.5 rounded bg-white/[0.04] border border-white/10 w-fit group-hover:bg-white/[0.05]">
                  {preset.icon}
                </div>
                <span className="font-display font-medium text-xs text-white group-hover:text-[#00f3ff] transition-colors leading-relaxed">
                  {preset.label}
                </span>
                <span className="font-mono text-[9px] text-gray-500 line-clamp-2 uppercase">
                  {preset.prompt}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Synthesis Display Section (RHS) */}
      <div className="lg:col-span-7 flex flex-col justify-center">
        {isSynthesizing ? (
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[480px] scanline-effect shadow-2xl">
            <div className="relative mb-6">
              <Loader2 className="w-16 h-16 text-[#00f3ff] animate-spin opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Brain className="w-6 h-6 text-white animate-pulse" />
              </div>
            </div>
            
            <span className="font-display font-bold text-lg text-white mb-2">
              Synthesizing Bio-Crystalline Molecular Grid
            </span>
            <p className="text-xs text-gray-400 max-w-[320px] mb-6 leading-relaxed">
              Gemini AI is designing structural ingredients and fluid viscosities for your optimized cup of coffee.
            </p>

            {/* Cyberpunk log system output */}
            <div className="w-full max-w-sm bg-black/70 rounded-xl p-4 border border-white/10 text-left font-mono text-[10px] text-gray-500 flex flex-col gap-1.5 overflow-hidden">
              {synthesisLogs.map((log, idx) => (
                <div key={idx} className="flex gap-2 items-start animate-fade-in">
                  <span className="text-[#00f3ff]/80 shrink-0 select-none">❯</span>
                  <span className="text-gray-300">{log}</span>
                </div>
              ))}
            </div>
          </div>
        ) : errorMessage ? (
          <div className="bg-white/5 border border-red-500/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[480px]">
            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
              <span className="text-red-500 font-mono text-xl font-bold">!</span>
            </div>
            <h4 className="font-display font-medium text-white mb-2">Molecular Lab Malfunction</h4>
            <p className="text-xs text-gray-400 max-w-[300px] mb-4 leading-relaxed">{errorMessage}</p>
            <button
              onClick={() => handleSynthesize("")}
              className="bg-white/10 border border-white/15 px-4 py-2 rounded-lg font-mono text-xs text-white hover:bg-white/15 cursor-pointer"
            >
              Re-attempt Synthesis
            </button>
          </div>
        ) : synthesizedCoffee ? (
          <div 
            className="bg-white/5 backdrop-blur-2xl border rounded-2xl p-6 relative overflow-hidden transition-all duration-500 min-h-[480px] shadow-2xl"
            style={{ 
              borderColor: `${synthesizedCoffee.colorScheme.primary}33`,
              boxShadow: `0 0 35px ${synthesizedCoffee.colorScheme.glow}` 
            }}
          >
            {/* Ambient liquid backdrop preview */}
            <div 
              className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 filter blur-3xl pointer-events-none pulse-glow"
              style={{ backgroundColor: synthesizedCoffee.colorScheme.primary }}
            />

            {/* Title block */}
            <div className="flex flex-col gap-1 mb-5 pb-5 border-b border-white/10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#00f3ff] uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: synthesizedCoffee.colorScheme.primary }} />
                  Lab Formula Approved
                </span>
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white">
                  Formula No. {Math.floor(Math.random() * 900000 + 100000)}
                </span>
              </div>
              <h4 className="font-display font-extrabold text-2xl text-white mt-1">
                {synthesizedCoffee.name}
              </h4>
              <p className="text-sm font-light text-gray-300 italic">
                "{synthesizedCoffee.tagline}"
              </p>
            </div>

            {/* Ingredient custom layout with visual charts */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
              {/* Chart (LHS) */}
              <div className="md:col-span-7 flex flex-col gap-3">
                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Molecular Components</span>
                
                <div className="flex flex-col gap-4">
                  {synthesizedCoffee.ingredients.map((ing, idx) => (
                    <div key={idx} className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-white/80 font-medium">{ing.name}</span>
                        <span className="font-mono text-[#00f3ff] text-[11px]">{ing.percentage}%</span>
                      </div>
                      {/* Bar graph */}
                      <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden border border-white/10">
                        <div 
                          className="h-full rounded-full transition-all duration-1000"
                          style={{ 
                            width: `${ing.percentage}%`,
                            background: `linear-gradient(90deg, ${synthesizedCoffee.colorScheme.primary}, ${synthesizedCoffee.colorScheme.secondary || '#9b5de5'})`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specs Capsule (RHS) */}
              <div className="md:col-span-5 flex flex-col gap-3">
                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Fluid Physics Metrics</span>
                
                <div className="bg-black/30 rounded-xl p-4 border border-white/10 flex flex-col gap-3.5 text-xs font-mono">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-gray-400">CAFFEINE</span>
                    <span className="text-white font-semibold text-[#ff9f0a]">{synthesizedCoffee.caffeineMg} mg</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-gray-400">SWEETNESS</span>
                    <span className="text-white text-right leading-none truncate max-w-[120px]">{synthesizedCoffee.sweetness}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">THERMALS</span>
                    <span className="text-white text-right leading-none truncate max-w-[120px]">{synthesizedCoffee.temperature}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tasting Notes */}
            <div className="bg-white/[0.04] border border-white/10 hover:border-white/20 rounded-xl p-4 mb-6 transition-all">
              <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block mb-1">
                Cognitive & Sensory Profile
              </span>
              <p className="text-xs text-gray-300 leading-relaxed">
                {synthesizedCoffee.tastingNotes}
              </p>
            </div>

            {/* Quantum Steps */}
            <div className="flex flex-col gap-2 mb-8">
              <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">Synthesis Steps</span>
              <div className="space-y-2">
                {synthesizedCoffee.brewingInstructions.map((step, idx) => (
                  <div key={idx} className="flex gap-3 text-xs items-start leading-relaxed">
                    <span className="font-mono text-[11px] text-[#00f3ff] bg-white/[0.06] border border-white/10 rounded w-5 h-5 flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-gray-400">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <button
                id="brew-synthesized-submit-btn"
                onClick={() => onInitiateBrew({
                  name: synthesizedCoffee.name,
                  tagline: synthesizedCoffee.tagline,
                  caffeineMg: synthesizedCoffee.caffeineMg,
                  sweetness: synthesizedCoffee.sweetness,
                  temperature: synthesizedCoffee.temperature,
                  colorScheme: synthesizedCoffee.colorScheme,
                  ingredients: synthesizedCoffee.ingredients,
                })}
                className="flex-1 bg-white hover:bg-gray-100 text-black py-3 rounded-xl font-display font-medium text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-white/5"
              >
                <CupSoda className="w-4 h-4" /> Set Up Machine & Brew
              </button>
            </div>
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 border-dashed flex flex-col items-center justify-center text-center min-h-[480px]">
            <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-4 bg-white/[0.02]">
              <Brain className="w-8 h-8 text-white/30 animate-pulse" />
            </div>
            <h4 className="font-display font-medium text-gray-400 mb-1">Lab Reactor Idle</h4>
            <p className="text-xs text-gray-500 max-w-[280px] leading-relaxed">
              Input a personalized prompt in the left terminal, or click one of the cognitive presets to instruct the AI molecular barista.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

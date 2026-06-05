import React from "react";
import { AmbientMood } from "../types";
import { AMBIENT_MOODS } from "../data";
import { Sparkles, Sun, Moon, Zap, MoonStar } from "lucide-react";

interface AmbientSelectorProps {
  activeMood: AmbientMood;
  onMoodChange: (mood: AmbientMood) => void;
}

export const AmbientSelector: React.FC<AmbientSelectorProps> = ({
  activeMood,
  onMoodChange,
}) => {
  // Map icons helper
  const getMoodIcon = (id: string, color: string) => {
    switch (id) {
      case "cosmic-ultraviolet":
        return <Sparkles className="w-5 h-5 text-[#bf5af2]" />;
      case "cyberpunk-cyan":
        return <Zap className="w-5 h-5 text-[#00f2fe]" />;
      case "solar-amber":
        return <Sun className="w-5 h-5 text-[#ff9f0a]" />;
      case "aurora-mint":
        return <MoonStar className="w-5 h-5 text-[#30d158]" />;
      default:
        return <Moon className="w-5 h-5 text-gray-300" />;
    }
  };

  return (
    <div id="ambient-mood-panel" className="bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-2xl p-6 relative overflow-hidden">
      {/* Decorative circuitry line */}
      <div 
        className="absolute top-0 left-0 right-0 h-[1.5px] transition-all duration-700" 
        style={{
          background: `linear-gradient(90deg, transparent, ${activeMood.primaryColor}, transparent)`
        }}
      />
      
      <div className="flex flex-col gap-1 mb-6">
        <span className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase">Ambient Matrix Control</span>
        <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
          Lounge Ambient Aura
        </h3>
        <p className="text-sm text-gray-400">
          Calibrate the photon field, neon intensity, and atmospheric glass filtration of the AETHER Lounge.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {AMBIENT_MOODS.map((mood) => {
          const isActive = mood.id === activeMood.id;
          return (
            <button
              key={mood.id}
              id={`mood-btn-${mood.id}`}
              onClick={() => onMoodChange(mood)}
              className={`flex flex-col text-left p-4 rounded-xl border transition-all duration-300 relative group cursor-pointer ${
                isActive
                  ? "bg-white/[0.06] border-white/30 shadow-lg"
                  : "bg-black/40 border-white/10 hover:border-white/20 hover:bg-white/[0.03]"
              }`}
            >
              {/* Active glow backing indicator */}
              {isActive && (
                <div 
                  className="absolute inset-0 rounded-xl opacity-10 pointer-events-none filter blur-md transition-all"
                  style={{ backgroundColor: mood.primaryColor }}
                />
              )}

              <div className="flex items-center justify-between mb-3">
                <div 
                  className="p-2 rounded-lg bg-white/[0.04] border border-white/10 group-hover:border-white/20 transition-colors"
                >
                  {getMoodIcon(mood.id, mood.primaryColor)}
                </div>
                {/* Micro LED glowing circular dot */}
                <span 
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    backgroundColor: mood.primaryColor,
                    boxShadow: isActive ? `0 0 10px ${mood.primaryColor}` : 'none',
                    opacity: isActive ? 1 : 0.3
                  }}
                />
              </div>

              <span className="font-display font-medium text-sm text-white mb-1 group-hover:text-white/90 transition-colors">
                {mood.name}
              </span>
              <span className="font-mono text-[10px] text-gray-500 line-clamp-2 md:line-clamp-none lg:line-clamp-2 uppercase tracking-wide leading-relaxed">
                {mood.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

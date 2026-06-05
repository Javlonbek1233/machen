import React, { useState } from "react";
import { SignatureDrink, AmbientMood } from "../types";
import { SIGNATURE_DRINKS } from "../data";
import { Sparkles, Thermometer, Zap, Flame, Eye, EyeOff, Check, RotateCcw } from "lucide-react";

interface SignatureMenuProps {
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

export const SignatureMenu: React.FC<SignatureMenuProps> = ({
  activeMood,
  onInitiateBrew,
}) => {
  const [selectedDrinkId, setSelectedDrinkId] = useState<string | null>(null);
  const [customCaffeine, setCustomCaffeine] = useState<number>(100);
  const [customSweetness, setCustomSweetness] = useState<string>("Balanced Starlight");
  const [customTemp, setCustomTemp] = useState<string>("Supercritical 94°C");

  const drinkDetail = SIGNATURE_DRINKS.find((d) => d.id === selectedDrinkId);

  const initCustomization = (drink: SignatureDrink) => {
    setSelectedDrinkId(drink.id);
    setCustomCaffeine(drink.caffeineMg);
    setCustomSweetness(drink.sweetness);
    setCustomTemp(drink.temperature);
  };

  const handleTriggerBrew = () => {
    if (!drinkDetail) return;
    
    // Parse standard percentage list
    const ingredientsFormatted = drinkDetail.ingredients.map((ing) => {
      const match = ing.match(/(.*)\s\((\d+)%\)/);
      return {
        name: match ? match[1].trim() : ing,
        percentage: match ? parseInt(match[2]) : 30,
      };
    });

    onInitiateBrew({
      name: drinkDetail.name,
      tagline: drinkDetail.tagline,
      caffeineMg: customCaffeine,
      sweetness: customSweetness,
      temperature: customTemp,
      colorScheme: {
        primary: drinkDetail.visualAccent,
        secondary: "#ffffff",
        glow: drinkDetail.glowColor,
      },
      ingredients: ingredientsFormatted,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* List section */}
      <div className="lg:col-span-2 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase">AETHER Molecular Brews</span>
            <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
              Signature Creations
            </h3>
          </div>
          <span className="font-mono text-xs px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#00f3ff]">
            Available Now: {SIGNATURE_DRINKS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SIGNATURE_DRINKS.map((drink) => {
            const isSelected = selectedDrinkId === drink.id;
            return (
              <div
                key={drink.id}
                id={`drink-card-${drink.id}`}
                className={`flex flex-col rounded-xl bg-white/5 backdrop-blur-2xl border overflow-hidden group transition-all duration-300 ${
                  isSelected
                    ? "border-white/30 bg-white/[0.08] shadow-2xl"
                    : "border-white/10 hover:border-white/20 hover:bg-white/[0.02]"
                }`}
                style={{
                  boxShadow: isSelected ? `0 0 20px ${drink.glowColor}` : "none",
                }}
              >
                {/* Drink Image container with neon border header */}
                <div className="relative h-48 overflow-hidden bg-black/40">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f14] to-transparent opacity-85" />
                  
                  {/* Floating price capsule */}
                  <span className="absolute top-3 right-3 font-mono text-xs px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/10">
                    {drink.price}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-display font-medium text-lg text-white group-hover:text-[#00f3ff] transition-colors">
                        {drink.name}
                      </h4>
                      <span 
                        className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" 
                        style={{ backgroundColor: drink.visualAccent, boxShadow: `0 0 8px ${drink.visualAccent}` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] text-[#00f3ff]/80 uppercase tracking-widest mb-3 block">
                      {drink.tagline}
                    </span>
                    <p className="text-sm text-gray-400 line-clamp-3 mb-4 leading-relaxed">
                      {drink.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                    <button
                      id={`customize-btn-${drink.id}`}
                      onClick={() => initCustomization(drink)}
                      className={`flex-1 text-center py-2 px-3 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                        isSelected
                          ? "bg-white text-black font-semibold"
                          : "bg-white/5 text-gray-200 border border-white/10 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {isSelected ? "Active Preset" : "Configure Parameters"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Customization Side Panel */}
      <div className="lg:col-span-1">
        {selectedDrinkId && drinkDetail ? (
          <div className="sticky top-6 p-6 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 flex flex-col justify-between h-full relative overflow-hidden shadow-2xl">
            {/* Ambient reflective glow border inside the card */}
            <div 
              className="absolute top-0 bottom-0 left-0 w-[2px]"
              style={{ backgroundColor: drinkDetail.visualAccent }}
            />

            <div>
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                <div>
                  <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Calibration Unit</span>
                  <h4 className="font-display text-lg font-bold text-white mt-0.5">
                    {drinkDetail.name}
                  </h4>
                </div>
                <button 
                  onClick={() => setSelectedDrinkId(null)}
                  className="p-1 rounded bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Composition Spec Lists */}
              <div className="flex flex-col gap-3 mb-6">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">Default Molecular Base</span>
                <div className="bg-black/30 rounded-xl p-3 border border-white/10 flex flex-col gap-2">
                  {drinkDetail.ingredients.map((ing, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <span className="text-gray-400 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: drinkDetail.visualAccent }} />
                        {ing}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sliders for Customization */}
              <div className="flex flex-col gap-5">
                {/* Caffeine calibrator */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1">
                      <Zap className="w-3 h-3 text-[#ff9f0a]" /> Nano-Caffeine dosage
                    </span>
                    <span className="font-mono text-white font-medium">{customCaffeine} mg</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="300"
                    step="10"
                    value={customCaffeine}
                    onChange={(e) => setCustomCaffeine(parseInt(e.target.value))}
                    className="w-full accent-white bg-white/10 rounded-lg appearance-none h-1.5 cursor-ew-resize"
                  />
                  <div className="flex justify-between font-mono text-[9px] text-gray-500">
                    <span>20mg (Zen)</span>
                    <span>300mg (Supersonic)</span>
                  </div>
                </div>

                {/* Sweetness Selector */}
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs text-gray-400 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#00f3ff]" /> Sweetness Accentuation
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    {[
                      "Absolute Zero",
                      "Low Synth-Honey",
                      "Balanced Starlight",
                      "Solar Crystallized"
                    ].map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setCustomSweetness(mode)}
                        className={`py-1.5 px-2 rounded-lg border text-left font-mono transition-all truncate cursor-pointer ${
                          customSweetness === mode
                            ? "bg-white/10 text-[#00f3ff] border-white/20"
                            : "bg-black/20 text-gray-400 border-white/5 hover:border-white/10 hover:text-gray-300"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Temperature settings */}
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs text-gray-400 uppercase tracking-wider flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-[#ff453a]" /> Thermal Environment
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    {[
                      "Stellar Absolute 4°C",
                      "Lounge Aura 23°C",
                      "Supercritical 94°C",
                      "Hyperthermic 98°C"
                    ].map((temp) => (
                      <button
                        key={temp}
                        onClick={() => setCustomTemp(temp)}
                        className={`py-1.5 px-2 rounded-lg border text-left font-mono transition-all truncate cursor-pointer ${
                          customTemp === temp
                            ? "bg-white/10 text-white border-white/20"
                            : "bg-black/20 text-gray-400 border-white/5 hover:border-white/10 hover:text-gray-300"
                        }`}
                      >
                        {temp}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Brew button */}
            <div className="mt-8 pt-4 border-t border-white/10 flex flex-col gap-2">
              <button
                id="brew-signature-action-btn"
                onClick={handleTriggerBrew}
                className="w-full bg-white hover:bg-gray-100 text-black py-3 rounded-xl font-display font-medium text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-white/5"
              >
                <Flame className="w-4 h-4 fill-black" />
                Initiate Quantum Brew
              </button>
              <p className="text-[10px] text-gray-500 text-center font-mono uppercase">
                Ready to synthesize with active lasers
              </p>
            </div>
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 border-dashed flex flex-col items-center justify-center text-center h-full min-h-[350px]">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center mb-4 bg-white/[0.02]">
              <Sparkles className="w-5 h-5 text-gray-500" />
            </div>
            <h4 className="font-display font-medium text-gray-400 mb-1">
              Select a Creation
            </h4>
            <p className="text-xs text-gray-500 max-w-[200px] leading-relaxed">
              Choose one of our premium signature blends to open the molecular adjustment panel and brew.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

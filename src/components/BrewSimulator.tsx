import React, { useState, useEffect, useRef } from "react";
import { AmbientMood } from "../types";
import { Flame, Play, Volume2, VolumeX, ShieldAlert, CheckCircle, RefreshCw, Layers } from "lucide-react";

interface BrewItem {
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
}

interface BrewSimulatorProps {
  activeMood: AmbientMood;
  brewItem: BrewItem | null;
  onBrewComplete: (order: {
    name: string;
    tagline: string;
    caffeineMg: number;
    sweetness: string;
    temperature: string;
    colorScheme?: { primary: string; secondary: string; glow: string };
  }) => void;
  onCancel: () => void;
}

export const BrewSimulator: React.FC<BrewSimulatorProps> = ({
  activeMood,
  brewItem,
  onBrewComplete,
  onCancel,
}) => {
  const [progress, setProgress] = useState<number>(0);
  const [activeStep, setActiveStep] = useState<string>("Standby - Awaiting Formula");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [isBrewing, setIsBrewing] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const timerRef = useRef<any>(null);

  // Stop sound helper
  const stopSynthSound = () => {
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
      } catch (e) {}
      oscillatorRef.current.disconnect();
      oscillatorRef.current = null;
    }
  };

  // Start sound helper (Futuristic molecular humming)
  const startSynthSound = (freqBase: number) => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      
      stopSynthSound();

      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freqBase, ctx.currentTime);
      // LFO frequency sweep for modern sci-fi hum
      osc.frequency.linearRampToValueAtTime(freqBase * 1.5, ctx.currentTime + 4);
      
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 5);

      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      oscillatorRef.current = osc;
      gainNodeRef.current = gain;
    } catch (err) {
      console.error("Web Audio failed initialization: ", err);
    }
  };

  useEffect(() => {
    return () => {
      stopSynthSound();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Handle Mute/Unmute real-time
  useEffect(() => {
    if (!soundEnabled) {
      stopSynthSound();
    } else if (isBrewing) {
      startSynthSound(120);
    }
  }, [soundEnabled]);

  const handleStartBrew = () => {
    if (!brewItem) return;
    setIsBrewing(true);
    setProgress(0);
    setActiveStep("Calibrating molecular containment magnetic clamps...");
    startSynthSound(90);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2;
        if (next >= 100) {
          clearInterval(timerRef.current);
          setIsBrewing(false);
          setActiveStep("Matrix stabilized. Safe to retrieve cup.");
          stopSynthSound();
          
          // Double chime chord on completion
          if (soundEnabled && audioCtxRef.current) {
            try {
              const ctx = audioCtxRef.current;
              const ch1 = ctx.createOscillator();
              const ch2 = ctx.createOscillator();
              const gain = ctx.createGain();
              
              ch1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
              ch2.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
              gain.gain.setValueAtTime(0.02, ctx.currentTime);
              gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
              
              ch1.connect(gain);
              ch2.connect(gain);
              gain.connect(ctx.destination);
              ch1.start();
              ch2.start();
              ch1.stop(ctx.currentTime + 1.5);
              ch2.stop(ctx.currentTime + 1.5);
            } catch (e) {}
          }

          return 100;
        }

        // Handle text phases
        if (next < 25) {
          setActiveStep("Aligning quantum electromagnetic particles (9.2 GigaBars)...");
          if (next % 10 === 0) startSynthSound(100 + next);
        } else if (next < 55) {
          setActiveStep("Condensing molecular caffeine under 15 Tesla field confinement...");
          if (next % 10 === 0) startSynthSound(180 + next);
        } else if (next < 80) {
          setActiveStep("Structuring flavor lattices and vaporizing stardust sugar crystals...");
          if (next % 10 === 0) startSynthSound(240 - next);
        } else {
          setActiveStep("Sprinkling bioluminescent micro-particles and applying thermal sealing...");
          if (next % 10 === 0) startSynthSound(160);
        }

        return next;
      });
    }, 120);
  };

  const handleCollectCup = () => {
    if (!brewItem) return;
    onBrewComplete({
      name: brewItem.name,
      tagline: brewItem.tagline,
      caffeineMg: brewItem.caffeineMg,
      sweetness: brewItem.sweetness,
      temperature: brewItem.temperature,
      colorScheme: brewItem.colorScheme,
    });
    setProgress(0);
    setIsBrewing(false);
    setActiveStep("Standby - Awaiting Formula");
  };

  const getLiquidHeight = () => {
    return `${progress}%`;
  };

  return (
    <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[500px] shadow-2xl">
      {/* Dynamic top gradient light strip based on active drink */}
      <div 
        className="absolute top-0 left-0 right-0 h-1 transition-all duration-500"
        style={{ 
          backgroundColor: brewItem?.colorScheme.primary || "#00f3ff",
          boxShadow: brewItem ? `0 0 15px ${brewItem.colorScheme.glow}` : "none"
        }}
      />

      {/* Header bar */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
        <div>
          <span className="font-mono text-[9px] text-[#00f3ff] tracking-[0.25em] uppercase">Machine Unit: NEOLUX-X9</span>
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2 mt-0.5">
            Molecular Brewer Sim
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {/* Mute button */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              soundEnabled
                ? "bg-white/10 border-white/20 text-[#00f3ff]"
                : "bg-black/40 border-white/10 text-gray-500 hover:text-gray-300"
            }`}
            title={soundEnabled ? "Mute Haptic Audio" : "Unmute Haptic Audio"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {brewItem ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
          {/* Virtual Cup Column */}
          <div className="flex flex-col items-center justify-center bg-black/40 border border-white/10 rounded-2xl p-6 min-h-[300px] relative overflow-hidden shadow-inner">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />
            
            {/* Holographic Brewing Stage / Levitation Grid */}
            <div className="relative w-44 h-56 flex flex-col items-center justify-end">
              {/* Top particles laser beam */}
              {isBrewing && (
                <div 
                  className="absolute top-0 bottom-40 w-[2px] blur-[1px] animate-pulse transition-all duration-300"
                  style={{
                    background: `linear-gradient(to bottom, ${brewItem.colorScheme.primary}, transparent)`,
                    boxShadow: `0 0 10px ${brewItem.colorScheme.primary}`
                  }}
                />
              )}

              {/* The Molecular Glass Container */}
              <div className="w-24 h-36 border-2 border-white/20 border-t-0 rounded-b-3xl relative overflow-hidden flex flex-col justify-end p-0.5">
                {/* Horizontal level lines */}
                <div className="absolute left-0 right-0 top-1/4 border-b border-white/5 pointer-events-none" />
                <div className="absolute left-0 right-0 top-2/4 border-b border-white/5 pointer-events-none" />
                <div className="absolute left-0 right-0 top-3/4 border-b border-white/5 pointer-events-none" />
                
                {/* The glowing liquid fill */}
                <div 
                  className="w-full rounded-b-[20px] transition-all duration-150 ease-out"
                  style={{ 
                    height: getLiquidHeight(),
                    background: `linear-gradient(to top, ${brewItem.colorScheme.primary}, ${brewItem.colorScheme.secondary || brewItem.colorScheme.primary})`,
                    boxShadow: progress > 0 ? `0 0 20px ${brewItem.colorScheme.glow}` : "none"
                  }}
                />

                {/* Sparkling particles and steam rising */}
                {isBrewing && progress > 5 && (
                  <div className="absolute inset-0 flex justify-center items-end pb-4 pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping absolute left-1/4 bottom-1/2 opacity-60" />
                    <span className="w-1 h-1 rounded-full bg-white animate-ping absolute right-1/4 bottom-3/4 opacity-40" />
                    <span className="w-2 h-2 rounded-full bg-white animate-ping absolute left-2/4 bottom-1/4 opacity-70" />
                  </div>
                )}
              </div>

              {/* Levitator stand (Glowing magnetic ring) */}
              <div 
                className="w-32 h-2.5 rounded-full mt-4 bg-white/[0.04] border border-white/10 relative"
                style={{
                  boxShadow: `0 3px 15px ${brewItem.colorScheme.glow}`
                }}
              >
                {/* Magnetic emission indicators */}
                <div 
                  className="absolute inset-[1px] rounded-full filter blur-[2px] animate-pulse"
                  style={{ backgroundColor: brewItem.colorScheme.primary }}
                />
              </div>

              {/* Suspended Hover Animation helper */}
              <div className="absolute top-2 right-2 flex flex-col items-end gap-1 font-mono text-[8px] text-gray-500">
                <span>STAGE: LEVITATION MODE</span>
                <span>HEIGHT: 12.4 MM</span>
              </div>
            </div>
          </div>

          {/* Controls Column */}
          <div className="flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              <div>
                <span className="font-mono text-xs text-[#00f3ff] tracking-wider uppercase">Target Molecule Formula</span>
                <h4 className="font-display font-medium text-lg text-white mt-0.5">{brewItem.name}</h4>
                <p className="text-xs text-gray-400 mt-1 italic font-light">"{brewItem.tagline}"</p>
              </div>

              {/* Technical specs of active product */}
              <div className="bg-black/30 rounded-xl p-4 border border-white/10 flex flex-col gap-2.5 text-xs font-mono">
                <div className="flex justify-between border-b border-white/10 pb-1.5">
                  <span className="text-gray-500">Target Volume</span>
                  <span className="text-white">250 mL</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1.5">
                  <span className="text-gray-500">Caffeine Yield</span>
                  <span className="text-white">{brewItem.caffeineMg} mg</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-1.5">
                  <span className="text-gray-500">Water Calibrated</span>
                  <span className="text-white">{brewItem.temperature}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Molecular Compound Count</span>
                  <span className="text-white">{brewItem.ingredients.length} Compounds</span>
                </div>
              </div>

              {/* Recipe Ingredients lists with colors */}
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Aether Layer Composition</span>
                <div className="flex flex-wrap gap-2">
                  {brewItem.ingredients.map((ing, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 font-mono text-[10px] text-gray-300 flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brewItem.colorScheme.primary }} />
                      {ing.name} ({ing.percentage}%)
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress logger */}
              <div className="bg-black/60 rounded-xl p-3.5 border border-white/10 font-mono text-[11px] min-h-[64px] flex items-center gap-2.5">
                <div className="p-1 rounded bg-white/[0.04]">
                  <Layers className="w-4 h-4 text-[#00f3ff] animate-pulse" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-gray-500 text-[9px] uppercase tracking-wider">Brewhouse System Response</span>
                  <span className="text-gray-300 leading-snug">{activeStep}</span>
                </div>
              </div>
            </div>

            {/* Main simulator button controls */}
            <div className="flex flex-col gap-3 mt-6 pt-4 border-t border-white/5">
              {progress === 100 ? (
                <button
                  id="collect-cup-action-btn"
                  onClick={handleCollectCup}
                  className="w-full bg-[#30d158] hover:bg-[#28b84b] text-black py-3 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#30d158]/10"
                >
                  <CheckCircle className="w-4 h-4" /> Collect Molecular Coffee
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={onCancel}
                    disabled={isBrewing}
                    className="px-4 py-3 rounded-xl font-mono text-xs text-gray-400 hover:text-white bg-white/5 border border-white/10 transition-colors disabled:opacity-40 cursor-pointer"
                  >
                    Recalibrate
                  </button>
                  <button
                    id="initiate-physical-brew-btn"
                    disabled={isBrewing}
                    onClick={handleStartBrew}
                    className={`flex-1 font-display font-medium text-sm py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer ${
                      isBrewing
                        ? "bg-white/10 text-gray-500 border border-white/5 cursor-not-allowed"
                        : "bg-white text-black hover:bg-gray-100 shadow-lg shadow-white/5"
                    }`}
                  >
                    {isBrewing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" /> Injected Phase: {progress}%
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-black" /> Arm Accelerator & Brew
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-4 bg-white/[0.02]">
            <Flame className="w-8 h-8 text-white/20" />
          </div>
          <h4 className="font-display font-medium text-gray-400 mb-1">
            Standby Modulus
          </h4>
          <p className="text-xs text-gray-500 max-w-[280px] leading-relaxed">
            Awaiting custom molecule coordinates from the custom AI Lab or the Signature Creations board.
          </p>
        </div>
      )}
    </div>
  );
};

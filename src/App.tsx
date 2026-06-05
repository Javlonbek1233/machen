import { useState, useEffect } from "react";
import { AmbientMood, OrderItem } from "./types";
import { AMBIENT_MOODS } from "./data";
import { AmbientSelector } from "./components/AmbientSelector";
import { SignatureMenu } from "./components/SignatureMenu";
import { CoffeeSynthesizer } from "./components/CoffeeSynthesizer";
import { BrewSimulator } from "./components/BrewSimulator";
import { ArchitectSpecs } from "./components/ArchitectSpecs";
import { 
  Sparkles, 
  Clock, 
  Cpu, 
  Coffee, 
  Layers, 
  History, 
  ChevronRight, 
  CheckCircle,
  HelpCircle
} from "lucide-react";

export default function App() {
  const [activeMood, setActiveMood] = useState<AmbientMood>(AMBIENT_MOODS[0]);
  const [activeTab, setActiveTab] = useState<"signature" | "ai-synthesis" | "architecture">("signature");
  
  // Brew simulator state pipeline
  const [activeBrewDrink, setActiveBrewDrink] = useState<any | null>(null);
  const [brewingHistory, setBrewingHistory] = useState<OrderItem[]>([]);
  const [currentTime, setCurrentTime] = useState<string>("");

  // Clock Update Tracker
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.getUTCFullYear() + "-" + 
                     String(now.getUTCMonth() + 1).padStart(2, '0') + "-" + 
                     String(now.getUTCDate()).padStart(2, '0') + " T" + 
                     String(now.getUTCHours()).padStart(2, '0') + ":" + 
                     String(now.getUTCMinutes()).padStart(2, '0') + ":" + 
                     String(now.getUTCSeconds()).padStart(2, '0') + "Z UTC");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Update root css custom variables on active mood swap
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--ambient-primary", activeMood.primaryColor);
    root.style.setProperty("--ambient-glow", activeMood.glowColor);
  }, [activeMood]);

  // Brew completed callback - adds to histories
  const handleBrewCompletion = (drink: any) => {
    const newOrder: OrderItem = {
      id: "order-" + Math.floor(Math.random() * 9000 + 1000),
      name: drink.name,
      tagline: drink.tagline,
      caffeineMg: drink.caffeineMg,
      sweetness: drink.sweetness,
      temperature: drink.temperature,
      colorScheme: drink.colorScheme,
      timestamp: new Date().toLocaleTimeString()
    };
    setBrewingHistory((prev) => [newOrder, ...prev]);
    setActiveBrewDrink(null); // Close simulator
  };

  const handleOpenBrewSimulator = (item: any) => {
    setActiveBrewDrink(item);
  };

  return (
    <div 
      className={`min-h-screen transition-colors duration-1000 bg-gradient-to-b ${activeMood.ambientClass} text-white selection:bg-white/10 selection:text-white flex flex-col justify-between`}
    >
      {/* Dynamic Aura background pulse decoration */}
      <div className="absolute top-0 left-0 right-0 h-[50vh] bg-gradient-to-b from-[#12131a]/10 to-transparent pointer-events-none z-0" />
      <div 
        className="absolute top-10 right-10 w-96 h-96 rounded-full opacity-10 filter blur-3xl pulse-glow transition-all duration-1000"
        style={{ backgroundColor: activeMood.primaryColor }}
      />
      <div 
        className="absolute bottom-10 left-10 w-80 h-80 rounded-full opacity-10 filter blur-3xl pulse-glow transition-all duration-1000"
        style={{ backgroundColor: activeMood.primaryColor }}
      />

      <div className="z-10 relative flex-1">
        {/* Main upper toolbar status bar */}
        <header id="main-lounge-header" className="border-b border-white/5 bg-black/40 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Title Logo Frame */}
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-700 relative overflow-hidden"
                style={{
                  borderColor: `${activeMood.primaryColor}33`,
                  boxShadow: `0 0 15px ${activeMood.primaryColor}55`
                }}
              >
                <Coffee className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div>
                <h1 className="font-display font-black text-xl tracking-widest text-white uppercase flex items-center gap-1.5">
                  AETHER <span className="text-[10px] bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-gray-400 font-mono tracking-normal font-normal">CLASS-V</span>
                </h1>
                <p className="font-mono text-[9px] text-gray-500 tracking-wider uppercase">
                  Molecular Liquid Infusion & Ambient Architecture
                </p>
              </div>
            </div>

            {/* Space Station Telemetry / Clock Status */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5">
                <Cpu className="w-3.5 h-3.5 text-gray-500 animate-pulse" />
                <span className="text-gray-500">ATMOSPHERE:</span>
                <span className="text-white">99.2% RE-HEALED</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5">
                <Clock className="w-3.5 h-3.5 text-[#00f2fe]" />
                <span className="text-gray-300">{currentTime || "SYNCING..."}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Display Panoramic Block / Visual Intro */}
        <section id="lounge-panoramic-hero" className="max-w-7xl mx-auto px-4 pt-8 pb-3">
          <div className="relative rounded-2xl overflow-hidden h-72 border border-white/10 group shadow-2xl">
            <img 
              src="/src/assets/images/futuristic_cafe_1780653646885.png" 
              alt="Aether Luxury Cafe Interior" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-[12s] ease-out select-none"
            />
            {/* Radial dark glass layering to blend image */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f14] via-[#0e0f14]/40 to-black/30" />
            
            {/* Interactive reflections glow layers overlay matching current selection */}
            <div 
              className="absolute inset-0 opacity-20 filter saturate-150 mix-blend-color-dodge transition-all duration-[1s]"
              style={{
                background: `radial-gradient(ellipse at bottom, ${activeMood.primaryColor}, transparent 70%)`
              }}
            />

            {/* Banner details */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4 z-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-[9px] uppercase tracking-widest bg-[#00f2fe]/15 border border-[#00f2fe]/30 rounded text-[#00f2fe] px-2 py-0.5">
                    Premium Lounge Access
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-widest bg-white/5 border border-white/10 rounded text-gray-300 px-2 py-0.5">
                    Solaris-6 Sector
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-2xl md:text-3xl tracking-tight text-white mb-2 leading-none">
                  Futuristic Coffee Reimagined
                </h2>
                <p className="text-xs md:text-sm text-gray-300 max-w-xl font-light leading-relaxed">
                  Step inside an architectural masterpiece built from light lattices, self-orienting magnetic structures, and real-time solar glass filtering. Explore signature cold extractions or design a molecular cup synced with your brain-wave patterns.
                </p>
              </div>

              {/* Quick Status Pill */}
              <div className="shrink-0 bg-black/60 backdrop-blur-md rounded-xl p-3.5 border border-white/10 text-xs font-mono leading-tight flex items-center gap-2.5">
                <div className="flex flex-col gap-0.5">
                  <span className="text-gray-500 uppercase text-[9px]">Lounge Light Field</span>
                  <span className="text-[#00f2fe] font-bold">{activeMood.name}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Interactive Layout Container */}
        <main className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-8">
          
          {/* 1. Primary Mood Selector Panel */}
          <section id="lounge-ambient-selector-section">
            <AmbientSelector activeMood={activeMood} onMoodChange={setActiveMood} />
          </section>

          {/* Active Brew Simulator overlay banner if a drink is scheduled to brew */}
          {activeBrewDrink && (
            <section id="active-brew-simulator-block" className="animate-fade-in scroll-mt-6">
              <BrewSimulator 
                activeMood={activeMood} 
                brewItem={activeBrewDrink}
                onBrewComplete={handleBrewCompletion}
                onCancel={() => setActiveBrewDrink(null)}
              />
            </section>
          )}

          {/* 2. Interactive Navigation tabs for menu items */}
          <section id="app-navigation-and-tabs-wrapper" className="flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-1">
              <div className="flex gap-1">
                {[
                  { id: "signature", label: "Molecular Creations", desc: "Signature Menu" },
                  { id: "ai-synthesis", label: "Synthesizer Lab", desc: "Custom AI" },
                  { id: "architecture", label: "Pavilion Blueprint", desc: "Specifications" },
                ].map((tab) => {
                  const isCurrent = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`py-3 px-4 relative flex flex-col gap-0.5 text-left transition-all cursor-pointer ${
                        isCurrent ? "text-white" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      <span className="font-display font-bold text-sm tracking-wide">
                        {tab.label}
                      </span>
                      <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest leading-none">
                        {tab.desc}
                      </span>
                      {isCurrent && (
                        <div 
                          className="absolute bottom-[-1.5px] left-0 right-0 h-[2.5px] rounded-full transition-all duration-300" 
                          style={{ 
                            backgroundColor: activeMood.primaryColor,
                            boxShadow: `0 0 10px ${activeMood.primaryColor}`
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Molecular Brew Queue counter */}
              <div className="font-mono text-[10px] text-gray-500 uppercase hidden sm:flex items-center gap-1.5">
                <History className="w-3.5 h-3.5" /> Recent Cups Cycled: {brewingHistory.length}
              </div>
            </div>

            {/* Renders Active Tab Component */}
            <div className="transition-all duration-500">
              {activeTab === "signature" && (
                <SignatureMenu 
                  activeMood={activeMood} 
                  onInitiateBrew={handleOpenBrewSimulator} 
                />
              )}
              {activeTab === "ai-synthesis" && (
                <CoffeeSynthesizer 
                  activeMood={activeMood} 
                  onInitiateBrew={handleOpenBrewSimulator} 
                />
              )}
              {activeTab === "architecture" && (
                <ArchitectSpecs 
                  activeMood={activeMood} 
                />
              )}
            </div>
          </section>

          {/* 3. Recent History Orders Feed */}
          {brewingHistory.length > 0 && (
            <section id="brewing-history-log" className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Completed Cycle Register</span>
                  <h4 className="font-display font-medium text-sm text-white flex items-center gap-1.5">
                    <History className="w-4 h-4 text-gray-400" /> Historic Infusions Swapped
                  </h4>
                </div>
                <button 
                  onClick={() => setBrewingHistory([])}
                  className="font-mono text-[10px] text-gray-500 hover:text-[#00f3ff] uppercase transition-colors cursor-pointer"
                >
                  Clear Logs
                </button>
              </div>

              <div className="flex flex-wrap gap-3">
                {brewingHistory.map((item) => (
                  <div 
                    key={item.id}
                    className="bg-black/30 border border-white/10 hover:border-white/20 hover:scale-[1.01] transition-all rounded-xl p-3.5 flex items-center justify-between gap-6 font-mono text-xs w-full sm:w-80 shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-8 h-8 rounded-lg flex items-center justify-center border border-white/10"
                        style={{ backgroundColor: item.colorScheme?.primary + "22" }}
                      >
                        <CheckCircle className="w-4 h-4 text-[#30d158]" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium text-white leading-tight">{item.name}</span>
                        <span className="text-[10px] text-gray-500 leading-normal truncate max-w-[150px]">{item.sweetness} · {item.temperature}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end shrink-0 text-[10px] text-gray-500">
                      <span>{item.caffeineMg} mg</span>
                      <span>{item.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </main>
      </div>

      {/* Luxury Minimalist Footer */}
      <footer id="lounge-footer" className="mt-16 pb-12 pt-6 border-t border-white/5 text-gray-500 text-xs font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span>© 2342 AETHER INC. COGNITIVE REFRESHMENT TECHNOLOGY</span>
            <span className="text-[10px] text-gray-600">GRAVITY EXTRACTIONS CALIBRATED ON HIGH FIELD CONFINE SOLENOIDS</span>
          </div>
          <div className="flex gap-4 uppercase text-[10px]">
            <span className="text-gray-500">Node Status: Online</span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-500">GCP CLOUD CONTAINMENTS STABLE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

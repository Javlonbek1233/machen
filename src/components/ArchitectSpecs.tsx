import React, { useState } from "react";
import { BLUEPRINT_DETAILS } from "../data";
import { AmbientMood } from "../types";
import { ShieldCheck, Layers, Cpu, Lightbulb, Compass, Zap } from "lucide-react";

interface ArchitectSpecsProps {
  activeMood: AmbientMood;
}

export const ArchitectSpecs: React.FC<ArchitectSpecsProps> = ({ activeMood }) => {
  const [selectedBlueprintIndex, setSelectedBlueprintIndex] = useState<number>(0);
  const activeBlueprint = BLUEPRINT_DETAILS[selectedBlueprintIndex];

  return (
    <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
      {/* Circuit line */}
      <div 
        className="absolute top-0 left-0 right-0 h-[1.5px] transition-all duration-700"
        style={{
          background: `linear-gradient(90deg, transparent, ${activeMood.primaryColor}, transparent)`
        }}
      />

      <div className="flex flex-col gap-1 mb-6">
        <span className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase">Architectural Matrix Schematic</span>
        <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
          Structural Engineering & Materials
        </h3>
        <p className="text-sm text-gray-400">
          Unlock details on how the AETHER pavilion stands weightlessly above the towering urban skyline of Neo-Tokyo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Lefthand Selector tabs */}
        <div className="md:col-span-5 flex flex-col gap-3">
          {BLUEPRINT_DETAILS.map((blueprint, idx) => {
            const isSelected = selectedBlueprintIndex === idx;
            return (
              <button
                key={idx}
                id={`blueprint-tab-${idx}`}
                onClick={() => setSelectedBlueprintIndex(idx)}
                className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                  isSelected
                    ? "bg-white/[0.04] border-white/20 shadow-md"
                    : "bg-black/40 border-white/10 hover:border-white/20 hover:bg-white/[0.01]"
                }`}
              >
                {/* Visual accent left line */}
                {isSelected && (
                  <div 
                    className="absolute top-0 bottom-0 left-0 w-1 transition-all"
                    style={{ backgroundColor: activeMood.primaryColor }}
                  />
                )}

                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">
                    SYSTEM ID: {blueprint.codeName}
                  </span>
                  <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? "animate-ping" : ""}`} style={{ backgroundColor: activeMood.primaryColor }} />
                </div>

                <span className="font-display font-medium text-sm text-white group-hover:text-white/95 block mb-1">
                  {blueprint.title}
                </span>
                
                <span className="font-mono text-[9px] text-[#30d158] uppercase flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#30d158]" /> {blueprint.status}
                </span>
              </button>
            );
          })}
        </div>

        {/* Righthand visual wireframe schematic detail */}
        <div className="md:col-span-7 flex flex-col justify-between bg-black/50 border border-white/10 rounded-2xl p-6 relative overflow-hidden">
          {/* Subtle grid backing decoration to look like architectural blueprints */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-[10px] text-[#00f3ff] uppercase tracking-widest bg-white/[0.04] px-2.5 py-1 rounded border border-white/10">
                ACTIVE SCHEMA SPEC
              </span>
              <span className="font-semibold text-xs font-mono text-white/50">{activeBlueprint.codeName}</span>
            </div>

            <h4 className="font-display font-bold text-lg text-white mb-2">{activeBlueprint.title}</h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-6">
              {activeBlueprint.description}
            </p>

            {/* Technical specifications spec block layout */}
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[9px] uppercase tracking-widest text-white/40">Calibrated Diagnostics</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeBlueprint.specs.map((spec, specIdx) => (
                  <div key={specIdx} className="bg-black/40 border border-white/10 rounded-xl p-3.5 flex flex-col gap-1">
                    <span className="font-mono text-[9px] text-gray-500 uppercase">{spec.label}</span>
                    <span className="font-mono font-medium text-xs text-white leading-tight">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Isometric wireframe diagram drawing */}
          <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center font-mono text-[9px] text-gray-600">
            <span className="flex items-center gap-1.5 uppercase">
              <Layers className="w-3.5 h-3.5 text-gray-500" /> Vector Layer // Architectural Apex
            </span>
            <span>GRID SCALE: 1:120</span>
          </div>
        </div>
      </div>
    </div>
  );
};

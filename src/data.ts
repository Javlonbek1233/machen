import { SignatureDrink, AmbientMood } from "./types";

export const SIGNATURE_DRINKS: SignatureDrink[] = [
  {
    id: "quantum-espresso",
    name: "Quantum Espresso",
    tagline: "Gravity-suspended molecular extraction",
    description: "Brewed under high magnetic field confinement, this layered elixir hover-stabilizes inside a custom geometric light-shell. Delivers near-instantaneous neural alertness with crisp cacao-singularity highlights.",
    image: "/src/assets/images/quantum_espresso_1780653667501.png",
    price: "𐎚 12.00",
    caffeineMg: 150,
    temperature: "Sub-boiling Supercritical (92°C)",
    sweetness: "Absolute Zero (Raw Molecular Extraction)",
    ingredients: [
      "Levitated Espresso Extract (60%)",
      "Liquid Cobalt Sweetener (10%)",
      "Charged Plasma Crema (30%)"
    ],
    visualAccent: "#00f3ff",
    glowColor: "rgba(0, 243, 255, 0.5)"
  },
  {
    id: "nebula-latte",
    name: "Nebula Latte",
    tagline: "Sub-zero cosmic cloud art",
    description: "A gorgeous, deep matte black ceramic vessel housing full-spectrum edible interstellar nebulae. The steam is electrostatically managed to form spinning pink and violet stellar dust spirals with stardust glitter crystals.",
    image: "/src/assets/images/nebula_latte_1780653686752.png",
    price: "𐎚 14.50",
    caffeineMg: 95,
    temperature: "Calibrated Room Aura (23°C)",
    sweetness: "Starlight Honey Infused",
    ingredients: [
      "Starlight Honey Cream (40%)",
      "Sub-Zero Molecular Coffee Concentrate (40%)",
      "Phosphorescent Milk Particles (20%)"
    ],
    visualAccent: "#bc00ff",
    glowColor: "rgba(188, 0, 255, 0.5)"
  },
  {
    id: "chrono-drip",
    name: "Chrono Drip",
    tagline: "Temporal temporal-distortion cold brew",
    description: "Brewed drop-by-drop through a temporal slowing field, extracting the coffee over a simulated period of seven years in just 4 minutes. Exceptionally smooth with hints of dry spatial-fig and ancient mahogany.",
    image: "https://picsum.photos/seed/chronodrip/600/600",
    price: "𐎚 18.00",
    caffeineMg: 180,
    temperature: "Stellar Absolute (4°C)",
    sweetness: "Unsweetened Temporal Pure",
    ingredients: [
      "Seven-Year Aged Extraction (80%)",
      "Liquid Cryon (10%)",
      "Molecular Fig Shavings (10%)"
    ],
    visualAccent: "#ff9f0a",
    glowColor: "rgba(255, 159, 10, 0.5)"
  },
  {
    id: "celestial-machina",
    name: "Celestial Machina",
    tagline: "High-caffeine quantum foam explosion",
    description: "Top-tier energizer designed for asteroid-belt pilots. A warm glowing foam is infused with biological adrenaline catalysts, creating dynamic micro-eddies that shimmer blue and green as you tilt the glass.",
    image: "https://picsum.photos/seed/celestial/600/600",
    price: "𐎚 16.00",
    caffeineMg: 240,
    temperature: "Hyperthermic (98°C)",
    sweetness: "Plasma-Sugar Glazed",
    ingredients: [
      "Hyperthermic Espresso Catalyst (50%)",
      "Bioluminescent Algae Cream (30%)",
      "Stardust Sugar Crystals (20%)"
    ],
    visualAccent: "#30d158",
    glowColor: "rgba(48, 209, 88, 0.5)"
  }
];

export const AMBIENT_MOODS: AmbientMood[] = [
  {
    id: "cosmic-ultraviolet",
    name: "Cosmic Ultraviolet",
    description: "Hypnotic deep purple and pink ambiance, creating a warm nebula cocoon.",
    primaryColor: "#bc00ff",
    glowColor: "rgba(188, 0, 255, 0.6)",
    ambientClass: "from-[#0d021a] via-[#050505] to-[#050505]"
  },
  {
    id: "cyberpunk-cyan",
    name: "Cyberpunk Cyan",
    description: "Clean neon cyan with electric blue hues, evoking futuristic Tokyo alleys.",
    primaryColor: "#00f3ff",
    glowColor: "rgba(0, 243, 255, 0.6)",
    ambientClass: "from-[#010f17] via-[#050505] to-[#050505]"
  },
  {
    id: "solar-amber",
    name: "Solar Amber",
    description: "Warm radiant corporate orange, reminiscent of a sunset on a terraformed Mars.",
    primaryColor: "#ff9f0a",
    glowColor: "rgba(255, 159, 10, 0.6)",
    ambientClass: "from-[#140801] via-[#050505] to-[#050505]"
  },
  {
    id: "aurora-mint",
    name: "Aurora Mint",
    description: "Ethereal bio-luminescent light green aura, capturing solar wind atmospheres.",
    primaryColor: "#30d158",
    glowColor: "rgba(48, 209, 88, 0.6)",
    ambientClass: "from-[#011406] via-[#050505] to-[#050505]"
  },
  {
    id: "deep-void",
    name: "Deep Void",
    description: "Strict minimalist obsidian styling with monochrome white and titanium glow.",
    primaryColor: "#f3f4f6",
    glowColor: "rgba(243, 244, 246, 0.4)",
    ambientClass: "from-[#08080a] via-[#050505] to-[#050505]"
  }
];

export interface BlueprintDetail {
  title: string;
  codeName: string;
  status: string;
  description: string;
  specs: { label: string; value: string }[];
}

export const BLUEPRINT_DETAILS: BlueprintDetail[] = [
  {
    title: "Structural Bio-Mimicry Apex",
    codeName: "AETHER-DOME.V4",
    status: "Operational // 100% Integrity",
    description: "An self-evolving organic framework that flexes under thermal atmospheric currents. Utilizes advanced carbon-nanotube lattices to support towering, weightless-looking vertical glass spans overlooking Neo-Urban skyways.",
    specs: [
      { label: "Material", value: "Bio-Synthetic Core Lattice" },
      { label: "Draft Coefficients", value: "0.088 Pa under Jetstreams" },
      { label: "Levitation Assist", value: "4x Magnetic Dampening Coils" }
    ]
  },
  {
    title: "Electro-Aura Smart Glass",
    codeName: "AURORA-GLASS.V2",
    status: "Active // Real-Time Adaptation",
    description: "Intelligent crystalline panes that dynamically filter incoming solar, cosmic radiation, and light beams. Electro-polarization shifts opacity instantly in sync with selected Lounge Ambient mood settings.",
    specs: [
      { label: "Filtering Range", value: "10nm (UV) to 1200nm (IR)" },
      { label: "Response Speed", value: "3.2 Milliseconds" },
      { label: "Refractive Index", value: "Variable 1.45 to 2.80" }
    ]
  },
  {
    title: "Sub-Zero Molecular Brewing Pod",
    codeName: "MACHINA-BREWER.X9",
    status: "Active // 9.2 GigaBars Optimal",
    description: "The core caffeine-condensation module. Uses quantum levitation to extract molecular compounds cleanly, preventing any bitter tannins from escaping while keeping light elements in supercritical solution.",
    specs: [
      { label: "Extraction Pressure", value: "9.2 GigaBars (Confinement)" },
      { label: "Magnetic Levitator", value: "Meissner-Effect Superconducting" },
      { label: "Catalyst Cycle", value: "0.24 Nano-sec pulsed laser" }
    ]
  }
];

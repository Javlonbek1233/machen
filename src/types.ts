export interface Ingredient {
  name: string;
  percentage: number;
}

export interface ColorScheme {
  primary: string;
  secondary: string;
  glow: string;
}

export interface SynthesizedCoffee {
  name: string;
  tagline: string;
  ingredients: Ingredient[];
  caffeineMg: number;
  sweetness: string;
  temperature: string;
  colorScheme: ColorScheme;
  tastingNotes: string;
  brewingInstructions: string[];
}

export interface SignatureDrink {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  price: string;
  caffeineMg: number;
  temperature: string;
  sweetness: string;
  ingredients: string[];
  visualAccent: string; // Tailwind class or color
  glowColor: string;
}

export interface OrderItem {
  id: string;
  name: string;
  tagline: string;
  customizedIngredients?: Ingredient[];
  caffeineMg: number;
  sweetness: string;
  temperature: string;
  colorScheme?: ColorScheme;
  signatureId?: string;
  timestamp: string;
}

export interface AmbientMood {
  id: string;
  name: string;
  description: string;
  primaryColor: string; // Tailwind glow or hex
  glowColor: string;
  ambientClass: string; // CSS bg gradient or aura
}

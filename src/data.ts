export type CakeId = "velvet" | "strawberry" | "pistachio";

export type IngredientId =
  | "cocoa"
  | "cream"
  | "vanilla"
  | "strawberry"
  | "sugar"
  | "pistachio"
  | "rose"
  | "gold";

export interface Ingredient {
  label: string;
  icon: IngredientId;
}

export interface Cake {
  id: CakeId;
  name: string;
  shortName: string;
  tag: string;
  cardTag: string;
  blurb: string;
  description: string;
  notes: string[];
  serves: string;
  palette: {
    disc: string;
    glow: string;
    accent: string;
    chip: string;
  };
  ingredients: Ingredient[];
}

// The three real cakes used both in the hero carousel and the cards section.
export const cakes: Cake[] = [
  {
    id: "velvet",
    name: "Rouge Velvet",
    shortName: "Velvet",
    tag: "The signature",
    cardTag: "No. 01 · Signature",
    blurb:
      "Cocoa-deep sponge, whipped cream cheese and a whisper of vanilla bean.",
    description:
      "Cocoa-deep sponge, whipped cream cheese and a whisper of vanilla bean. Our signature — unreasonably good with black coffee.",
    notes: ["Cocoa 64%", "Cream cheese", "Vanilla bean"],
    serves: "Serves 10–12",
    palette: {
      disc: "radial-gradient(circle at 50% 38%, #5e2023 0%, #351114 42%, #150b09 76%, #0d0807 100%)",
      glow: "rgba(196, 55, 64, 0.38)",
      accent: "#e5606f",
      chip: "rgba(96, 28, 32, 0.52)",
    },
    ingredients: [
      { label: "Cocoa 64%", icon: "cocoa" },
      { label: "Cream cheese", icon: "cream" },
      { label: "Vanilla bean", icon: "vanilla" },
    ],
  },
  {
    id: "strawberry",
    name: "Strawberry Cloud",
    shortName: "Strawberry",
    tag: "A summer favourite",
    cardTag: "No. 02 · Summer",
    blurb:
      "Vanilla chiffon, mascarpone chantilly and macerated strawberries, finished with a pink peppercorn glaze.",
    description:
      "Vanilla chiffon, mascarpone chantilly and macerated strawberries, finished with a pink peppercorn glaze. Light as a rumour.",
    notes: ["Strawberry", "Mascarpone", "Pink pepper"],
    serves: "Serves 10–12",
    palette: {
      disc: "radial-gradient(circle at 50% 38%, #542832 0%, #30141b 44%, #160c0b 78%, #0d0807 100%)",
      glow: "rgba(224, 106, 130, 0.34)",
      accent: "#f08a9c",
      chip: "rgba(96, 36, 46, 0.5)",
    },
    ingredients: [
      { label: "Strawberry", icon: "strawberry" },
      { label: "Mascarpone", icon: "cream" },
      { label: "Sugar dust", icon: "sugar" },
    ],
  },
  {
    id: "pistachio",
    name: "Pistachio Bloom",
    shortName: "Pistachio",
    tag: "House special",
    cardTag: "No. 03 · House special",
    blurb:
      "Sicilian pistachio sponge, rose cream and raspberry coulis, crowned with petals and edible gold.",
    description:
      "Sicilian pistachio sponge, rose cream and raspberry coulis, crowned with rose petals and edible gold. Grown-up, but make it pretty.",
    notes: ["Pistachio", "Rose", "Raspberry"],
    serves: "Serves 12–14",
    palette: {
      disc: "radial-gradient(circle at 50% 38%, #35412b 0%, #20271a 45%, #11150e 78%, #0a0c08 100%)",
      glow: "rgba(136, 163, 100, 0.3)",
      accent: "#b8cc9c",
      chip: "rgba(46, 58, 36, 0.55)",
    },
    ingredients: [
      { label: "Pistachio", icon: "pistachio" },
      { label: "Rose", icon: "rose" },
      { label: "Edible gold", icon: "gold" },
    ],
  },
];
export const cakesList: Cake[] = [
  {
    id: "velvet",
    name: "Rouge Velvet",
    shortName: "Velvet",
    tag: "The signature",
    cardTag: "No. 01 · Signature",
    blurb:
      "Cocoa-deep sponge, whipped cream cheese and a whisper of vanilla bean.",
    description:
      "Cocoa-deep sponge, whipped cream cheese and a whisper of vanilla bean. Our signature — unreasonably good with black coffee.",
    notes: ["Cocoa 64%", "Cream cheese", "Vanilla bean"],
    serves: "Serves 10–12",
    palette: {
      disc: "radial-gradient(circle at 50% 38%, #5e2023 0%, #351114 42%, #150b09 76%, #0d0807 100%)",
      glow: "rgba(196, 55, 64, 0.38)",
      accent: "#e5606f",
      chip: "rgba(96, 28, 32, 0.52)",
    },
    ingredients: [
      { label: "Cocoa 64%", icon: "cocoa" },
      { label: "Cream cheese", icon: "cream" },
      { label: "Vanilla bean", icon: "vanilla" },
    ],
  },
  {
    id: "strawberry",
    name: "Strawberry Cloud",
    shortName: "Strawberry",
    tag: "A summer favourite",
    cardTag: "No. 02 · Summer",
    blurb:
      "Vanilla chiffon, mascarpone chantilly and macerated strawberries, finished with a pink peppercorn glaze.",
    description:
      "Vanilla chiffon, mascarpone chantilly and macerated strawberries, finished with a pink peppercorn glaze. Light as a rumour.",
    notes: ["Strawberry", "Mascarpone", "Pink pepper"],
    serves: "Serves 10–12",
    palette: {
      disc: "radial-gradient(circle at 50% 38%, #542832 0%, #30141b 44%, #160c0b 78%, #0d0807 100%)",
      glow: "rgba(224, 106, 130, 0.34)",
      accent: "#f08a9c",
      chip: "rgba(96, 36, 46, 0.5)",
    },
    ingredients: [
      { label: "Strawberry", icon: "strawberry" },
      { label: "Mascarpone", icon: "cream" },
      { label: "Sugar dust", icon: "sugar" },
    ],
  },
  {
    id: "pistachio",
    name: "Pistachio Bloom",
    shortName: "Pistachio",
    tag: "House special",
    cardTag: "No. 03 · House special",
    blurb:
      "Sicilian pistachio sponge, rose cream and raspberry coulis, crowned with petals and edible gold.",
    description:
      "Sicilian pistachio sponge, rose cream and raspberry coulis, crowned with rose petals and edible gold. Grown-up, but make it pretty.",
    notes: ["Pistachio", "Rose", "Raspberry"],
    serves: "Serves 12–14",
    palette: {
      disc: "radial-gradient(circle at 50% 38%, #35412b 0%, #20271a 45%, #11150e 78%, #0a0c08 100%)",
      glow: "rgba(136, 163, 100, 0.3)",
      accent: "#b8cc9c",
      chip: "rgba(46, 58, 36, 0.55)",
    },
    ingredients: [
      { label: "Pistachio", icon: "pistachio" },
      { label: "Rose", icon: "rose" },
      { label: "Edible gold", icon: "gold" },
    ],
  },
];

// Alias used by the Hero carousel — same three cakes.
export const animationCakes = cakes;

export const cakeById = (id: CakeId): Cake =>
  cakes.find((cake) => cake.id === id) ?? cakes[0];

export const heroOrder: CakeId[] = ["velvet", "strawberry", "pistachio"];

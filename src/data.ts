export type CakeId = "velvet" | "strawberry" | "pistachio";


export interface Cake {
  id: CakeId;
  name: string;
  shortName: string;
  tag: string;
  cardTag: string;
  blurb: string;
  description: string;
  serves: string;
  palette: {
    glow: string;
    accent: string;
    chip: string;
  };
}

// The three cakes used in the hero carousel.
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
    serves: "Serves 10–12",
    palette: {
      glow: "rgba(196, 55, 64, 0.38)",
      accent: "#e5606f",
      chip: "rgba(96, 28, 32, 0.52)",
    },
   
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
    serves: "Serves 10–12",
    palette: {
      glow: "rgba(224, 106, 130, 0.34)",
      accent: "#f08a9c",
      chip: "rgba(96, 36, 46, 0.5)",
    },
    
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
    serves: "Serves 12–14",
    palette: {
      glow: "rgba(136, 163, 100, 0.3)",
      accent: "#b8cc9c",
      chip: "rgba(46, 58, 36, 0.55)",
    },
    
  },
];

// Cakes shown in the collection card view.
export interface CardCake {
  name: string;
  image: string;
  description: string;
  serves: string;
  notes: string[];
}

export const cakesList: CardCake[] = [
  {
    name: "Strawberry",
    image: "/assets/strwbary.webp",
    description: "Soft vanilla layers with strawberry cream and a fresh berry lift.",
    serves: "Serves 10–12",
    notes: ["Strawberry", "Cream", "Vanilla"],
  },
  {
    name: "Red Velvet",
    image: "/assets/4. Red Velvet.webp",
    description: "Cocoa-deep layers with silky cream cheese frosting and a soft velvet crumb.",
    serves: "Serves 10–12",
    notes: ["Cocoa", "Cream cheese", "Vanilla"],
  },
  {
    name: "Chocolate",
    image: "/assets/- Chocolate.webp",
    description: "Rich chocolate sponge layered with dark ganache for a deep, indulgent finish.",
    serves: "Serves 10–12",
    notes: ["Dark chocolate", "Ganache", "Cocoa"],
  },
  {
    name: "Butterscotch",
    image: "/assets/Butterscotch.webp",
    description: "Buttery caramel sponge, praline crunch and a smooth butterscotch cream.",
    serves: "Serves 10–12",
    notes: ["Caramel", "Praline", "Butterscotch"],
  },
  {
    name: "Black Forest",
    image: "/assets/blackforest.webp",
    description: "Chocolate sponge, whipped cream and cherries layered in a classic favorite.",
    serves: "Serves 10–12",
    notes: ["Chocolate", "Cherry", "Cream"],
  },
  {
    name: "White Forest",
    image: "/assets/White Forest.webp",
    description: "Vanilla sponge with white chocolate cream and a bright cherry finish.",
    serves: "Serves 10–12",
    notes: ["White chocolate", "Cherry", "Vanilla"],
  },
  {
    name: "Mango",
    image: "/assets/mango.webp",
    description: "Light sponge with mango cream and fresh tropical sweetness in every slice.",
    serves: "Serves 10–12",
    notes: ["Mango", "Fresh cream", "Vanilla"],
  },
  
  {
    name: "Vanilla Velvet",
    image: "/assets/Vanilla Velvet.webp",
    description: "Tender vanilla sponge with velvety cream frosting and a delicate finish.",
    serves: "Serves 10–12",
    notes: ["Vanilla bean", "Cream", "Soft sponge"],
  },
];

// Alias used by the Hero carousel — same three cakes.
export const animationCakes = cakes;

export const cakeById = (id: CakeId): Cake =>
  cakes.find((cake) => cake.id === id) ?? cakes[0];

export const heroOrder: CakeId[] = ["velvet", "strawberry", "pistachio"];

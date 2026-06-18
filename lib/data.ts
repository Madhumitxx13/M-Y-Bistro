// Central content source for M&Y Bistro.
// Imagery uses curated Unsplash photography (warm, shallow-DOF food shots).

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

export type DietaryTag = "Vegetarian" | "Vegan" | "Gluten-Free" | "Spicy";

export type Dish = {
  id: string;
  name: string;
  origin: "French" | "Italian" | "American";
  description: string;
  ingredients: string[];
  calories: number;
  price: number;
  flavorNotes: string[];
  image: string;
  rating: number;
  reviewCount: number;
  prepTime: number;
  dietary: DietaryTag[];
  chefPick?: boolean;
  bestSeller?: boolean;
};

export const signatureDishes: Dish[] = [
  {
    id: "truffle-risotto",
    name: "French Truffle Risotto",
    origin: "French",
    description:
      "Carnaroli rice folded with parmesan foam and finished tableside with freshly shaved Périgord black truffle.",
    ingredients: ["Carnaroli rice", "Black truffle", "Parmesan foam", "Aged butter"],
    calories: 620,
    price: 38,
    flavorNotes: ["Earthy", "Buttery", "Aromatic"],
    image: u("1476124369491-e7addf5db371"),
    rating: 4.9,
    reviewCount: 312,
    prepTime: 25,
    dietary: ["Vegetarian", "Gluten-Free"],
    chefPick: true,
  },
  {
    id: "burrata-pizza",
    name: "Italian Burrata Pizza",
    origin: "Italian",
    description:
      "Wood-fired 48-hour sourdough crust crowned with creamy burrata, heirloom tomato, and Genovese basil.",
    ingredients: ["Sourdough crust", "Burrata", "Heirloom tomato", "Basil"],
    calories: 740,
    price: 29,
    flavorNotes: ["Fresh", "Herbal", "Rustic"],
    image: u("1565299624946-b28f40a0ae38"),
    rating: 4.8,
    reviewCount: 488,
    prepTime: 18,
    dietary: ["Vegetarian"],
    bestSeller: true,
  },
  {
    id: "wagyu-burger",
    name: "American Wagyu Burger",
    origin: "American",
    description:
      "A5 Wagyu patty, aged cheddar, caramelized onion jam, and house pickles on a toasted brioche bun.",
    ingredients: ["A5 Wagyu", "Aged cheddar", "Onion jam", "Brioche"],
    calories: 890,
    price: 34,
    flavorNotes: ["Bold", "Smoky", "Savory"],
    image: u("1568901346375-23c9450c58cd"),
    rating: 4.9,
    reviewCount: 561,
    prepTime: 20,
    dietary: [],
    bestSeller: true,
  },
  {
    id: "tuscan-chicken",
    name: "Tuscan Herb Chicken",
    origin: "Italian",
    description:
      "Free-range chicken roasted with rosemary, sun-dried tomato, and a velvety garlic cream reduction.",
    ingredients: ["Free-range chicken", "Rosemary", "Sun-dried tomato", "Garlic cream"],
    calories: 560,
    price: 31,
    flavorNotes: ["Herbal", "Balanced", "Comforting"],
    image: u("1604908176997-125f25cc6f3d"),
    rating: 4.7,
    reviewCount: 203,
    prepTime: 22,
    dietary: ["Gluten-Free"],
  },
  {
    id: "onion-soup",
    name: "French Onion Soup",
    origin: "French",
    description:
      "Slow-caramelized onions in a rich beef consommé, crowned with a Gruyère-broiled crouton.",
    ingredients: ["Caramelized onion", "Beef consommé", "Gruyère", "Sourdough crouton"],
    calories: 410,
    price: 19,
    flavorNotes: ["Rich", "Savory", "Elegant"],
    image: u("1547592180-85f173990554"),
    rating: 4.8,
    reviewCount: 274,
    prepTime: 15,
    dietary: ["Vegetarian"],
  },
  {
    id: "lobster-linguine",
    name: "Lobster Linguine",
    origin: "Italian",
    description:
      "Hand-pulled linguine tossed with butter-poached Maine lobster, chili, and a saffron bisque.",
    ingredients: ["Fresh linguine", "Maine lobster", "Saffron bisque", "Chili"],
    calories: 680,
    price: 46,
    flavorNotes: ["Delicate", "Briny", "Luxurious"],
    image: u("1473093295043-cdd812d0e601"),
    rating: 4.9,
    reviewCount: 197,
    prepTime: 24,
    dietary: ["Spicy"],
    chefPick: true,
  },
];

export type Ingredient = {
  id: string;
  name: string;
  origin: string;
  flag: string;
  description: string;
  contribution: string;
  image: string;
};

export const ingredients: Ingredient[] = [
  {
    id: "olive-oil",
    name: "Italian Olive Oil",
    origin: "Tuscany, Italy",
    flag: "🇮🇹",
    description: "Cold-pressed extra virgin oil from century-old Tuscan groves.",
    contribution: "Grassy, peppery backbone",
    image: u("1474979266404-7eaacbcd87c5", 800),
  },
  {
    id: "black-truffle",
    name: "French Black Truffle",
    origin: "Périgord, France",
    flag: "🇫🇷",
    description: "Winter Tuber melanosporum foraged from oak-lined French valleys.",
    contribution: "Deep, earthy aroma",
    image: u("1607532941433-304659e8198a", 800),
  },
  {
    id: "parmesan",
    name: "Aged Parmesan",
    origin: "Parma, Italy",
    flag: "🇮🇹",
    description: "Parmigiano-Reggiano matured 36 months in mountain cellars.",
    contribution: "Nutty, umami depth",
    image: u("1452195100486-9cc805987862", 800),
  },
  {
    id: "prime-beef",
    name: "USDA Prime Beef",
    origin: "Nebraska, USA",
    flag: "🇺🇸",
    description: "Heritage-raised, dry-aged prime cuts with marbled richness.",
    contribution: "Bold, savory body",
    image: u("1603048297172-c92544798d5a", 800),
  },
  {
    id: "basil",
    name: "Fresh Basil",
    origin: "Liguria, Italy",
    flag: "🇮🇹",
    description: "Sweet Genovese basil grown in coastal Ligurian sun.",
    contribution: "Bright, herbal lift",
    image: u("1618375569909-3c8616cf7733", 800),
  },
  {
    id: "tomatoes",
    name: "Organic Tomatoes",
    origin: "Campania, Italy",
    flag: "🇮🇹",
    description: "Sun-ripened San Marzano tomatoes from volcanic soil.",
    contribution: "Sweet acidity",
    image: u("1592924357228-91a4daadcfea", 800),
  },
];

export type FlavorProfile = {
  cuisine: string;
  flag: string;
  accent: string;
  attributes: { label: string; value: number }[];
};

export const flavorProfiles: FlavorProfile[] = [
  {
    cuisine: "French",
    flag: "🇫🇷",
    accent: "#4E1623",
    attributes: [
      { label: "Rich", value: 95 },
      { label: "Buttery", value: 90 },
      { label: "Elegant", value: 88 },
      { label: "Aromatic", value: 84 },
    ],
  },
  {
    cuisine: "Italian",
    flag: "🇮🇹",
    accent: "#7C2433",
    attributes: [
      { label: "Fresh", value: 92 },
      { label: "Herbal", value: 86 },
      { label: "Rustic", value: 80 },
      { label: "Balanced", value: 88 },
    ],
  },
  {
    cuisine: "American",
    flag: "🇺🇸",
    accent: "#A07C36",
    attributes: [
      { label: "Bold", value: 94 },
      { label: "Smoky", value: 82 },
      { label: "Comforting", value: 90 },
      { label: "Savory", value: 87 },
    ],
  },
];

export const timeline = [
  {
    title: "Fresh Ingredients",
    description: "Daily-sourced produce, imported oils, and prime cuts arrive at dawn.",
    image: u("1542838132-92c53300491e", 900),
  },
  {
    title: "Preparation",
    description: "Each component is washed, trimmed, and mise-en-place with precision.",
    image: u("1556910103-1c02745aae4d", 900),
  },
  {
    title: "Chef Crafting",
    description: "Our chefs compose flavors blending three culinary traditions.",
    image: u("1577219491135-ce391730fb2c", 900),
  },
  {
    title: "Cooking",
    description: "Wood fire, sous-vide, and classic French technique meet on the pass.",
    image: u("1514516345957-556ca7d90a29", 900),
  },
  {
    title: "Plating",
    description: "Artful, editorial presentation finished with the final flourish.",
    image: u("1559339352-11d035aa65de", 900),
  },
  {
    title: "Delivered To You",
    description: "Served tableside or delivered hot — exactly as the chef intended.",
    image: u("1517248135467-4c7edcad34c4", 900),
  },
];

export type Testimonial = {
  name: string;
  title: string;
  quote: string;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Geneviève Laurent",
    title: "Michelin Restaurant Critic",
    quote:
      "M&Y Bistro achieves the impossible — three culinary cultures speaking in perfect harmony on a single plate. The truffle risotto is a revelation.",
    image: u("1494790108377-be9c29b29330", 400),
  },
  {
    name: "Marcus Whitfield",
    title: "Food & Wine Columnist",
    quote:
      "The Wagyu burger redefines American comfort. Every detail, from the brioche to the onion jam, is executed with Parisian discipline.",
    image: u("1500648767791-00dcc994a43e", 400),
  },
  {
    name: "Sofia Marchetti",
    title: "Italian Cuisine Blogger",
    quote:
      "I grew up in Naples, and their burrata pizza brought tears to my eyes. Authentic, soulful, and impossibly elegant.",
    image: u("1438761681033-6461ffad8d80", 400),
  },
  {
    name: "James Okafor",
    title: "Luxury Dining Connoisseur",
    quote:
      "An unforgettable evening. The lobster linguine paired with their sommelier's selection is worth flying across the country for.",
    image: u("1507003211169-0a1dd7228f2d", 400),
  },
  {
    name: "Amélie Dubois",
    title: "Gastronomy Journalist",
    quote:
      "The atmosphere is warm and cinematic, the service flawless. M&Y Bistro is hospitality elevated to an art form.",
    image: u("1534528741775-53994a69daeb", 400),
  },
  {
    name: "David Chen",
    title: "Travel & Food Blogger",
    quote:
      "Every dish tells a story across France, Italy, and America. This is fusion done with reverence, not gimmick. Simply world-class.",
    image: u("1506794778202-cad84cf45f1d", 400),
  },
];

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
  rating: number;
  reviewCount: number;
  prepTime: number;
  dietary: DietaryTag[];
  chefPick?: boolean;
  bestSeller?: boolean;
};

export const menuCategories = [
  "Starters",
  "Pasta",
  "Pizza",
  "Steaks",
  "Seafood",
  "Desserts",
  "Drinks",
] as const;

export const menuItems: MenuItem[] = [
  {
    id: "m1",
    name: "French Onion Soup",
    category: "Starters",
    description: "Caramelized onion, beef consommé, Gruyère crouton.",
    price: 19,
    image: u("1547592180-85f173990554", 600),
    tag: "Signature",
    rating: 4.8,
    reviewCount: 274,
    prepTime: 15,
    dietary: ["Vegetarian"],
    bestSeller: true,
  },
  {
    id: "m2",
    name: "Burrata & Heirloom",
    category: "Starters",
    description: "Creamy burrata, heirloom tomato, basil oil.",
    price: 21,
    image: u("1592417817098-8fd3d9eb14a5", 600),
    rating: 4.6,
    reviewCount: 158,
    prepTime: 10,
    dietary: ["Vegetarian", "Gluten-Free"],
  },
  {
    id: "m3",
    name: "Steak Tartare",
    category: "Starters",
    description: "Hand-cut prime beef, capers, quail yolk.",
    price: 24,
    image: u("1432139555190-58524dae6a55", 600),
    rating: 4.7,
    reviewCount: 132,
    prepTime: 14,
    dietary: ["Gluten-Free"],
  },
  {
    id: "m4",
    name: "Truffle Risotto",
    category: "Pasta",
    description: "Carnaroli rice, parmesan foam, black truffle.",
    price: 38,
    image: u("1476124369491-e7addf5db371", 600),
    tag: "Chef's Pick",
    rating: 4.9,
    reviewCount: 312,
    prepTime: 25,
    dietary: ["Vegetarian", "Gluten-Free"],
    chefPick: true,
  },
  {
    id: "m5",
    name: "Lobster Linguine",
    category: "Pasta",
    description: "Maine lobster, saffron bisque, chili.",
    price: 46,
    image: u("1473093295043-cdd812d0e601", 600),
    rating: 4.9,
    reviewCount: 197,
    prepTime: 24,
    dietary: ["Spicy"],
    chefPick: true,
  },
  {
    id: "m6",
    name: "Tagliatelle Bolognese",
    category: "Pasta",
    description: "Slow-braised ragù, parmigiano, fresh egg pasta.",
    price: 28,
    image: u("1621996346565-e3dbc646d9a9", 600),
    rating: 4.7,
    reviewCount: 241,
    prepTime: 20,
    dietary: [],
  },
  {
    id: "m7",
    name: "Burrata Pizza",
    category: "Pizza",
    description: "Sourdough crust, burrata, heirloom tomato.",
    price: 29,
    image: u("1565299624946-b28f40a0ae38", 600),
    tag: "Signature",
    rating: 4.8,
    reviewCount: 488,
    prepTime: 18,
    dietary: ["Vegetarian"],
    bestSeller: true,
  },
  {
    id: "m8",
    name: "Tartufo Bianco",
    category: "Pizza",
    description: "White truffle cream, fontina, wild mushroom.",
    price: 33,
    image: u("1571407970349-bc81e7e96d47", 600),
    rating: 4.8,
    reviewCount: 176,
    prepTime: 19,
    dietary: ["Vegetarian"],
    chefPick: true,
  },
  {
    id: "m9",
    name: "Margherita DOP",
    category: "Pizza",
    description: "San Marzano, fior di latte, basil.",
    price: 22,
    image: u("1574071318508-1cdbab80d002", 600),
    rating: 4.6,
    reviewCount: 356,
    prepTime: 16,
    dietary: ["Vegetarian"],
    bestSeller: true,
  },
  {
    id: "m10",
    name: "American Wagyu Burger",
    category: "Steaks",
    description: "A5 Wagyu, aged cheddar, onion jam, brioche.",
    price: 34,
    image: u("1568901346375-23c9450c58cd", 600),
    tag: "Chef's Pick",
    rating: 4.9,
    reviewCount: 561,
    prepTime: 20,
    dietary: [],
    chefPick: true,
    bestSeller: true,
  },
  {
    id: "m11",
    name: "Dry-Aged Ribeye",
    category: "Steaks",
    description: "40-day aged ribeye, bone marrow butter.",
    price: 58,
    image: u("1600891964092-4316c288032e", 600),
    rating: 4.9,
    reviewCount: 209,
    prepTime: 28,
    dietary: ["Gluten-Free"],
  },
  {
    id: "m12",
    name: "Filet au Poivre",
    category: "Steaks",
    description: "Prime filet, green peppercorn, cognac cream.",
    price: 52,
    image: u("1558030006-450675393462", 600),
    rating: 4.8,
    reviewCount: 164,
    prepTime: 26,
    dietary: ["Gluten-Free"],
  },
  {
    id: "m13",
    name: "Seared Scallops",
    category: "Seafood",
    description: "Diver scallops, cauliflower purée, brown butter.",
    price: 39,
    image: u("1559737558-2f5a35f4523b", 600),
    rating: 4.7,
    reviewCount: 121,
    prepTime: 17,
    dietary: ["Gluten-Free"],
  },
  {
    id: "m14",
    name: "Branzino al Forno",
    category: "Seafood",
    description: "Whole Mediterranean sea bass, lemon, herbs.",
    price: 42,
    image: u("1535140728325-a4d3707eee61", 600),
    rating: 4.8,
    reviewCount: 143,
    prepTime: 22,
    dietary: ["Gluten-Free"],
  },
  {
    id: "m15",
    name: "Crème Brûlée",
    category: "Desserts",
    description: "Tahitian vanilla custard, caramelized sugar.",
    price: 14,
    image: u("1470124182917-cc6e71b22ecc", 600),
    tag: "Classic",
    rating: 4.9,
    reviewCount: 298,
    prepTime: 8,
    dietary: ["Vegetarian", "Gluten-Free"],
    bestSeller: true,
  },
  {
    id: "m16",
    name: "Tiramisù",
    category: "Desserts",
    description: "Espresso-soaked savoiardi, mascarpone, cocoa.",
    price: 15,
    image: u("1571877227200-a0d98ea607e9", 600),
    rating: 4.8,
    reviewCount: 267,
    prepTime: 8,
    dietary: ["Vegetarian"],
  },
  {
    id: "m17",
    name: "Warm Apple Tart",
    category: "Desserts",
    description: "Flaky pastry, cinnamon apple, vanilla gelato.",
    price: 15,
    image: u("1488477181946-6428a0291777", 600),
    rating: 4.6,
    reviewCount: 112,
    prepTime: 9,
    dietary: ["Vegetarian"],
  },
  {
    id: "m18",
    name: "Barolo Reserve",
    category: "Drinks",
    description: "Piedmont red, notes of cherry and tar.",
    price: 26,
    image: u("1510812431401-41d2bd2722f3", 600),
    rating: 4.7,
    reviewCount: 89,
    prepTime: 3,
    dietary: ["Vegan", "Gluten-Free"],
  },
  {
    id: "m19",
    name: "Signature Negroni",
    category: "Drinks",
    description: "Gin, Campari, sweet vermouth, orange peel.",
    price: 18,
    image: u("1551538827-9c037cb4f32a", 600),
    rating: 4.8,
    reviewCount: 204,
    prepTime: 4,
    dietary: ["Vegan", "Gluten-Free"],
    bestSeller: true,
  },
  {
    id: "m20",
    name: "Champagne Brut",
    category: "Drinks",
    description: "Grand cru French champagne, crisp & fine.",
    price: 28,
    image: u("1558640476-437a2b9438a2", 600),
    rating: 4.9,
    reviewCount: 76,
    prepTime: 2,
    dietary: ["Vegan", "Gluten-Free"],
  },
];

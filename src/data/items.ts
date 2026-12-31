export type Category = "Stationery" | "Soft Drinks" | "Snacks" | "Biscuits" | "Catering";

export interface Item {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: string;
  unit: string;
  tag?: string;
}

export const items: Item[] = [
  // Stationery
  { id: "st-01", name: "A4 Notebook (200 pages)", category: "Stationery", description: "Hardcover, ruled, ideal for meetings and note-taking.", price: "MK 45", unit: "each" },
  { id: "st-02", name: "Ballpoint Pens – Box of 50", category: "Stationery", description: "Blue ink, smooth writing, bulk box.", price: "MK 180", unit: "box", tag: "Bulk" },
  { id: "st-03", name: "Document Files", category: "Stationery", description: "A4 lever-arch folders, assorted colours.", price: "MK 32", unit: "each" },
  { id: "st-04", name: "A4 Copy Paper 80gsm", category: "Stationery", description: "500 sheets per ream, bright white.", price: "MK 68", unit: "ream", tag: "Popular" },
  { id: "st-05", name: "Sticky Notes Pack", category: "Stationery", description: "Assorted neon colours, 5 pads per pack.", price: "MK 55", unit: "pack" },
  { id: "st-06", name: "Stapler + Staple Box", category: "Stationery", description: "Heavy-duty stapler with 1000 staples.", price: "MK 95", unit: "set" },

  // Soft Drinks
  { id: "sd-01", name: "Coca-Cola 2L", category: "Soft Drinks", description: "Chilled, delivered cold on request.", price: "MK 28", unit: "bottle", tag: "Chilled" },
  { id: "sd-02", name: "Fanta Orange 2L", category: "Soft Drinks", description: "Perfect for functions and parties.", price: "MK 28", unit: "bottle" },
  { id: "sd-03", name: "Still Water 500ml", category: "Soft Drinks", description: "Case of 24 bottles, sealed.", price: "MK 210", unit: "case", tag: "Bulk" },
  { id: "sd-04", name: "100% Orange Juice 1L", category: "Soft Drinks", description: "No added sugar, fresh stock.", price: "MK 35", unit: "carton" },
  { id: "sd-05", name: "Energy Drink 500ml", category: "Soft Drinks", description: "Assorted brands, single cans.", price: "MK 22", unit: "can" },

  // Snacks
  { id: "sn-01", name: "Assorted Snack Pack", category: "Snacks", description: "Chips, pretzels and nuts — 12 packs per box.", price: "MK 240", unit: "box", tag: "Function Favourite" },
  { id: "sn-02", name: "Potato Chips 125g", category: "Snacks", description: "Salt & vinegar, cheese or plain.", price: "MK 18", unit: "pack" },
  { id: "sn-03", name: "Mixed Nuts 200g", category: "Snacks", description: "MK oasted, lightly salted premium mix.", price: "MK 62", unit: "pack" },
  { id: "sn-04", name: "Popcorn Pack", category: "Snacks", description: "Sweet & salted ready-to-serve bags.", price: "MK 14", unit: "pack" },

  // Biscuits
  { id: "bi-01", name: "Marie Biscuits 200g", category: "Biscuits", description: "Classic tea-time favourite.", price: "MK 22", unit: "pack" },
  { id: "bi-02", name: "Assorted Biscuit Tray", category: "Biscuits", description: "Mixed selection, perfect for meetings.", price: "MK 185", unit: "tray", tag: "Meeting Pick" },
  { id: "bi-03", name: "Chocolate Chip Cookies", category: "Biscuits", description: "Baked fresh, 12 per pack.", price: "MK 38", unit: "pack" },

  // Catering
  { id: "ca-01", name: "Finger Food Platter", category: "Catering", description: "Samosas, spring rolls, mini pies — serves 20.", price: "MK 950", unit: "platter", tag: "Wedding" },
  { id: "ca-02", name: "Sandwich Platter", category: "Catering", description: "Fresh assorted sandwiches, serves 15.", price: "MK 680", unit: "platter" },
  { id: "ca-03", name: "Full Function Buffet", category: "Catering", description: "Hot mains, sides and salads — per 50 guests.", price: "MK 4 500", unit: "per 50" },
  { id: "ca-04", name: "Tea & Coffee Station", category: "Catering", description: "Includes urn, cups, milk, sugar and biscuits.", price: "MK 1 200", unit: "station" },
];

export const categories: ("All" | Category)[] = [
  "All",
  "Stationery",
  "Soft Drinks",
  "Snacks",
  "Biscuits",
  "Catering",
];
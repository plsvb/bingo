import { PresetTheme } from './types';

export const BOARD_SIZE = 3;
export const TOTAL_TILES = BOARD_SIZE * BOARD_SIZE;
export const MAX_PLAYERS = 8;

export const PRESETS: PresetTheme[] = [
  {
    id: 'bar-scene',
    title: 'Outside the Bar',
    description: 'Classic people watching on a Friday night.',
    items: [
      "Loud Group Laugh", "Spilled Drink", "Someone Tripping", "Awkward First Date", 
      "Designated Driver", "Tiny Dog", "Vaping Cloud", "Someone Crying", 
      "Security Bouncer", "Overdressed", "Underdressed", "Selfie Session", 
      "Food Delivery Guy", "Lost Tourist", "Bachelor/ette Party", "Arguing Couple", 
      "Sleeping in Public", "High Heels Struggle", "Guy in a Suit", "Neon Colors",
      "Skateboarder", "Someone Singing", "Dropped Phone", "Hat Indoor/Night", 
      "Group Hug", "Checking Watch", "Yelling at Phone"
    ]
  },
  {
    id: 'hipster-cafe',
    title: 'Hipster Coffee Shop',
    description: 'Beanies, laptops, and oat milk galore.',
    items: [
      "Typewriter", "Mustache Wax", "Unironic Mullet", "Beanie in Summer", 
      "Film Camera", "MacBook Sticker Bomb", "Oat Milk Demand", "Viny Record", 
      "Overalls", "Tote Bag", "Round Glasses", "Iced Coffee in Winter", 
      "Knitting", "Obscure Book", "Someone Barefoot", "Fixed Gear Bike", 
      "Plant Parent", "Sourdough Talk", "Yoga Mat", "Reusable Straw",
      "Matcha Latte", "Thrift Store Jacket", "Barista Eye Roll", "Doc Martens", "Zine"
    ]
  },
  {
    id: 'tourist-trap',
    title: 'Tourist Hotspot',
    description: 'Maps, confusion, and slow walkers.',
    items: [
      "Selfie Stick", "Matching T-Shirts", "Asking Directions", "Stopping in Walkway", 
      "Huge Backpack", "Looking at Sky", "Paper Map", "Sunburn", 
      "Expensive Camera", "Family Argument", "Ice Cream Drop", "Confused by Currency", 
      "Blocking Traffic", "Bus Tour Badge", "Fanny Pack", "Sandals with Socks", 
      "I Heart [City] Shirt", "Taking Photo of Pigeon", "Mispronouncing Name", "Queue Jumping",
      "Walking into Pole", "Luggage Rolling", "Buying Souvenir", "Guide Flag", "Video Call"
    ]
  }
];

// Helper to shuffle array
export const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// Calculate win lines for 3x3
export const WIN_LINES: number[][] = [
  // Rows
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  // Cols
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  // Diagonals
  [0, 4, 8], [2, 4, 6]
];
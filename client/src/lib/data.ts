import { CloudSnow, Sun, Shovel, Droplets, Flower2, Trash2 } from "lucide-react";

export type Season = "winter" | "spring" | "summer" | "fall";

export const BASE_SUBSCRIPTION = {
  name: "Premium Maintenance Plan",
  price: 188,
  interval: "month",
  features: [
    "Unlimited Snow Removal (Winter)",
    "Weekly Lawn Mowing (Summer)",
    "Spring Cleanup (Power Rake & Aeration)",
    "Fall Cleanup (Leaf Removal)",
    "Priority Scheduling"
  ]
};

export const ADDONS = [
  {
    id: "ice-melt",
    name: "Ice Melt Application",
    description: "Premium eco-friendly ice melt applied after every clear.",
    price: 45,
    interval: "month",
    season: ["winter"],
    icon: CloudSnow
  },
  {
    id: "deck-clearing",
    name: "Back Deck Clearing",
    description: "Hand shoveling of back decks and patios.",
    price: 55,
    interval: "month",
    season: ["winter"],
    icon: Shovel
  },
  {
    id: "fertilizer",
    name: "Premium Fertilizer",
    description: "Seasonal nutrient application for lush growth.",
    price: 85,
    interval: "application",
    season: ["summer", "spring", "fall"],
    icon: Droplets
  },
  {
    id: "weed-control",
    name: "Weed Control",
    description: "Targeted weed removal and prevention.",
    price: 75,
    interval: "application",
    season: ["summer"],
    icon: Flower2
  },
  {
    id: "gutter-cleaning",
    name: "Gutter Cleaning",
    description: "Debris removal from gutters and downspouts.",
    price: 150,
    interval: "service",
    season: ["spring", "summer", "fall"],
    icon: Trash2
  }
];

export const MOCK_USER = {
  name: "Sarah Anderson",
  address: "1234 River Valley Rd, Edmonton, AB",
  nextService: "Tomorrow, 9:00 AM",
  currentSeason: "winter" as Season,
  activeAddons: ["ice-melt"]
};

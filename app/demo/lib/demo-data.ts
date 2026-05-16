export interface DemoMenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  imageUrl: string | null;
  displayOrder: number;
}

export interface DemoCategory {
  id: string;
  name: string;
  displayOrder: number;
}

export interface DemoVenue {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  template: string;
  currency: string;
  logoUrl: string | null;
  customization: {
    primaryColor?: string;
    secondaryColor?: string;
    fontFamily?: string;
  };
}

export const INITIAL_DEMO_VENUE: DemoVenue = {
  id: "demo-venue-1",
  name: "Demo Cafe",
  slug: "demo-cafe",
  description: "Experience the best coffee in town",
  template: "Template1",
  currency: "₱",
  logoUrl: null,
  customization: {
    primaryColor: "#1a472a",
    secondaryColor: "#2d5a3d",
    fontFamily: "Inter",
  },
};

export const INITIAL_DEMO_CATEGORIES: DemoCategory[] = [
  { id: "cat-1", name: "Main Dishes", displayOrder: 0 },
  { id: "cat-2", name: "Appetizers", displayOrder: 1 },
  { id: "cat-3", name: "Desserts", displayOrder: 2 },
  { id: "cat-4", name: "Beverages", displayOrder: 3 },
];

export const INITIAL_DEMO_ITEMS: DemoMenuItem[] = [
  {
    id: "item-1",
    name: "Adobo Rice Bowl",
    description: "Classic Filipino adobo with steamed rice",
    price: 180,
    categoryId: "cat-1",
    imageUrl: null,
    displayOrder: 0,
  },
  {
    id: "item-2",
    name: "Sinigang na Baboy",
    description: "Savory and sour pork soup with vegetables",
    price: 220,
    categoryId: "cat-1",
    imageUrl: null,
    displayOrder: 1,
  },
  {
    id: "item-3",
    name: "Crispy Pata",
    description: "Deep-fried pork leg, crispy outside and tender inside",
    price: 450,
    categoryId: "cat-1",
    imageUrl: null,
    displayOrder: 2,
  },
  {
    id: "item-4",
    name: "Kare-Kare",
    description: "Oxtail stew in peanut sauce with vegetables",
    price: 280,
    categoryId: "cat-1",
    imageUrl: null,
    displayOrder: 3,
  },
  {
    id: "item-5",
    name: "Lumpia Shanghai",
    description: "Crispy spring rolls filled with pork and vegetables",
    price: 120,
    categoryId: "cat-2",
    imageUrl: null,
    displayOrder: 0,
  },
  {
    id: "item-6",
    name: "Sisig",
    description: "Sizzling chopped pork with onions and chili",
    price: 160,
    categoryId: "cat-2",
    imageUrl: null,
    displayOrder: 1,
  },
  {
    id: "item-7",
    name: "Tokwa't Baboy",
    description: "Fried tofu and pork in vinegar sauce",
    price: 140,
    categoryId: "cat-2",
    imageUrl: null,
    displayOrder: 2,
  },
  {
    id: "item-8",
    name: "Halo-Halo",
    description: "Mixed shaved ice dessert with sweet beans and fruits",
    price: 95,
    categoryId: "cat-3",
    imageUrl: null,
    displayOrder: 0,
  },
  {
    id: "item-9",
    name: "Leche Flan",
    description: "Creamy caramel custard",
    price: 75,
    categoryId: "cat-3",
    imageUrl: null,
    displayOrder: 1,
  },
  {
    id: "item-10",
    name: "Ube Halaya",
    description: "Purple yam jam dessert",
    price: 85,
    categoryId: "cat-3",
    imageUrl: null,
    displayOrder: 2,
  },
  {
    id: "item-11",
    name: "Barako Coffee",
    description: "Strong Filipino coffee",
    price: 65,
    categoryId: "cat-4",
    imageUrl: null,
    displayOrder: 0,
  },
  {
    id: "item-12",
    name: "Calamansi Juice",
    description: "Fresh Filipino lime juice",
    price: 55,
    categoryId: "cat-4",
    imageUrl: null,
    displayOrder: 1,
  },
  {
    id: "item-13",
    name: "Sago't Gulaman",
    description: "Sweet tapioca and jelly drink",
    price: 45,
    categoryId: "cat-4",
    imageUrl: null,
    displayOrder: 2,
  },
];

export const DEMO_ANALYTICS = {
  menuViews: 1247,
  uniqueVisitors: 892,
  itemClicks: {
    "item-1": 156,
    "item-2": 134,
    "item-3": 98,
    "item-4": 87,
    "item-5": 76,
    "item-6": 65,
    "item-7": 54,
    "item-8": 43,
    "item-9": 38,
    "item-10": 32,
    "item-11": 28,
    "item-12": 24,
    "item-13": 20,
  },
  categoryViews: {
    "cat-1": 423,
    "cat-2": 312,
    "cat-3": 267,
    "cat-4": 245,
  },
  deviceBreakdown: {
    mobile: 934,
    desktop: 213,
    tablet: 100,
  },
};

export const DEMO_DATE_RANGE_DATA = [
  { date: "2026-05-01", menuViews: 145, uniqueVisitors: 98, itemClicks: 234 },
  { date: "2026-05-02", menuViews: 167, uniqueVisitors: 112, itemClicks: 289 },
  { date: "2026-05-03", menuViews: 189, uniqueVisitors: 134, itemClicks: 312 },
  { date: "2026-05-04", menuViews: 156, uniqueVisitors: 107, itemClicks: 267 },
  { date: "2026-05-05", menuViews: 201, uniqueVisitors: 145, itemClicks: 356 },
  { date: "2026-05-06", menuViews: 178, uniqueVisitors: 121, itemClicks: 298 },
  { date: "2026-05-07", menuViews: 211, uniqueVisitors: 175, itemClicks: 401 },
];

export const DEMO_HOURLY_DATA = [
  { hour: 0, views: 5 },
  { hour: 1, views: 2 },
  { hour: 2, views: 1 },
  { hour: 3, views: 0 },
  { hour: 4, views: 0 },
  { hour: 5, views: 3 },
  { hour: 6, views: 12 },
  { hour: 7, views: 28 },
  { hour: 8, views: 45 },
  { hour: 9, views: 34 },
  { hour: 10, views: 29 },
  { hour: 11, views: 52 },
  { hour: 12, views: 78 },
  { hour: 13, views: 65 },
  { hour: 14, views: 43 },
  { hour: 15, views: 38 },
  { hour: 16, views: 41 },
  { hour: 17, views: 56 },
  { hour: 18, views: 89 },
  { hour: 19, views: 102 },
  { hour: 20, views: 87 },
  { hour: 21, views: 64 },
  { hour: 22, views: 42 },
  { hour: 23, views: 18 },
];

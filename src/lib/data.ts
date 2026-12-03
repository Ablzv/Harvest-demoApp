export type ProductId =
  | "tomato"
  | "cucumber"
  | "greens"
  | "pepper"
  | "eggplant"
  | "strawberry";

export type FarmId = "zangiota" | "qibray" | "boston" | "chinoz" | "parkent";

export type Category = "veg" | "greens" | "fruit";

export const formatNumber = (value: number): string =>
  Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");

export type Farm = {
  id: FarmId;
  name: string;
  area: string;
  distanceKm: number;
  rating: number;
};

export const FARMS: Farm[] = [
  { id: "zangiota", name: "Zangiota Agro", area: "Zangiota tumani", distanceKm: 18, rating: 4.9 },
  { id: "qibray", name: "Qibray Ferma", area: "Qibray tumani", distanceKm: 24, rating: 4.8 },
  { id: "boston", name: "Bo'ston Green", area: "Bo'stonliq tumani", distanceKm: 31, rating: 4.7 },
  { id: "chinoz", name: "Chinoz Tomorqa", area: "Chinoz tumani", distanceKm: 46, rating: 4.6 },
  { id: "parkent", name: "Parkent Hills", area: "Parkent tumani", distanceKm: 52, rating: 4.9 },
];

export type Product = {
  id: ProductId;
  farm: FarmId;
  price: number;
  stock: number;
  category: Category;
};

export const PRODUCTS: Product[] = [
  { id: "tomato", farm: "zangiota", price: 12500, stock: 340, category: "veg" },
  { id: "cucumber", farm: "qibray", price: 9800, stock: 210, category: "veg" },
  { id: "greens", farm: "boston", price: 4500, stock: 120, category: "greens" },
  { id: "pepper", farm: "chinoz", price: 14200, stock: 95, category: "veg" },
  { id: "eggplant", farm: "parkent", price: 11000, stock: 160, category: "veg" },
  { id: "strawberry", farm: "zangiota", price: 28000, stock: 42, category: "fruit" },
];

export const PRODUCT_ACCENT: Record<ProductId, string> = {
  tomato: "#e5533a",
  cucumber: "#3fae5c",
  greens: "#8fd14f",
  pepper: "#d2452f",
  eggplant: "#8a5bb0",
  strawberry: "#e0526f",
};

export const IMAGES: Record<ProductId, string> = {
  tomato: "/img/tomato.jpg",
  cucumber: "/img/cucumber.jpg",
  greens: "/img/greens.jpg",
  pepper: "/img/pepper.jpg",
  eggplant: "/img/eggplant.jpg",
  strawberry: "/img/strawberry.jpg",
};

export const productById = (id: ProductId): Product =>
  PRODUCTS.find((product) => product.id === id) ?? PRODUCTS[0];

export const farmById = (id: FarmId): Farm =>
  FARMS.find((farm) => farm.id === id) ?? FARMS[0];

export const COMMISSION_RATE = 0.04;

export type CartLine = { id: ProductId; qty: number };

export type Totals = { subtotal: number; commission: number; total: number };

export const totalsFor = (lines: CartLine[]): Totals => {
  const subtotal = lines.reduce(
    (sum, line) => sum + productById(line.id).price * line.qty,
    0,
  );
  const commission = Math.round(subtotal * COMMISSION_RATE);
  return { subtotal, commission, total: subtotal + commission };
};

export const cartCount = (lines: CartLine[]): number =>
  lines.reduce((sum, line) => sum + line.qty, 0);

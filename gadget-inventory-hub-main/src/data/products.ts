import headphonesImg from "@/assets/product-headphones.png";
import smartwatchImg from "@/assets/product-smartwatch.png";
import chargerImg from "@/assets/product-charger.png";
import earbudsImg from "@/assets/product-earbuds.png";
import cableImg from "@/assets/product-cable.png";
import speakerImg from "@/assets/product-speaker.png";
import phonecaseImg from "@/assets/product-phonecase.png";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  sku: string;
}

export const categories = [
  "Headphones",
  "Smart Devices",
  "Chargers & Cables",
  "Accessories",
  "Speakers",
] as const;

export type Category = (typeof categories)[number];

export const initialProducts: Product[] = [
  { id: "1", name: "Nova Pro Headphones", category: "Headphones", price: 89.99, stock: 24, image: headphonesImg, sku: "HP-001" },
  { id: "2", name: "Pulse Smartwatch", category: "Smart Devices", price: 199.99, stock: 8, image: smartwatchImg, sku: "SW-001" },
  { id: "3", name: "PowerVault 10K", category: "Chargers & Cables", price: 34.99, stock: 3, image: chargerImg, sku: "CH-001" },
  { id: "4", name: "AirPod Lite Earbuds", category: "Headphones", price: 59.99, stock: 45, image: earbudsImg, sku: "EB-001" },
  { id: "5", name: "TurboLink USB-C Cable", category: "Chargers & Cables", price: 12.99, stock: 2, image: cableImg, sku: "CB-001" },
  { id: "6", name: "BoomBox Mini Speaker", category: "Speakers", price: 49.99, stock: 18, image: speakerImg, sku: "SP-001" },
  { id: "7", name: "Crystal Clear Case", category: "Accessories", price: 19.99, stock: 52, image: phonecaseImg, sku: "AC-001" },
  { id: "8", name: "Bass Elite Headphones", category: "Headphones", price: 129.99, stock: 5, image: headphonesImg, sku: "HP-002" },
];

export const LOW_STOCK_THRESHOLD = 5;

import type { Product } from "@/types/product";

const date = "2026-12-01";

export const products: Product[] = [
  { id: 1, name: "iPhone 15", description: "Apple smartphone", price: 999.99, stock: 20, category: "Electronics", isActive: true, createdAt: date, updatedAt: date },
  { id: 2, name: "Laptop", description: "14 inch laptop", price: 850, stock: 8, category: "Electronics", isActive: true, createdAt: date, updatedAt: date },
  { id: 3, name: "Office Chair", description: "Comfortable chair", price: 120, stock: 15, category: "Furniture", isActive: true, createdAt: date, updatedAt: date },
  { id: 4, name: "Study Table", description: "Wooden table", price: 90, stock: 5, category: "Furniture", isActive: false, createdAt: date, updatedAt: date },
  { id: 5, name: "Notebook", description: null, price: 2.5, stock: 200, category: "Stationery", isActive: true, createdAt: date, updatedAt: date },
  { id: 6, name: "Gel Pen", description: "Blue ink pen", price: 0.5, stock: 500, category: "Stationery", isActive: true, createdAt: date, updatedAt: date },
];
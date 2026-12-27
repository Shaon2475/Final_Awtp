"use client";

import { useEffect, useState } from "react";
import { api, getErrorMessage, unwrap } from "@/lib/api";
import type { Product } from "@/types/product";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/products");
        setProducts(unwrap<Product[]>(res.data));
      } catch (err) {
        setError(getErrorMessage(err));
      }
    }
    load();
  }, []);

  return (
    <div>
      <h1>Product Dashboard</h1>
      <p>Manage your inventory in one place</p>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>Total products: {products.length}</p>
      <p>Active products: {products.filter((p) => p.isActive).length}</p>
      <p>Total stock: {products.reduce((sum, p) => sum + p.stock, 0)}</p>
    </div>
  );
}

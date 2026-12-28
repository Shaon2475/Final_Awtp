"use client";

import { useEffect, useState } from "react";
import { api, getErrorMessage, unwrap } from "@/lib/api";
import type { Product } from "@/types/product";
import Alert from "@/custom_components/Alert";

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

  const stats = [
    { label: "Total products", value: products.length },
    { label: "Active products", value: products.filter((p) => p.isActive).length },
    { label: "Total stock", value: products.reduce((sum, p) => sum + p.stock, 0) },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
          Product Dashboard
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Manage your inventory in one place
        </p>
      </div>
      <Alert message={error} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-gray-200 p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className="text-3xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

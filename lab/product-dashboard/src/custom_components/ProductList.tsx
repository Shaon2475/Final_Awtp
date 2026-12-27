"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, getErrorMessage, unwrap } from "@/lib/api";
import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";

// Parent should pass key={url} so the list remounts (and shows Loading) when url changes
export default function ProductList({
  url,
  showCategories = false,
}: {
  url: string;
  showCategories?: boolean;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(url);
        const list = unwrap<Product[]>(res.data);
        // backend already sends newest first; sort again to be safe
        setProducts(
          [...list].sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          ),
        );
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [url]);

  async function handleToggle(id: number) {
    try {
      await api.patch(`/products/${id}/toggle`);
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p)),
      );
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(getErrorMessage(err)); 
    }
  }

  const categories = [...new Set(products.map((p) => p.category))];

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {showCategories && (
        <div style={{ display: "flex", gap: 12, margin: "12px 0" }}>
          {categories.map((c) => (
            <Link key={c} href={`/products/category/${encodeURIComponent(c)}`}>
              {c}
            </Link>
          ))}
        </div>
      )}
      {!error && products.length === 0 && <p>No products yet</p>}
      <div
        style={{
          display: "grid",
          gap: 16,
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        }}
      >
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

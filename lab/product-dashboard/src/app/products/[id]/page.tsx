"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { api, getErrorMessage, unwrap } from "@/lib/api";
import type { Product } from "@/types/product";
import PriceStockForm from "@/custom_components/PriceStockForm";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(unwrap<Product>(res.data));
      setError("");
    } catch (err) {
      setError(getErrorMessage(err)); // 404: backend message
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleToggle() {
    try {
      await api.patch(`/products/${id}/toggle`);
      setProduct((p) => (p ? { ...p, isActive: !p.isActive } : p));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  if (loading) return <p>Loading...</p>;
  if (!product)
    return (
      <div>
        <p style={{ color: "red" }}>{error || "Product not found"}</p>
        <Link href="/products">Back to products</Link>
      </div>
    );

  return (
    <div>
      <h1>{product.name}</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>ID: {product.id}</p>
      <p>Description: {product.description ?? "No description"}</p>
      <p>Price: ${Number(product.price)}</p>
      <p>Stock: {product.stock}</p>
      <p>Category: {product.category}</p>
      <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
      <p>Created: {product.createdAt}</p>
      <p>Updated: {product.updatedAt}</p>
      <PriceStockForm
        id={product.id}
        price={product.price}
        stock={product.stock}
        onUpdated={load}
      />
      <button onClick={handleToggle}>Toggle Active</button>
      <div style={{ marginTop: 12, display: "flex", gap: 12 }}>
        <Link href={`/products/${product.id}/edit`}>Edit</Link>
        <Link href="/products">Back to products</Link>
      </div>
    </div>
  );
}

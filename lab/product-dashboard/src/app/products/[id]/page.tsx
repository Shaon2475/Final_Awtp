"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { api, getErrorMessage, unwrap } from "@/lib/api";
import type { Product } from "@/types/product";
import PriceStockForm from "@/custom_components/PriceStockForm";
import Button from "@/custom_components/Button";
import Alert from "@/custom_components/Alert";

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
      setError(getErrorMessage(err));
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

  if (loading) {
    return <div className="h-64 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700" />;
  }

  if (!product) {
    return (
      <div className="space-y-4">
        <Alert message={error || "Product not found"} />
        <Link href="/products" className="text-brand hover:underline dark:text-blue-400">
          Back to products
        </Link>
      </div>
    );
  }

  const rows: [string, React.ReactNode][] = [
    ["ID", product.id],
    ["Description", product.description ?? "No description"],
    ["Price", `$${Number(product.price)}`],
    ["Stock", product.stock],
    ["Category", product.category],
    ["Created", product.createdAt],
    ["Updated", product.updatedAt],
  ];

  return (
    <div className={`space-y-4 ${product.isActive ? "" : "opacity-70"}`}>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
            product.isActive
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
              : "bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-gray-200"
          }`}
        >
          {product.isActive ? "Active" : "Inactive"}
        </span>
        {product.stock < 10 && (
          <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700 dark:bg-red-900 dark:text-red-200">
            Low stock
          </span>
        )}
      </div>

      <Alert message={error} />

      <dl className="grid grid-cols-1 gap-3 rounded-lg border border-gray-200 p-4 sm:grid-cols-2 dark:border-gray-700">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm text-gray-500 dark:text-gray-400">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>

      <PriceStockForm
        id={product.id}
        price={product.price}
        stock={product.stock}
        onUpdated={load}
      />

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={handleToggle}>
          Toggle Active
        </Button>
        <Link
          href={`/products/${product.id}/edit`}
          className="rounded-md bg-brand px-3 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
        >
          Edit
        </Link>
        <Link href="/products" className="text-sm text-brand hover:underline dark:text-blue-400">
          Back to products
        </Link>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { api, getErrorMessage, unwrap } from "@/lib/api";
import type { Product } from "@/types/product";
import Alert from "@/custom_components/Alert";

export default function CsrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/products");
        setProducts(unwrap<Product[]>(res.data));
        setTime(new Date().toLocaleTimeString());
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">CSR</h1>
      {loading && <p>Loading...</p>}
      <Alert message={error} />
      {time && (
        <p className="rounded-md bg-gray-100 p-3 text-sm dark:bg-gray-800">
          Browser got data at: <span className="font-semibold">{time}</span>
        </p>
      )}
      <ul className="list-disc space-y-1 pl-5">
        {products.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </div>
  );
}

"use client";

import { useState } from "react";
import { api, getErrorMessage } from "@/lib/api";
import Button from "./Button";
import Alert from "./Alert";

const input =
  "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand dark:border-gray-600 dark:bg-gray-800";

export default function PriceStockForm({
  id,
  price,
  stock,
  onUpdated,
}: {
  id: number;
  price: number | string;
  stock: number;
  onUpdated: () => void;
}) {
  const [p, setP] = useState(String(price));
  const [s, setS] = useState(String(stock));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleUpdate() {
    setError("");
    setSaving(true);
    try {
      await api.patch(`/products/${id}`, { price: Number(p), stock: Number(s) });
      onUpdated();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-3 rounded-lg border border-gray-200 p-4 dark:border-gray-700">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="ps-price" className="mb-1 block text-sm font-medium">Price</label>
          <input id="ps-price" type="number" step="0.01" value={p} onChange={(e) => setP(e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="ps-stock" className="mb-1 block text-sm font-medium">Stock</label>
          <input id="ps-stock" type="number" value={s} onChange={(e) => setS(e.target.value)} className={input} />
        </div>
      </div>
      <Alert message={error} />
      <Button onClick={handleUpdate} disabled={saving}>
        {saving ? "Updating..." : "Update"}
      </Button>
    </div>
  );
}

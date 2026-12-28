"use client";

import { useState } from "react";
import Button from "./Button";
import Alert from "./Alert";

export type ProductPayload = {
  name: string;
  description?: string;
  price: number;
  stock?: number;
  category: string;
  isActive: boolean;
};

type Initial = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};

const empty: Initial = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  isActive: true,
};

const base =
  "w-full rounded-md border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 dark:bg-gray-800";
const ok = "border-gray-300 focus:ring-brand dark:border-gray-600";
const bad = "border-red-500 focus:ring-red-500";

export default function ProductForm({
  initial = empty,
  onSubmit,
  error,
  submitLabel = "Save",
}: {
  initial?: Initial;
  onSubmit: (data: ProductPayload) => Promise<void>;
  error?: string;
  submitLabel?: string;
}) {
  const [f, setF] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const invalid = {
    name: submitted && f.name.trim() === "",
    price: submitted && !(Number(f.price) > 0),
    category: submitted && f.category.trim() === "",
    stock: submitted && f.stock !== "" && Number(f.stock) < 0,
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const data: ProductPayload = {
      name: f.name,
      price: Number(f.price),
      category: f.category,
      isActive: f.isActive,
    };
    if (f.description.trim()) data.description = f.description;
    if (f.stock !== "") data.stock = Number(f.stock);
    setSaving(true);
    await onSubmit(data);
    setSaving(false);
  }

  const label = "mb-1 block text-sm font-medium";

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
      <Alert message={error} />

      <div>
        <label htmlFor="name" className={label}>Name</label>
        <input
          id="name"
          value={f.name}
          onChange={(e) => setF({ ...f, name: e.target.value })}
          className={`${base} ${invalid.name ? bad : ok}`}
        />
      </div>

      <div>
        <label htmlFor="description" className={label}>Description</label>
        <input
          id="description"
          value={f.description}
          onChange={(e) => setF({ ...f, description: e.target.value })}
          className={`${base} ${ok}`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="price" className={label}>Price</label>
          <input
            id="price"
            type="number"
            step="0.01"
            value={f.price}
            onChange={(e) => setF({ ...f, price: e.target.value })}
            className={`${base} ${invalid.price ? bad : ok}`}
          />
        </div>
        <div>
          <label htmlFor="stock" className={label}>Stock</label>
          <input
            id="stock"
            type="number"
            value={f.stock}
            onChange={(e) => setF({ ...f, stock: e.target.value })}
            className={`${base} ${invalid.stock ? bad : ok}`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="category" className={label}>Category</label>
        <input
          id="category"
          value={f.category}
          onChange={(e) => setF({ ...f, category: e.target.value })}
          className={`${base} ${invalid.category ? bad : ok}`}
        />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={f.isActive}
          onChange={(e) => setF({ ...f, isActive: e.target.checked })}
          className="h-4 w-4 rounded focus:ring-2 focus:ring-brand"
        />
        Active
      </label>

      <Button type="submit" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
